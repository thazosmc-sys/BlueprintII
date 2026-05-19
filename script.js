// ── i18n ─────────────────────────────────────────────────────────────────────
const i18n = {
  'pt-BR': {
    brand: 'Motor de Blueprint', brandSub: 'Vivo',
    wsStartup: 'Workspace: Incubação de Startup', wsEcommerce: 'Workspace: E-Commerce',
    wsSaaS: 'Workspace: Plataforma SaaS', wsFintech: 'Workspace: Solução FinTech',
    exportBtn: '↓ Exportar Relatório', translateBtn: '▶ Traduzir Doc',
    editorLabel: 'Documento Estratégico', progressTitle: 'Índice de Maturidade',
    graphLabel: 'Fluxo de Processo — FSM',
    stage0: 'Ideação', stage1: 'Jurídico', stage2: 'Infraestrutura',
    stage3: 'Produto', stage4: 'Mercado', stage5: 'Operações', stage6: 'Expansão',
    tokoIn: 'ENT', tokoOut: 'SAÍ', tokoCost: 'CUSTO EST.', tokoCtx: 'JANELA CTX',
    ghostHint: 'para aceitar sugestão',
    sections: [
      { id: 'section-1', heading: '## 1. Visão Geral do Negócio', placeholder: 'Descreva o modelo de negócio, proposta de valor central e o problema que resolve no mercado...' },
      { id: 'section-2', heading: '## 2. Estrutura Jurídica e Compliance', placeholder: 'Defina o tipo societário, CNAE, enquadramento tributário e requisitos regulatórios...' },
      { id: 'section-3', heading: '## 3. Infraestrutura e Produção', placeholder: 'Mapeie a arquitetura tecnológica, stack de produção, fornecedores críticos e SLAs...' },
      { id: 'section-4', heading: '## 4. MVP e Desenvolvimento de Produto', placeholder: 'Defina o escopo mínimo viável, roadmap de features e critérios de validação de hipóteses...' },
      { id: 'section-5', heading: '## 5. Planejamento de Go-To-Market', placeholder: 'Estruture os canais de aquisição, ICP, estratégia de pricing e metas de penetração...' },
      { id: 'section-6', heading: '## 6. Operações e Escala', placeholder: 'Documente processos críticos, métricas OKR, estrutura de equipe e governança operacional...' },
      { id: 'section-7', heading: '## 7. Estratégia de Expansão', placeholder: 'Projete os vetores de crescimento, mercados-alvo secundários e requisitos de capital para escala...' },
    ],
    graphDef: `graph LR
    A([Ideação]):::n --> B([Jurídico]):::n
    B --> C([Infra]):::n
    C --> D([MVP]):::n
    D --> E([Mercado]):::n
    E --> F([Operações]):::n
    F --> G([Expansão]):::n
    classDef n fill:#12141e,stroke:#5b5ef4,color:#a5b4fc`,
  },
  'en-US': {
    brand: 'Living Blueprint', brandSub: 'Engine',
    wsStartup: 'Workspace: Startup Incubation', wsEcommerce: 'Workspace: E-Commerce Venture',
    wsSaaS: 'Workspace: SaaS Platform', wsFintech: 'Workspace: FinTech Solution',
    exportBtn: '↓ Export Report', translateBtn: '▶ Translate Doc',
    editorLabel: 'Strategic Document', progressTitle: 'Maturity Index',
    graphLabel: 'Process Flow — FSM',
    stage0: 'Ideation', stage1: 'Legal', stage2: 'Infrastructure',
    stage3: 'Product', stage4: 'Market', stage5: 'Operations', stage6: 'Expansion',
    tokoIn: 'IN', tokoOut: 'OUT', tokoCost: 'EST. COST', tokoCtx: 'CTX WINDOW',
    ghostHint: 'to accept suggestion',
    sections: [
      { id: 'section-1', heading: '## 1. Business Overview', placeholder: 'Describe the business model, core value proposition, and the market problem being solved...' },
      { id: 'section-2', heading: '## 2. Legal Structure & Compliance', placeholder: 'Define corporate structure, regulatory requirements, licensing, and compliance obligations...' },
      { id: 'section-3', heading: '## 3. Infrastructure & Production', placeholder: 'Map the technology architecture, production stack, critical vendors, and SLA requirements...' },
      { id: 'section-4', heading: '## 4. MVP & Product Development', placeholder: 'Define the minimum viable scope, feature roadmap, and hypothesis validation criteria...' },
      { id: 'section-5', heading: '## 5. Go-To-Market Planning', placeholder: 'Structure acquisition channels, ICP definition, pricing strategy, and market penetration targets...' },
      { id: 'section-6', heading: '## 6. Operations & Scale', placeholder: 'Document critical processes, OKR metrics, team structure, and operational governance...' },
      { id: 'section-7', heading: '## 7. Expansion Strategy', placeholder: 'Project growth vectors, secondary target markets, and capital requirements for scale...' },
    ],
    graphDef: `graph LR
    A([Ideation]):::n --> B([Legal]):::n
    B --> C([Infra]):::n
    C --> D([MVP]):::n
    D --> E([Market]):::n
    E --> F([Operations]):::n
    F --> G([Expansion]):::n
    classDef n fill:#12141e,stroke:#5b5ef4,color:#a5b4fc`,
  },
  'es-ES': {
    brand: 'Motor de Blueprint', brandSub: 'Vivo',
    wsStartup: 'Workspace: Incubación Startup', wsEcommerce: 'Workspace: E-Commerce',
    wsSaaS: 'Workspace: Plataforma SaaS', wsFintech: 'Workspace: Solución FinTech',
    exportBtn: '↓ Exportar Informe', translateBtn: '▶ Traducir Doc',
    editorLabel: 'Documento Estratégico', progressTitle: 'Índice de Madurez',
    graphLabel: 'Flujo de Proceso — FSM',
    stage0: 'Ideación', stage1: 'Legal', stage2: 'Infraestructura',
    stage3: 'Producto', stage4: 'Mercado', stage5: 'Operaciones', stage6: 'Expansión',
    tokoIn: 'ENT', tokoOut: 'SAL', tokoCost: 'COSTO EST.', tokoCtx: 'VENTANA CTX',
    ghostHint: 'para aceptar sugerencia',
    sections: [
      { id: 'section-1', heading: '## 1. Visión General del Negocio', placeholder: 'Describa el modelo de negocio, propuesta de valor y el problema de mercado que resuelve...' },
      { id: 'section-2', heading: '## 2. Estructura Jurídica y Compliance', placeholder: 'Defina el tipo societario, requisitos regulatorios y obligaciones de cumplimiento...' },
      { id: 'section-3', heading: '## 3. Infraestructura y Producción', placeholder: 'Mapee la arquitectura tecnológica, stack de producción, proveedores críticos y SLAs...' },
      { id: 'section-4', heading: '## 4. MVP y Desarrollo de Producto', placeholder: 'Defina el alcance mínimo viable, roadmap de funciones y criterios de validación...' },
      { id: 'section-5', heading: '## 5. Planificación Go-To-Market', placeholder: 'Estructure canales de adquisición, ICP, estrategia de precios y metas de penetración...' },
      { id: 'section-6', heading: '## 6. Operaciones y Escala', placeholder: 'Documente procesos críticos, métricas OKR, estructura de equipo y gobernanza...' },
      { id: 'section-7', heading: '## 7. Estrategia de Expansión', placeholder: 'Proyecte vectores de crecimiento, mercados secundarios y requisitos de capital...' },
    ],
    graphDef: `graph LR
    A([Ideación]):::n --> B([Legal]):::n
    B --> C([Infra]):::n
    C --> D([MVP]):::n
    D --> E([Mercado]):::n
    E --> F([Operaciones]):::n
    F --> G([Expansión]):::n
    classDef n fill:#12141e,stroke:#5b5ef4,color:#a5b4fc`,
  },
  'zh-CN': {
    brand: '活体蓝图', brandSub: '引擎',
    wsStartup: '工作区: 创业孵化', wsEcommerce: '工作区: 电商平台',
    wsSaaS: '工作区: SaaS平台', wsFintech: '工作区: 金融科技',
    exportBtn: '↓ 导出报告', translateBtn: '▶ 翻译文档',
    editorLabel: '战略文档', progressTitle: '成熟度指数',
    graphLabel: '流程图 — 有限状态机',
    stage0: '构思', stage1: '法律', stage2: '基础设施',
    stage3: '产品', stage4: '市场', stage5: '运营', stage6: '扩张',
    tokoIn: '输入', tokoOut: '输出', tokoCost: '估算成本', tokoCtx: '上下文窗口',
    ghostHint: '接受建议',
    sections: [
      { id: 'section-1', heading: '## 1. 业务概述', placeholder: '描述商业模式、核心价值主张以及所解决的市场问题...' },
      { id: 'section-2', heading: '## 2. 法律结构与合规', placeholder: '定义公司类型、监管要求、许可证及合规义务...' },
      { id: 'section-3', heading: '## 3. 基础设施与生产', placeholder: '绘制技术架构、生产技术栈、关键供应商及SLA要求...' },
      { id: 'section-4', heading: '## 4. MVP与产品开发', placeholder: '定义最小可行范围、功能路线图及假设验证标准...' },
      { id: 'section-5', heading: '## 5. 市场推广规划', placeholder: '构建获客渠道、ICP定义、定价策略及市场渗透目标...' },
      { id: 'section-6', heading: '## 6. 运营与规模化', placeholder: '记录关键流程、OKR指标、团队结构及运营治理...' },
      { id: 'section-7', heading: '## 7. 扩张战略', placeholder: '规划增长向量、次级目标市场及规模化资本要求...' },
    ],
    graphDef: `graph LR
    A([构思]):::n --> B([法律]):::n
    B --> C([基础设施]):::n
    C --> D([MVP]):::n
    D --> E([市场]):::n
    E --> F([运营]):::n
    F --> G([扩张]):::n
    classDef n fill:#12141e,stroke:#5b5ef4,color:#a5b4fc`,
  }
};

// ── Workspace DNA profiles ────────────────────────────────────────────────────
const WORKSPACE_DNA = {
  startup:   { title: 'Startup Incubation', domain: 'B2B SaaS, early-stage, Series A target' },
  ecommerce: { title: 'E-Commerce Venture', domain: 'D2C retail, marketplace integration, omnichannel' },
  saas:      { title: 'SaaS Platform',      domain: 'Enterprise SaaS, subscription, API-first' },
  fintech:   { title: 'FinTech Solution',   domain: 'Regulated financial tech, Open Banking, compliance-heavy' },
};

// ── State ─────────────────────────────────────────────────────────────────────
let currentLang      = 'en-US';
let currentWorkspace = 'startup';
let activeStages     = new Set();
let sessionTokensIn  = 0;
let sessionTokensOut = 0;
let lastModel        = 'gemini-2.0-flash';

// Ghost text state
let ghostDebounce    = null;
let ghostController  = null;
let ghostActive      = false;

// ── DOM Refs ──────────────────────────────────────────────────────────────────
const editor         = document.getElementById('editor');
const editorWrap     = document.getElementById('editor-wrap');
const langSelector   = document.getElementById('language-selector');
const wsSelector     = document.getElementById('workspace-selector');
const exportBtn      = document.getElementById('export-btn');
const translateBtn   = document.getElementById('translate-btn');
const graphContainer = document.getElementById('graph-container');
const graphRefreshBtn= document.getElementById('graph-refresh-btn');
const progressFill   = document.getElementById('progress-fill');
const progressPct    = document.getElementById('progress-pct');
const stagesEl       = document.getElementById('stages');
const mobileToggle   = document.getElementById('mobile-toggle');
const leftPanel      = document.getElementById('left-panel');
const rightPanel     = document.getElementById('right-panel');
const ghostHint      = document.getElementById('ghost-hint');
const ghostSpinner   = document.getElementById('ghost-spinner');
const tokoIn         = document.getElementById('toko-in');
const tokoOut        = document.getElementById('toko-out');
const tokoCost       = document.getElementById('toko-cost');
const tokoCtx        = document.getElementById('toko-ctx');
const tokoModel      = document.getElementById('toko-model');

// ── Init ──────────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  mermaid.initialize({
    startOnLoad: false,
    theme: 'dark',
    themeVariables: {
      darkMode: true,
      background: '#090a0f',
      primaryColor: '#12141e',
      primaryBorderColor: '#5b5ef4',
      primaryTextColor: '#a5b4fc',
      lineColor: '#2a2d45',
      edgeLabelBackground: '#090a0f',
      fontSize: '13px',
    },
    flowchart: { curve: 'basis', useMaxWidth: true },
  });

  applyTranslations(currentLang);
  populateEditor(currentLang);
  renderGraph(currentLang);
});

// ── i18n apply ────────────────────────────────────────────────────────────────
function applyTranslations(lang) {
  const t = i18n[lang] || i18n['en-US'];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  // Update workspace option labels
  document.querySelectorAll('[data-i18n-opt]').forEach(el => {
    const key = el.dataset.i18nOpt;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.documentElement.lang = lang.split('-')[0];
}

// ── Populate editor ───────────────────────────────────────────────────────────
function populateEditor(lang) {
  const t = i18n[lang] || i18n['en-US'];
  const wsDNA = WORKSPACE_DNA[currentWorkspace] || WORKSPACE_DNA.startup;

  let html = `<div class="editor-section" id="doc-title"><h1>${wsDNA.title} — Strategic Blueprint</h1></div>`;

  t.sections.forEach(s => {
    html += `
      <div class="editor-section" id="${s.id}">
        <h2>${s.heading.replace('## ', '')}</h2>
        <p class="placeholder-text" style="color:var(--text-lo);font-style:italic;">${s.placeholder}</p>
      </div>`;
  });

  editor.innerHTML = html;

  // Remove placeholder on first real input per section
  editor.addEventListener('input', removePlaceholdersOnType, { once: true });
}

function removePlaceholdersOnType() {
  document.querySelectorAll('.placeholder-text').forEach(el => {
    if (!el.textContent.trim() || el === document.activeElement) {
      el.remove();
    }
  });
}

// ── Mermaid graph render ──────────────────────────────────────────────────────
let graphRenderCount = 0;

async function renderGraph(lang) {
  const t = i18n[lang] || i18n['en-US'];
  const svgId = 'graph-svg-' + (++graphRenderCount);
  graphContainer.innerHTML = '<div style="color:var(--text-lo);font-size:12px;padding:8px 0;animation: none;">Rendering...</div>';

  try {
    const { svg } = await mermaid.render(svgId, t.graphDef);
    graphContainer.innerHTML = svg;
    addGraphNodeHandlers();
  } catch (err) {
    console.error('[Mermaid] Render error:', err);
    graphContainer.innerHTML = `
      <div class="graph-error">
        <strong>[GRAPH ERROR]</strong><br>
        Syntax error in FSM definition. The chart structure could not be rendered.<br>
        <small style="opacity:0.6;margin-top:4px;display:block;">${err.message?.slice(0, 80) || 'Unknown error'}</small>
      </div>`;
  }
}

function addGraphNodeHandlers() {
  const t = i18n[currentLang] || i18n['en-US'];

  // Build label → section ID map from stage pills
  const nodeMap = {};
  document.querySelectorAll('.stage-pill').forEach(pill => {
    const label = pill.querySelector('span:last-child')?.textContent?.trim().toLowerCase();
    if (label) nodeMap[label] = pill.dataset.section;
  });

  graphContainer.querySelectorAll('.node').forEach(node => {
    node.style.cursor = 'pointer';
    const labelEl = node.querySelector('span') || node.querySelector('p') || node;
    const rawLabel = (labelEl.textContent || '').trim().toLowerCase();

    // Find best matching section
    let targetSection = null;
    for (const [key, sectionId] of Object.entries(nodeMap)) {
      if (rawLabel.includes(key) || key.includes(rawLabel)) {
        targetSection = sectionId;
        break;
      }
    }

    node.addEventListener('click', () => {
      if (targetSection) {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.style.outline = '1px solid var(--accent)';
          setTimeout(() => el.style.outline = '', 1500);
        }
      }
    });
  });
}

// ── Stage pills ───────────────────────────────────────────────────────────────
stagesEl.addEventListener('click', e => {
  const pill = e.target.closest('.stage-pill');
  if (!pill) return;

  const stage = pill.dataset.stage;
  const sectionId = pill.dataset.section;

  if (activeStages.has(stage)) {
    activeStages.delete(stage);
    pill.classList.remove('active');
  } else {
    activeStages.add(stage);
    pill.classList.add('active');
  }

  updateProgress();

  if (sectionId) {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});

function updateProgress() {
  const total = document.querySelectorAll('.stage-pill').length;
  const done  = activeStages.size;
  const pct   = Math.round((done / total) * 100);
  progressFill.style.width = pct + '%';
  progressPct.textContent  = pct + '%';
}

// ── Language selector ─────────────────────────────────────────────────────────
langSelector.addEventListener('change', () => {
  currentLang = langSelector.value;
  applyTranslations(currentLang);
  renderGraph(currentLang);
  // Update stage labels
  const t = i18n[currentLang] || i18n['en-US'];
  document.querySelectorAll('.stage-pill').forEach((pill, i) => {
    const key = 'stage' + i;
    const span = pill.querySelector('span:last-child');
    if (span && t[key]) span.textContent = t[key];
  });
});

// ── Workspace selector ────────────────────────────────────────────────────────
wsSelector.addEventListener('change', () => {
  currentWorkspace = wsSelector.value;
  populateEditor(currentLang);
  activeStages.clear();
  document.querySelectorAll('.stage-pill').forEach(p => p.classList.remove('active'));
  updateProgress();
});

// ── Graph refresh ─────────────────────────────────────────────────────────────
graphRefreshBtn.addEventListener('click', () => renderGraph(currentLang));

// ── Ghost Text Engine ─────────────────────────────────────────────────────────
function getContextAroundCursor() {
  const selection = window.getSelection();
  if (!selection.rangeCount) return null;

  const range = selection.getRangeAt(0);
  const preRange = range.cloneRange();
  preRange.selectNodeContents(editor);
  preRange.setEnd(range.endContainer, range.endOffset);
  const textBefore = preRange.toString();

  const paragraphs = textBefore.split(/\n+/).filter(p => p.trim().length > 5);
  return paragraphs.slice(-2).join('\n');
}

function showGhostText(text) {
  removeGhostText();
  if (!text) return;

  const selection = window.getSelection();
  if (!selection.rangeCount) return;

  const range = selection.getRangeAt(0).cloneRange();
  range.collapse(false);

  const ghost = document.createElement('span');
  ghost.className = 'ghost-text';
  ghost.id = 'ghost-node';
  ghost.setAttribute('contenteditable', 'false');
  ghost.textContent = ' ' + text;

  range.insertNode(ghost);

  // Restore cursor to before the ghost
  const newRange = document.createRange();
  newRange.setStartBefore(ghost);
  newRange.collapse(true);
  selection.removeAllRanges();
  selection.addRange(newRange);

  ghostActive = true;
  ghostHint.style.display = 'block';
}

function removeGhostText() {
  const ghost = document.getElementById('ghost-node');
  if (ghost) ghost.remove();
  ghostActive = false;
  ghostHint.style.display = 'none';
}

function acceptGhostText() {
  const ghost = document.getElementById('ghost-node');
  if (!ghost) return;

  const text = ghost.textContent;
  const textNode = document.createTextNode(text);
  ghost.parentNode.replaceChild(textNode, ghost);

  const range = document.createRange();
  range.setStartAfter(textNode);
  range.collapse(true);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);

  ghostActive = false;
  ghostHint.style.display = 'none';
  addOutputTokens(text.length);
}

// Editor input events
editor.addEventListener('keydown', e => {
  if (e.key === 'Tab' && ghostActive) {
    e.preventDefault();
    acceptGhostText();
    return;
  }
  // Any other key: cancel ghost
  if (e.key !== 'Tab' && e.key !== 'Shift' && e.key !== 'Alt' && e.key !== 'Meta' && e.key !== 'Control') {
    removeGhostText();
    if (ghostController) { ghostController.abort(); ghostController = null; }
  }
});

editor.addEventListener('input', () => {
  removeGhostText();

  if (ghostController) { ghostController.abort(); ghostController = null; }
  clearTimeout(ghostDebounce);

  ghostDebounce = setTimeout(async () => {
    const context = getContextAroundCursor();
    if (!context || context.trim().length < 20) return;

    const wsDNA = WORKSPACE_DNA[currentWorkspace] || WORKSPACE_DNA.startup;
    const dna = `${wsDNA.title} — ${wsDNA.domain}`;

    ghostController = new AbortController();
    ghostSpinner.classList.add('active');

    try {
      const res = await fetch('/api/ghost', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context, dna, lang: currentLang }),
        signal: ghostController.signal
      });
      const data = await res.json();
      if (data.completion) {
        showGhostText(data.completion);
        addInputTokens(context.length);
      }
    } catch (err) {
      if (err.name !== 'AbortError') console.warn('[Ghost] Error:', err.message);
    } finally {
      ghostSpinner.classList.remove('active');
    }
  }, 1200);
});

// Clicking elsewhere removes ghost
editorWrap.addEventListener('mousedown', e => {
  if (e.target.id !== 'ghost-node') {
    removeGhostText();
    if (ghostController) { ghostController.abort(); ghostController = null; }
  }
});

// ── Tokenomics ────────────────────────────────────────────────────────────────
const COST_PER_IN_TOKEN  = 0.10 / 1_000_000;  // $0.10 per 1M input tokens
const COST_PER_OUT_TOKEN = 0.40 / 1_000_000;  // $0.40 per 1M output tokens
const CTX_WINDOW         = 32768;

function charsToTokens(chars) { return Math.ceil(chars / 4); }

function addInputTokens(chars) {
  sessionTokensIn += charsToTokens(chars);
  refreshTokenomics();
}

function addOutputTokens(chars) {
  sessionTokensOut += charsToTokens(chars);
  refreshTokenomics();
}

function refreshTokenomics() {
  const cost = (sessionTokensIn * COST_PER_IN_TOKEN + sessionTokensOut * COST_PER_OUT_TOKEN);
  const totalTokens = sessionTokensIn + sessionTokensOut;
  const ctxPct = Math.min(Math.round((totalTokens / CTX_WINDOW) * 100), 100);

  tokoIn.textContent  = sessionTokensIn.toLocaleString() + ' tok';
  tokoOut.textContent = sessionTokensOut.toLocaleString() + ' tok';
  tokoCost.textContent = '$' + cost.toFixed(6);
  tokoCost.className  = 'toko-value ' + (cost > 0.01 ? 'warn' : 'ok');
  tokoCtx.textContent = totalTokens.toLocaleString() + ' / 32k';
  tokoCtx.className   = 'toko-value ' + (ctxPct > 80 ? 'warn' : '');
  tokoModel.textContent = lastModel;
}

// ── Translate Document ────────────────────────────────────────────────────────
translateBtn.addEventListener('click', async () => {
  const content = editor.innerText;
  if (!content.trim()) return;

  translateBtn.disabled = true;
  translateBtn.textContent = '...';
  addInputTokens(content.length);

  try {
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, toLang: currentLang })
    });
    const data = await res.json();
    if (data.translated) {
      // Replace editor content with translated text (plain text → re-populate with structure)
      const sections = data.translated.split(/\n(?=##)/);
      let html = '';
      sections.forEach((block, i) => {
        const lines = block.trim().split('\n');
        const heading = lines[0].replace(/^#+\s*/, '');
        const body = lines.slice(1).join('\n').trim();
        html += `<div class="editor-section" id="section-${i+1}"><h2>${heading}</h2>${body ? `<p>${body.replace(/\n/g, '<br>')}</p>` : ''}</div>`;
      });
      if (html) editor.innerHTML = html;
      addOutputTokens(data.translated.length);
    }
  } catch (err) {
    console.error('[Translate] Error:', err);
  } finally {
    const t = i18n[currentLang] || i18n['en-US'];
    translateBtn.textContent = t.translateBtn || '▶ Translate Doc';
    translateBtn.disabled = false;
  }
});

// ── Export Report ─────────────────────────────────────────────────────────────
exportBtn.addEventListener('click', () => {
  const t = i18n[currentLang] || i18n['en-US'];
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
  const wsDNA = WORKSPACE_DNA[currentWorkspace] || WORKSPACE_DNA.startup;
  const graphDef = (i18n[currentLang] || i18n['en-US']).graphDef;

  const activeStagePills = [...document.querySelectorAll('.stage-pill.active')]
    .map(p => '- [x] ' + p.querySelector('span:last-child')?.textContent);
  const inactivePills = [...document.querySelectorAll('.stage-pill:not(.active)')]
    .map(p => '- [ ] ' + p.querySelector('span:last-child')?.textContent);

  let md = `# Executive Blueprint Report\n`;
  md += `**Workspace:** ${wsDNA.title} | **Language:** ${currentLang} | **Generated:** ${now}\n\n`;
  md += `---\n\n`;
  md += `## Maturity Checklist\n\n`;
  md += [...activeStagePills, ...inactivePills].join('\n') + '\n\n';
  md += `---\n\n`;
  md += `## Strategic Document\n\n`;
  md += editor.innerText + '\n\n';
  md += `---\n\n`;
  md += `## Process Flow (Mermaid FSM)\n\n`;
  md += '```mermaid\n' + graphDef + '\n```\n\n';
  md += `---\n\n`;
  md += `## Session Tokenomics\n\n`;
  md += `| Metric | Value |\n|---|---|\n`;
  md += `| Input Tokens | ${sessionTokensIn.toLocaleString()} |\n`;
  md += `| Output Tokens | ${sessionTokensOut.toLocaleString()} |\n`;
  md += `| Estimated Cost | $${(sessionTokensIn * COST_PER_IN_TOKEN + sessionTokensOut * COST_PER_OUT_TOKEN).toFixed(6)} |\n`;
  md += `| Model | ${lastModel} |\n`;

  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `blueprint-${currentWorkspace}-${Date.now()}.md`;
  a.click();
  URL.revokeObjectURL(url);
});

// ── Mobile toggle ─────────────────────────────────────────────────────────────
let mobileShowLeft = false;

mobileToggle.addEventListener('click', () => {
  mobileShowLeft = !mobileShowLeft;
  if (mobileShowLeft) {
    leftPanel.classList.remove('hidden');
    rightPanel.classList.add('hidden');
    mobileToggle.textContent = '✕';
  } else {
    leftPanel.classList.add('hidden');
    rightPanel.classList.remove('hidden');
    mobileToggle.textContent = '⇄';
  }
});

// Initial mobile state: hide left panel on small screens
function checkMobile() {
  if (window.innerWidth <= 768) {
    leftPanel.classList.add('hidden');
    rightPanel.classList.remove('hidden');
    mobileToggle.style.display = 'flex';
    mobileShowLeft = false;
  } else {
    leftPanel.classList.remove('hidden');
    rightPanel.classList.remove('hidden');
    mobileToggle.style.display = 'none';
  }
}

window.addEventListener('resize', checkMobile);
checkMobile();
