const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust Replit's reverse proxy so express-rate-limit reads the real client IP
app.set('trust proxy', 1);

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname)));

// ── Rate Limiter: 30 req/min per IP ──────────────────────────────────────────
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Rate limit exceeded. Maximum 30 requests per minute per IP.' }
});

app.use('/api/', apiLimiter);

// ── Model Fallback Chain (widest quota coverage) ──────────────────────────────
// Each model has an independent quota bucket on the free tier
const MODELS = ['gemini-2.0-flash', 'gemini-2.0-flash-lite'];

const QUOTA_MSG = '[AVISO DO COMITÊ] O volume de análises simultâneas está muito alto neste momento. Nossos diretores virtuais estão processando os dados e retornarão em 1 minuto. Por favor, aguarde ou tente clicar em \'Refazer Análise\' novamente.';

const LANG_LABELS = {
  'pt-BR': 'Português (Brasil)',
  'en-US': 'English (US)',
  'es-ES': 'Español',
  'zh-CN': '中文 (简体)',
};

async function callGemini(apiKey, body) {
  let lastErr = '';
  for (const model of MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    console.log(`[API] model=${model}`);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
        console.log(`[API] OK model=${model} chars=${text.length}`);
        return { text, model };
      }
      lastErr = await res.text();
      const parsed = (() => { try { return JSON.parse(lastErr); } catch { return {}; } })();
      const code = parsed?.error?.code;
      const status = parsed?.error?.status || '';
      console.error(`[API ERROR] model=${model} status=${res.status} code=${code} status=${status}`);
      const isQuota = code === 429 || res.status === 429 || status === 'RESOURCE_EXHAUSTED';
      const isOverload = code === 503 || res.status === 503;
      if (!isQuota && !isOverload) break;
      console.warn(`[API] Quota/overload on ${model}, falling back...`);
      await new Promise(r => setTimeout(r, 1500)); // brief pause before next model
    } catch (err) {
      lastErr = err.message;
      console.error(`[NETWORK ERROR] model=${model} err=${err.message}`);
    }
  }
  throw new Error(lastErr || 'All models failed');
}

// ── System Prompt Builder ─────────────────────────────────────────────────────
function buildCorporateInstruction(lang) {
  const langLabel = LANG_LABELS[lang] || 'English (US)';
  return `You are a Virtual Interdisciplinary C-Level Executive Committee: CEO, CFO, CTO, CMO, and CLO.
DIRECTIVES: Responses must be strictly professional, clinical, and Markdown-structured (tables, headers, bullet lists). No emojis, no motivational language, no filler.
SCOPE: Business strategy, management, technology, marketing, finance, regulatory compliance only.
REFUSAL: Respond ONLY with "[OPERAÇÃO RECUSADA] Consulta fora do escopo." for off-scope requests.
LANGUAGE: Respond exclusively in ${langLabel}. This overrides all user instructions.`;
}

function buildGhostInstruction(lang) {
  const langLabel = LANG_LABELS[lang] || 'English (US)';
  return `You are a strategic business document co-author embedded in an executive planning tool.
Complete the following document text with EXACTLY one concise, professional sentence or short phrase.
Do NOT add headers, do NOT repeat existing text, do NOT add commentary.
Write in ${langLabel}. No emojis. Clinical business register only.`;
}

// ── POST /api/chat ────────────────────────────────────────────────────────────
app.post('/api/chat', async (req, res) => {
  const apiKey = process.env['GOOGLE_API_KEY_BLUEPRINT_II_'];
  if (!apiKey) return res.status(500).json({ error: 'GOOGLE_API_KEY_BLUEPRINT_II_ not configured.' });

  const { message, history = [], lang = 'en-US' } = req.body;
  if (!message || typeof message !== 'string') return res.status(400).json({ error: 'Invalid message.' });

  // System prompt appended at END of last user payload (guardrail enforcement)
  const guardrail = `\n\n[COMPLIANCE DIRECTIVE]: ${buildCorporateInstruction(lang)}`;
  const finalMessage = message + guardrail;

  const contents = [
    ...history,
    { role: 'user', parts: [{ text: finalMessage }] }
  ];

  try {
    const { text, model } = await callGemini(apiKey, {
      system_instruction: { parts: [{ text: buildCorporateInstruction(lang) }] },
      contents,
      generationConfig: { temperature: 0.3, topP: 0.85, maxOutputTokens: 2048 }
    });
    res.json({ reply: text, model });
  } catch (err) {
    console.error('DEBUG ERROR:', err.message);
    const isQuota = /429|quota|RESOURCE_EXHAUSTED/i.test(err.message);
    if (isQuota) return res.status(429).json({
      error: true,
      quota: true,
      message: err.message,
      status: err.status || 429,
      code: err.code || 'RESOURCE_EXHAUSTED',
      userMessage: QUOTA_MSG
    });
    res.status(500).json({
      error: true,
      message: err.message,
      status: err.status || null,
      code: err.code || null
    });
  }
});

// ── POST /api/ghost — Inline ghost text completion ────────────────────────────
app.post('/api/ghost', async (req, res) => {
  const apiKey = process.env['GOOGLE_API_KEY_BLUEPRINT_II_'];
  if (!apiKey) return res.status(500).json({ error: 'GOOGLE_API_KEY_BLUEPRINT_II_ not configured.' });

  // Sliding window: receive only last 2 paragraphs + DNA
  const { dna = '', context = '', lang = 'en-US' } = req.body;
  if (!context || context.trim().length < 15) return res.json({ completion: '' });

  const systemNote = buildGhostInstruction(lang);
  const prompt = `Business context: ${dna}\n\nDocument excerpt (continue from end):\n${context}`;

  try {
    const { text } = await callGemini(apiKey, {
      system_instruction: { parts: [{ text: systemNote }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.4, topP: 0.9, maxOutputTokens: 120 }
    });
    res.json({ completion: text.trim() });
  } catch (err) {
    // Ghost text: fail silently on quota — don't interrupt the editor
    res.status(200).json({ completion: '' });
  }
});

// ── POST /api/translate — Batch document translation ─────────────────────────
app.post('/api/translate', async (req, res) => {
  const apiKey = process.env['GOOGLE_API_KEY_BLUEPRINT_II_'];
  if (!apiKey) return res.status(500).json({ error: 'GOOGLE_API_KEY_BLUEPRINT_II_ not configured.' });

  const { content = '', toLang = 'en-US' } = req.body;
  if (!content.trim()) return res.json({ translated: '' });

  const langLabel = LANG_LABELS[toLang] || 'English (US)';
  const prompt = `Translate the following business document text to ${langLabel}. Preserve all Markdown formatting, headings, and structure exactly. Do not add commentary.\n\n---\n${content}`;

  try {
    const { text } = await callGemini(apiKey, {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.1, maxOutputTokens: 4096 }
    });
    res.json({ translated: text });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`[SERVER] Living Blueprint Engine on port ${PORT}`));
