// ── Step definitions (Portuguese-first, i18n-ready) ──────────────────────────
const STEP_LABELS = {
  'pt-BR': ['Ideia','Nicho','Modelo','Estrutura','Objetivo'],
  'en-US': ['Idea','Niche','Model','Structure','Goal'],
  'es-ES': ['Idea','Nicho','Modelo','Estructura','Objetivo'],
  'zh-CN': ['构思','领域','模式','结构','目标'],
};

const STEP_HEADINGS = {
  'pt-BR': ['Sua Ideia','Seu Nicho de Mercado','Seu Modelo de Negócio','Sua Estrutura','Seu Objetivo'],
  'en-US': ['Your Idea','Your Market Niche','Your Business Model','Your Structure','Your Goal'],
  'es-ES': ['Tu Idea','Tu Nicho de Mercado','Tu Modelo de Negocio','Tu Estructura','Tu Objetivo'],
  'zh-CN': ['您的创意','您的市场领域','您的商业模式','您的结构','您的目标'],
};

const STEP_INSTRUCTIONS = {
  'pt-BR': [
    'Vamos começar pelo início. Diga-nos o nome do seu negócio e, em poucas palavras, o que ele oferece ao mercado.',
    'Selecione o setor em que seu negócio vai atuar. Clique em um dos cartões abaixo.',
    'Como seu negócio vai gerar receita? Escolha o modelo que melhor descreve sua operação.',
    'Informe o formato jurídico planejado e o tamanho atual da sua equipe.',
    'Qual é a principal meta do seu negócio para os próximos meses? Selecione e clique em "Enviar para Análise".',
  ],
  'en-US': [
    'Let\'s start at the beginning. Tell us your business name and, in a few words, what it offers the market.',
    'Select the sector in which your business will operate. Click one of the cards below.',
    'How will your business generate revenue? Choose the model that best describes your operation.',
    'Provide the planned legal structure and the current size of your team.',
    'What is the main goal of your business for the coming months? Select and click "Submit for Analysis".',
  ],
  'es-ES': [
    'Empecemos por el principio. Cuéntenos el nombre de su negocio y, en pocas palabras, qué ofrece al mercado.',
    'Seleccione el sector en el que operará su negocio. Haga clic en una de las tarjetas.',
    '¿Cómo generará ingresos su negocio? Elija el modelo que mejor describa su operación.',
    'Indique la estructura jurídica planificada y el tamaño actual de su equipo.',
    '¿Cuál es el objetivo principal de su negocio para los próximos meses? Seleccione y haga clic en "Enviar para Análisis".',
  ],
  'zh-CN': [
    '让我们从头开始。请告诉我们您的企业名称，以及简要说明它向市场提供什么。',
    '选择您的企业将要运营的行业领域。点击下面的卡片。',
    '您的企业将如何创造收入？选择最能描述您业务运营的模式。',
    '提供计划的法律结构和当前团队规模。',
    '您企业未来几个月的主要目标是什么？选择后点击"提交分析"。',
  ],
};

// ── Mermaid graph definitions ─────────────────────────────────────────────────
function buildGraphDef(lang) {
  const maps = {
    'pt-BR': `graph LR\n    A([Ideação]):::n --> B([Jurídico]):::n\n    B --> C([Produto]):::n\n    C --> D([Mercado]):::n\n    D --> E([Operações]):::n\n    E --> F([Escala]):::n\n    classDef n fill:#ede9fe,stroke:#4f46e5,color:#3730a3`,
    'en-US': `graph LR\n    A([Ideation]):::n --> B([Legal]):::n\n    B --> C([Product]):::n\n    C --> D([Market]):::n\n    D --> E([Operations]):::n\n    E --> F([Scale]):::n\n    classDef n fill:#ede9fe,stroke:#4f46e5,color:#3730a3`,
    'es-ES': `graph LR\n    A([Ideación]):::n --> B([Legal]):::n\n    B --> C([Producto]):::n\n    C --> D([Mercado]):::n\n    D --> E([Operaciones]):::n\n    E --> F([Escala]):::n\n    classDef n fill:#ede9fe,stroke:#4f46e5,color:#3730a3`,
    'zh-CN': `graph LR\n    A([构思]):::n --> B([法律]):::n\n    B --> C([产品]):::n\n    C --> D([市场]):::n\n    D --> E([运营]):::n\n    E --> F([扩张]):::n\n    classDef n fill:#ede9fe,stroke:#4f46e5,color:#3730a3`,
  };
  return maps[lang] || maps['en-US'];
}

// ── State ─────────────────────────────────────────────────────────────────────
let currentStep     = 1;
const TOTAL_STEPS   = 5;
let currentLang     = 'pt-BR';
let sessionTokIn    = 0;
let sessionTokOut   = 0;
let lastModel       = 'gemini-2.5-flash';
let ghostDebounce   = null;
let ghostController = null;
let ghostActive     = false;
let speechActive    = false;
let graphRendered   = false;
let graphRenderN    = 0;

// Collected form data
const form = { nome:'', desc:'', setor:'', modelo:'', juridico:'', equipe:'', objetivo:'', prazo:'' };

// ── DOM refs ──────────────────────────────────────────────────────────────────
const langSel       = document.getElementById('language-selector');
const exportBtn     = document.getElementById('export-btn');
const speechBtn     = document.getElementById('speech-btn');
const speechBtnLbl  = document.getElementById('speech-btn-label');
const btnBack       = document.getElementById('btn-back');
const btnNext       = document.getElementById('btn-next');
const progressFill  = document.getElementById('progress-fill');
const progressPct   = document.getElementById('progress-pct');
const editor        = document.getElementById('editor');
const docBody       = document.getElementById('doc-body');
const graphContainer= document.getElementById('graph-container');
const ghostSpinner  = document.getElementById('ghost-spinner');
const ghostHintBar  = document.getElementById('ghost-hint-bar');
const ghostDismiss  = document.getElementById('ghost-dismiss');
const translateBtn  = document.getElementById('translate-btn');
const tokoIn        = document.getElementById('toko-in');
const tokoOut       = document.getElementById('toko-out');
const tokoCost      = document.getElementById('toko-cost');
const tokoCtx       = document.getElementById('toko-ctx');
const tokoModel     = document.getElementById('toko-model');
const mtabForm      = document.getElementById('mtab-form');
const mtabDoc       = document.getElementById('mtab-doc');
const wizard        = document.getElementById('wizard');
const docpanel      = document.getElementById('docpanel');

// ── Init ──────────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    themeVariables: {
      primaryColor: '#ede9fe',
      primaryBorderColor: '#4f46e5',
      primaryTextColor: '#3730a3',
      lineColor: '#a5b4fc',
      background: '#ffffff',
      fontSize: '13px',
    },
    flowchart: { curve: 'basis', useMaxWidth: true },
  });

  setStep(1);
  setEditorEmpty();
  checkMobile();
  window.addEventListener('resize', checkMobile);
});

// ── Step navigation ───────────────────────────────────────────────────────────
function setStep(n) {
  // Hide all steps
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('step-' + n);
  if (el) el.classList.add('active');

  // Update indicators
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const circle = document.getElementById('sc-' + i);
    const line   = document.getElementById('sl-' + i);
    const lbl    = document.getElementById('sl-lbl-' + i);
    if (!circle) continue;

    const labels = STEP_LABELS[currentLang] || STEP_LABELS['pt-BR'];
    if (lbl) {
      lbl.textContent = labels[i - 1] || '';
      lbl.className = 'stp-label ' + (i === n ? 'active' : i < n ? 'done' : '');
    }

    circle.className = 'stp-circle ' + (i < n ? 'done' : i === n ? 'active' : '');
    circle.textContent = i < n ? '✓' : String(i);

    if (line) line.className = 'stp-line ' + (i < n ? 'done' : '');
  }

  // Progress
  const pct = Math.round(((n - 1) / TOTAL_STEPS) * 100);
  progressFill.style.width = pct + '%';
  progressPct.textContent  = pct + '%';

  // Nav buttons
  btnBack.disabled = n === 1;
  if (n === TOTAL_STEPS) {
    btnNext.textContent = 'Enviar para Análise ✦';
    btnNext.className = 'btn-next submit';
  } else {
    btnNext.textContent = 'Próximo Passo →';
    btnNext.className = 'btn-next';
  }

  currentStep = n;
}

btnNext.addEventListener('click', () => {
  if (!validateStep(currentStep)) return;
  collectStep(currentStep);

  if (currentStep < TOTAL_STEPS) {
    setStep(currentStep + 1);
    document.getElementById('step-viewport').scrollTop = 0;
  } else {
    submitAnalysis();
  }
});

btnBack.addEventListener('click', () => {
  if (currentStep > 1) {
    setStep(currentStep - 1);
    document.getElementById('step-viewport').scrollTop = 0;
  }
});

// ── Validation ────────────────────────────────────────────────────────────────
function validateStep(n) {
  let ok = true;
  const show = (id) => { const el = document.getElementById(id); if (el) el.classList.add('visible'); ok = false; };
  const hide = (id) => { const el = document.getElementById(id); if (el) el.classList.remove('visible'); };

  if (n === 1) {
    const nome = document.getElementById('f-nome').value.trim();
    const desc = document.getElementById('f-desc').value.trim();
    nome ? hide('err-nome') : show('err-nome');
    desc ? hide('err-desc') : show('err-desc');
  }
  if (n === 2) {
    document.querySelector('[name="setor"]:checked') ? hide('err-setor') : show('err-setor');
  }
  if (n === 3) {
    document.querySelector('[name="modelo"]:checked') ? hide('err-modelo') : show('err-modelo');
  }
  if (n === 4) {
    document.querySelector('[name="juridico"]:checked') ? hide('err-juridico') : show('err-juridico');
    document.querySelector('[name="equipe"]:checked')   ? hide('err-equipe')   : show('err-equipe');
  }
  if (n === 5) {
    document.querySelector('[name="objetivo"]:checked') ? hide('err-objetivo') : show('err-objetivo');
    document.querySelector('[name="prazo"]:checked')    ? hide('err-prazo')    : show('err-prazo');
  }
  return ok;
}

function collectStep(n) {
  if (n === 1) {
    form.nome = document.getElementById('f-nome').value.trim();
    form.desc = document.getElementById('f-desc').value.trim();
  }
  if (n === 2) form.setor   = document.querySelector('[name="setor"]:checked')?.value || '';
  if (n === 3) form.modelo  = document.querySelector('[name="modelo"]:checked')?.value || '';
  if (n === 4) {
    form.juridico = document.querySelector('[name="juridico"]:checked')?.value || '';
    form.equipe   = document.querySelector('[name="equipe"]:checked')?.value || '';
  }
  if (n === 5) {
    form.objetivo = document.querySelector('[name="objetivo"]:checked')?.value || '';
    form.prazo    = document.querySelector('[name="prazo"]:checked')?.value || '';
  }
}

// ── Submit for AI analysis ────────────────────────────────────────────────────
async function submitAnalysis() {
  collectStep(5);

  const prompt = buildPrompt(form, currentLang);
  addTokIn(prompt.length);

  // Show loading state
  setEditorLoading();
  if (window.innerWidth <= 768) showMobileDoc();

  btnNext.disabled = true;
  btnBack.disabled = true;

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: prompt, history: [], lang: currentLang })
    });

    const data = await res.json();
    if (res.status === 429 || data.quota) {
      showQuotaAlert(data.error);
      btnNext.disabled = false;
      btnBack.disabled = false;
      btnNext.textContent = 'Refazer Análise ↺';
      return;
    }
    if (!res.ok) throw new Error(data.error || 'Erro do servidor');

    addTokOut(data.reply.length);
    if (data.model) { lastModel = data.model; tokoModel.textContent = lastModel; }

    renderAIResponse(data.reply, form);
    renderGraph(currentLang);

    // Update progress to 100%
    progressFill.style.width = '100%';
    progressPct.textContent  = '100%';
    for (let i = 1; i <= TOTAL_STEPS; i++) {
      const c = document.getElementById('sc-' + i);
      const l = document.getElementById('sl-lbl-' + i);
      if (c) { c.className = 'stp-circle done'; c.textContent = '✓'; }
      if (l) l.className = 'stp-label done';
      const line = document.getElementById('sl-' + i);
      if (line) line.className = 'stp-line done';
    }

  } catch (err) {
    editor.innerHTML = `<p style="color:var(--red);font-weight:600;">[Erro] ${err.message}</p><p style="color:var(--text-mid);margin-top:8px;">Verifique sua chave de API e tente novamente.</p>`;
  } finally {
    btnNext.disabled = false;
    btnBack.disabled = false;
    btnNext.textContent = 'Refazer Análise ↺';
  }
}

// ── Build prompt ──────────────────────────────────────────────────────────────
function buildPrompt(f, lang) {
  if (lang === 'pt-BR') return `Meu negócio se chama "${f.nome}". ${f.desc} Atuamos no setor de ${f.setor}. Modelo de receita: ${f.modelo}. Estrutura jurídica planejada: ${f.juridico}. Equipe: ${f.equipe}. Objetivo prioritário nos próximos ${f.prazo}: ${f.objetivo}. Faça uma análise executiva completa e estruturada em Markdown, cobrindo: viabilidade jurídica e tributária, modelo financeiro e margens, arquitetura de produto e tecnologia, estratégia de go-to-market, operações e gestão.`;
  if (lang === 'es-ES') return `Mi negocio se llama "${f.nome}". ${f.desc} Operamos en el sector de ${f.setor}. Modelo de ingresos: ${f.modelo}. Estructura jurídica: ${f.juridico}. Equipo: ${f.equipe}. Objetivo prioritario en los próximos ${f.prazo}: ${f.objetivo}. Realice un análisis ejecutivo completo y estructurado en Markdown.`;
  if (lang === 'zh-CN') return `我的企业名为"${f.nome}"。${f.desc} 我们在${f.setor}行业运营。收入模式：${f.modelo}。法律结构：${f.juridico}。团队：${f.equipe}。未来${f.prazo}的优先目标：${f.objetivo}。请提供完整的执行分析，用Markdown结构化呈现。`;
  return `My business is called "${f.nome}". ${f.desc} We operate in the ${f.setor} sector. Revenue model: ${f.modelo}. Legal structure: ${f.juridico}. Team: ${f.equipe}. Priority goal for the next ${f.prazo}: ${f.objetivo}. Provide a complete executive analysis structured in Markdown, covering: legal & tax viability, financial model & margins, product & tech architecture, go-to-market strategy, operations & management.`;
}

// ── Render AI response ────────────────────────────────────────────────────────
function renderMarkdown(raw) {
  let h = raw.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  h = h.replace(/```[\w]*\n?([\s\S]*?)```/g, (_,c) => `<pre><code>${c.trim()}</code></pre>`);
  h = h.replace(/((?:\|[^\n]+\|\n?)+)/g, blk => {
    const rows = blk.trim().split('\n').filter(r => r.trim());
    let t = '<table>';
    rows.forEach((row, i) => {
      if (/^[\|\s\-:]+$/.test(row)) return;
      const cells = row.split('|').slice(1,-1);
      const tag = i === 0 ? 'th' : 'td';
      t += '<tr>' + cells.map(c => `<${tag}>${c.trim()}</${tag}>`).join('') + '</tr>';
    });
    return t + '</table>';
  });
  h = h.replace(/^#### (.+)$/gm,'<h3>$1</h3>');
  h = h.replace(/^### (.+)$/gm,'<h3>$1</h3>');
  h = h.replace(/^## (.+)$/gm,'<h2>$1</h2>');
  h = h.replace(/^# (.+)$/gm,'<h1>$1</h1>');
  h = h.replace(/^---+$/gm,'<hr>');
  h = h.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
  h = h.replace(/\*(.+?)\*/g,'<em>$1</em>');
  h = h.replace(/`([^`]+)`/g,'<code>$1</code>');
  h = h.replace(/^[-*] (.+)$/gm,'<li>$1</li>');
  h = h.replace(/(<li>.*<\/li>)/gs, m => `<ul>${m}</ul>`);
  const block = /^(<h[1-4]|<ul|<li|<table|<pre|<hr)/;
  h = h.split('\n').map(l => l.trim() === '' ? '' : block.test(l.trim()) ? l : `<p>${l}</p>`).join('\n');
  h = h.replace(/<p><\/p>/g,'');
  return h;
}

function renderAIResponse(text, f) {
  const title = currentLang === 'pt-BR' ? `${f.nome} — Análise Executiva`
    : currentLang === 'es-ES' ? `${f.nome} — Análisis Ejecutivo`
    : currentLang === 'zh-CN' ? `${f.nome} — 执行分析`
    : `${f.nome} — Executive Analysis`;

  editor.innerHTML = `<div class="editor-section" id="doc-title"><h1>${title}</h1></div>` + renderMarkdown(text);
}

function showQuotaAlert(msg) {
  const text = msg || '[AVISO DO COMITÊ] O volume de análises simultâneas está muito alto neste momento. Nossos diretores virtuais estão processando os dados e retornarão em 1 minuto. Por favor, aguarde ou tente clicar em \'Refazer Análise\' novamente.';
  editor.innerHTML = `
    <div style="
      max-width:600px;
      margin:32px auto;
      background:#fffbeb;
      border:1.5px solid #f59e0b;
      border-left:5px solid #f59e0b;
      border-radius:10px;
      padding:20px 24px;
      font-size:15px;
      line-height:1.6;
      color:#78350f;
    ">
      <div style="font-weight:800;font-size:13px;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:10px;color:#b45309;">
        &#9888; Aviso do Comitê Executivo Virtual
      </div>
      <p>${text}</p>
      <p style="margin-top:12px;font-size:12px;color:#92400e;opacity:0.8;">
        Limite gratuito da API temporariamente atingido. O acesso será restaurado automaticamente.
      </p>
    </div>`;
  editor.contentEditable = 'true';
}

function setEditorEmpty() {
  const msg = currentLang === 'pt-BR'
    ? 'Preencha o formulário à esquerda e clique em <strong>Enviar para Análise</strong> para gerar seu relatório executivo.'
    : 'Complete the form on the left and click <strong>Submit for Analysis</strong> to generate your executive report.';
  editor.innerHTML = `<div class="doc-empty"><div class="de-icon">&#9670;</div><p>${msg}</p></div>`;
  editor.contentEditable = 'false';
}

function setEditorLoading() {
  const msg = currentLang === 'pt-BR' ? 'Analisando seu negócio...'
    : currentLang === 'es-ES' ? 'Analizando su negocio...'
    : currentLang === 'zh-CN' ? '正在分析您的业务...'
    : 'Analyzing your business...';
  editor.innerHTML = `<div class="doc-empty"><div class="de-icon" style="animation:spin 1s linear infinite;display:inline-block;">&#8635;</div><p>${msg}</p></div>`;
  editor.contentEditable = 'false';
  editor.contentEditable = 'true';
}

// ── Mermaid graph ─────────────────────────────────────────────────────────────
async function renderGraph(lang) {
  const svgId = 'gsv-' + (++graphRenderN);
  graphContainer.innerHTML = '<span style="font-size:12px;color:var(--text-lo)">Renderizando...</span>';

  try {
    const { svg } = await mermaid.render(svgId, buildGraphDef(lang));
    graphContainer.innerHTML = svg;
    graphRendered = true;
    graphContainer.querySelectorAll('.node').forEach(n => {
      n.style.cursor = 'pointer';
      n.addEventListener('click', () => {
        const h = editor.querySelector('h2, h1');
        if (h) h.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  } catch (err) {
    console.error('[Mermaid]', err);
    graphContainer.innerHTML = `<div class="graph-error"><strong>[Erro no diagrama]</strong> ${err.message?.slice(0,80) || ''}</div>`;
  }
}

// ── Ghost text engine ─────────────────────────────────────────────────────────
function getContext() {
  const sel = window.getSelection();
  if (!sel.rangeCount) return null;
  const r = sel.getRangeAt(0).cloneRange();
  r.selectNodeContents(editor);
  r.setEnd(sel.getRangeAt(0).endContainer, sel.getRangeAt(0).endOffset);
  const txt = r.toString();
  const paras = txt.split(/\n+/).filter(p => p.trim().length > 5);
  return paras.slice(-2).join('\n');
}

function showGhost(text) {
  removeGhost();
  if (!text) return;
  const sel = window.getSelection();
  if (!sel.rangeCount) return;
  const r = sel.getRangeAt(0).cloneRange();
  r.collapse(false);
  const g = document.createElement('span');
  g.className = 'ghost-text';
  g.id = 'ghost-node';
  g.contentEditable = 'false';
  g.textContent = ' ' + text;
  r.insertNode(g);
  const nr = document.createRange();
  nr.setStartBefore(g);
  nr.collapse(true);
  sel.removeAllRanges();
  sel.addRange(nr);
  ghostActive = true;
  ghostHintBar.classList.add('visible');
}

function removeGhost() {
  const g = document.getElementById('ghost-node');
  if (g) g.remove();
  ghostActive = false;
  ghostHintBar.classList.remove('visible');
}

function acceptGhost() {
  const g = document.getElementById('ghost-node');
  if (!g) return;
  const txt = g.textContent;
  const tn = document.createTextNode(txt);
  g.parentNode.replaceChild(tn, g);
  const r = document.createRange();
  r.setStartAfter(tn);
  r.collapse(true);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(r);
  ghostActive = false;
  ghostHintBar.classList.remove('visible');
  addTokOut(txt.length);
}

ghostDismiss.addEventListener('click', () => { removeGhost(); if (ghostController) { ghostController.abort(); ghostController = null; } });

editor.addEventListener('keydown', e => {
  if (e.key === 'Tab' && ghostActive) { e.preventDefault(); acceptGhost(); return; }
  if (!['Tab','Shift','Alt','Meta','Control'].includes(e.key)) {
    removeGhost();
    if (ghostController) { ghostController.abort(); ghostController = null; }
  }
});

editor.addEventListener('input', () => {
  removeGhost();
  if (ghostController) { ghostController.abort(); ghostController = null; }
  clearTimeout(ghostDebounce);

  ghostDebounce = setTimeout(async () => {
    const context = getContext();
    if (!context || context.trim().length < 20) return;
    const dna = `${form.nome || 'Empresa'} — Setor: ${form.setor}, Modelo: ${form.modelo}`;
    ghostController = new AbortController();
    ghostSpinner.classList.add('active');
    try {
      const r = await fetch('/api/ghost', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context, dna, lang: currentLang }),
        signal: ghostController.signal
      });
      const d = await r.json();
      if (d.completion) { showGhost(d.completion); addTokIn(context.length); }
    } catch (e) {
      if (e.name !== 'AbortError') console.warn('[Ghost]', e.message);
    } finally {
      ghostSpinner.classList.remove('active');
    }
  }, 1200);
});

docBody.addEventListener('mousedown', e => {
  if (e.target.id !== 'ghost-node') {
    removeGhost();
    if (ghostController) { ghostController.abort(); ghostController = null; }
  }
});

// ── Language selector ─────────────────────────────────────────────────────────
langSel.addEventListener('change', () => {
  currentLang = langSel.value;
  // Update step labels and instructions dynamically
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const h = document.getElementById('lbl-heading-' + i);
    const ins = document.getElementById('lbl-instr-' + i);
    const lbl = document.getElementById('sl-lbl-' + i);
    const headings = STEP_HEADINGS[currentLang] || STEP_HEADINGS['pt-BR'];
    const instrs = STEP_INSTRUCTIONS[currentLang] || STEP_INSTRUCTIONS['pt-BR'];
    const labels = STEP_LABELS[currentLang] || STEP_LABELS['pt-BR'];
    if (h) h.textContent = headings[i - 1] || '';
    if (ins) ins.textContent = instrs[i - 1] || '';
    if (lbl) lbl.textContent = labels[i - 1] || '';
  }
  // Update btn labels
  if (currentStep === TOTAL_STEPS) {
    btnNext.textContent = currentLang === 'pt-BR' ? 'Enviar para Análise ✦'
      : currentLang === 'es-ES' ? 'Enviar para Análisis ✦'
      : currentLang === 'zh-CN' ? '提交分析 ✦'
      : 'Submit for Analysis ✦';
  }
  if (graphRendered) renderGraph(currentLang);
  setEditorEmpty();
});

// ── Web Speech API ────────────────────────────────────────────────────────────
speechBtn.addEventListener('click', () => {
  if (!window.speechSynthesis) {
    alert('Seu navegador não suporta síntese de voz.');
    return;
  }
  if (speechActive) {
    speechSynthesis.cancel();
    speechActive = false;
    speechBtnLbl.textContent = currentLang === 'pt-BR' ? 'Ouvir' : 'Listen';
    speechBtn.style.borderColor = '';
    return;
  }

  const instrs = STEP_INSTRUCTIONS[currentLang] || STEP_INSTRUCTIONS['pt-BR'];
  const heading = (STEP_HEADINGS[currentLang] || STEP_HEADINGS['pt-BR'])[currentStep - 1] || '';
  const text = heading + '. ' + (instrs[currentStep - 1] || '');

  const u = new SpeechSynthesisUtterance(text);
  u.lang = currentLang === 'pt-BR' ? 'pt-BR' : currentLang === 'es-ES' ? 'es-ES' : currentLang === 'zh-CN' ? 'zh-CN' : 'en-US';
  u.rate = 0.92;
  u.pitch = 1;

  u.onstart = () => {
    speechActive = true;
    speechBtnLbl.textContent = '■ Parar';
    speechBtn.style.borderColor = 'var(--accent)';
  };
  u.onend = u.onerror = () => {
    speechActive = false;
    speechBtnLbl.textContent = currentLang === 'pt-BR' ? 'Ouvir' : 'Listen';
    speechBtn.style.borderColor = '';
  };

  speechSynthesis.cancel();
  speechSynthesis.speak(u);
});

// ── Translate document ────────────────────────────────────────────────────────
translateBtn.addEventListener('click', async () => {
  const content = editor.innerText;
  if (!content.trim() || content.includes('Preencha') || content.includes('Complete')) return;

  translateBtn.disabled = true;
  translateBtn.textContent = '...';
  addTokIn(content.length);

  try {
    const r = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, toLang: currentLang })
    });
    const d = await r.json();
    if (d.translated) {
      editor.innerHTML = renderMarkdown(d.translated);
      addTokOut(d.translated.length);
    }
  } catch (e) {
    console.error('[Translate]', e);
  } finally {
    translateBtn.disabled = false;
    translateBtn.textContent = currentLang === 'pt-BR' ? '▶ Traduzir Documento'
      : currentLang === 'es-ES' ? '▶ Traducir Documento'
      : currentLang === 'zh-CN' ? '▶ 翻译文档'
      : '▶ Translate Document';
  }
});

// ── Export ────────────────────────────────────────────────────────────────────
exportBtn.addEventListener('click', () => {
  const now = new Date().toISOString().slice(0,19).replace('T',' ');
  const content = editor.innerText || '(sem conteúdo)';
  let md = `# ${form.nome || 'Empresa'} — Relatório Executivo\n`;
  md += `**Gerado em:** ${now} | **Idioma:** ${currentLang}\n\n---\n\n`;
  md += `## Perfil do Negócio\n\n`;
  md += `| Campo | Valor |\n|---|---|\n`;
  md += `| Nome | ${form.nome} |\n`;
  md += `| Descrição | ${form.desc} |\n`;
  md += `| Setor | ${form.setor} |\n`;
  md += `| Modelo | ${form.modelo} |\n`;
  md += `| Jurídico | ${form.juridico} |\n`;
  md += `| Equipe | ${form.equipe} |\n`;
  md += `| Objetivo | ${form.objetivo} |\n`;
  md += `| Prazo | ${form.prazo} |\n\n---\n\n`;
  md += `## Análise Executiva\n\n${content}\n\n---\n\n`;
  md += `## Diagrama de Processo\n\n\`\`\`mermaid\n${buildGraphDef(currentLang)}\n\`\`\`\n\n---\n\n`;
  md += `## Uso de Tokens\n\n`;
  const cost = sessionTokIn * 0.10/1e6 + sessionTokOut * 0.40/1e6;
  md += `| Entrada | Saída | Custo Est. | Modelo |\n|---|---|---|---|\n`;
  md += `| ${sessionTokIn} tok | ${sessionTokOut} tok | $${cost.toFixed(6)} | ${lastModel} |\n`;

  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `relatorio-${(form.nome||'empresa').toLowerCase().replace(/\s+/g,'-')}-${Date.now()}.md`;
  a.click();
  URL.revokeObjectURL(url);
});

// ── Tokenomics ────────────────────────────────────────────────────────────────
const CTX = 32768;
const C_IN = 0.10/1e6, C_OUT = 0.40/1e6;
function tok(c) { return Math.ceil(c/4); }
function addTokIn(c)  { sessionTokIn  += tok(c); refreshToko(); }
function addTokOut(c) { sessionTokOut += tok(c); refreshToko(); }
function refreshToko() {
  const cost = sessionTokIn * C_IN + sessionTokOut * C_OUT;
  const total = sessionTokIn + sessionTokOut;
  tokoIn.textContent  = sessionTokIn.toLocaleString() + ' tok';
  tokoOut.textContent = sessionTokOut.toLocaleString() + ' tok';
  tokoCost.textContent = '$' + cost.toFixed(6);
  tokoCost.className = 'toko-val ' + (cost > 0.01 ? 'warn' : 'ok');
  tokoCtx.textContent = total.toLocaleString() + ' / 32k';
  tokoCtx.className = 'toko-val' + (total / CTX > 0.8 ? ' warn' : '');
  tokoModel.textContent = lastModel;
}

// ── Mobile ────────────────────────────────────────────────────────────────────
function checkMobile() {
  if (window.innerWidth <= 768) {
    wizard.classList.remove('hidden');
    docpanel.classList.add('hidden');
    mtabForm.classList.add('active');
    mtabDoc.classList.remove('active');
  } else {
    wizard.classList.remove('hidden');
    docpanel.classList.remove('hidden');
  }
}

function showMobileDoc() {
  wizard.classList.add('hidden');
  docpanel.classList.remove('hidden');
  mtabForm.classList.remove('active');
  mtabDoc.classList.add('active');
}

mtabForm.addEventListener('click', () => {
  wizard.classList.remove('hidden');
  docpanel.classList.add('hidden');
  mtabForm.classList.add('active');
  mtabDoc.classList.remove('active');
});

mtabDoc.addEventListener('click', () => {
  wizard.classList.add('hidden');
  docpanel.classList.remove('hidden');
  mtabDoc.classList.add('active');
  mtabForm.classList.remove('active');
});
