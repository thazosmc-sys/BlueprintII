// ── i18n Dictionary ──────────────────────────────────────────────────────────
const i18n = {
  'pt-BR': {
    headerTitle:    'Comitê Executivo Virtual',
    headerSub:      'powered by Gemini',
    tabWorkspace:   'Workspace',
    tabChat:        'Consultor',
    progressLabel:  'Progresso de Validação',
    checklistTitle: 'Checklist Operacional',
    check0:         'Definição Jurídica e CNAE',
    check1:         'Estrutura Financeira e Margens',
    check2:         'Arquitetura de Infraestrutura Tech',
    check3:         'Planejamento de Go-To-Market',
    check4:         'Guardrails de Atendimento',
    workspaceTitle: 'Perfil do Negócio',
    labelProject:   'Nome do Projeto',
    labelEmail:     'E-mail do Responsável',
    labelDesc:      'Descrição do Negócio',
    labelPriority:  'Nível de Prioridade',
    labelTags:      'Domínios',
    phProject:      'ex.: Plataforma SaaS B2B',
    phEmail:        'ceo@empresa.com.br',
    phDesc:         'Descreva o modelo de negócio, mercado-alvo e proposta de valor...',
    prioNone:       'Selecionar prioridade',
    prioLow:        'Baixa',
    prioMed:        'Média',
    prioHigh:       'Alta',
    prioCrit:       'Crítica',
    tagLegal:       'Jurídico',
    tagFinance:     'Finanças',
    tagTech:        'Tecnologia',
    tagMarketing:   'Marketing',
    tagOps:         'Operações',
    tagHR:          'RH',
    submitBtn:      'Enviar para Análise Executiva ↗',
    chatTitle:      'Comitê Executivo',
    exportBtn:      'Exportar Relatório',
    emptyState:     'Submeta o perfil do negócio ou faça uma consulta ao Comitê Executivo.',
    chatPh:         'Digite sua consulta executiva...',
    hint:           'Enter para enviar · Shift+Enter para nova linha',
    exportFilename: 'relatorio-executivo.md',
    exportHeader:   '# Relatório Executivo — Comitê C-Level Virtual',
    promptPrefix:   'Submissão de Workspace:\n\n',
    promptSuffix:   '\n\nAnalise este perfil de negócio com rigor executivo, cobrindo viabilidade jurídica, financeira, tecnológica, de marketing e operacional.',
  },
  'en-US': {
    headerTitle:    'Executive AI Committee',
    headerSub:      'powered by Gemini',
    tabWorkspace:   'Workspace',
    tabChat:        'Assistant',
    progressLabel:  'Validation Progress',
    checklistTitle: 'Validation Checklist',
    check0:         'Legal Definition & Business Classification',
    check1:         'Financial Structure & Margins',
    check2:         'Technology Infrastructure Architecture',
    check3:         'Go-To-Market Planning',
    check4:         'Service & Support Guardrails',
    workspaceTitle: 'Business Profile',
    labelProject:   'Project Name',
    labelEmail:     'Owner Email',
    labelDesc:      'Business Description',
    labelPriority:  'Priority Level',
    labelTags:      'Domain Tags',
    phProject:      'e.g. FinTech B2B Platform',
    phEmail:        'ceo@company.com',
    phDesc:         'Describe your business model, target market, and core value proposition...',
    prioNone:       'Select priority',
    prioLow:        'Low',
    prioMed:        'Medium',
    prioHigh:       'High',
    prioCrit:       'Critical',
    tagLegal:       'Legal',
    tagFinance:     'Finance',
    tagTech:        'Technology',
    tagMarketing:   'Marketing',
    tagOps:         'Operations',
    tagHR:          'HR',
    submitBtn:      'Submit for Executive Analysis ↗',
    chatTitle:      'Executive Committee',
    exportBtn:      'Export Report',
    emptyState:     'Submit your business profile or type a question to engage the Executive Committee.',
    chatPh:         'Enter your consultation query...',
    hint:           'Enter to send · Shift+Enter for new line',
    exportFilename: 'executive-report.md',
    exportHeader:   '# Executive Report — Virtual C-Level Committee',
    promptPrefix:   'Workspace Submission:\n\n',
    promptSuffix:   '\n\nAnalyze this business profile with executive rigor, covering legal, financial, technological, marketing, and operational viability.',
  },
  'es-ES': {
    headerTitle:    'Comité Ejecutivo Virtual',
    headerSub:      'powered by Gemini',
    tabWorkspace:   'Workspace',
    tabChat:        'Asistente',
    progressLabel:  'Progreso de Validación',
    checklistTitle: 'Lista de Verificación',
    check0:         'Definición Jurídica y Clasificación',
    check1:         'Estructura Financiera y Márgenes',
    check2:         'Arquitectura de Infraestructura Tech',
    check3:         'Planificación de Go-To-Market',
    check4:         'Guardrails de Atención al Cliente',
    workspaceTitle: 'Perfil del Negocio',
    labelProject:   'Nombre del Proyecto',
    labelEmail:     'Email del Responsable',
    labelDesc:      'Descripción del Negocio',
    labelPriority:  'Nivel de Prioridad',
    labelTags:      'Dominios',
    phProject:      'ej. Plataforma SaaS B2B',
    phEmail:        'ceo@empresa.com',
    phDesc:         'Describa el modelo de negocio, mercado objetivo y propuesta de valor...',
    prioNone:       'Seleccionar prioridad',
    prioLow:        'Baja',
    prioMed:        'Media',
    prioHigh:       'Alta',
    prioCrit:       'Crítica',
    tagLegal:       'Legal',
    tagFinance:     'Finanzas',
    tagTech:        'Tecnología',
    tagMarketing:   'Marketing',
    tagOps:         'Operaciones',
    tagHR:          'RRHH',
    submitBtn:      'Enviar para Análisis Ejecutivo ↗',
    chatTitle:      'Comité Ejecutivo',
    exportBtn:      'Exportar Informe',
    emptyState:     'Envíe su perfil de negocio o escriba una consulta al Comité Ejecutivo.',
    chatPh:         'Ingrese su consulta ejecutiva...',
    hint:           'Enter para enviar · Shift+Enter para nueva línea',
    exportFilename: 'informe-ejecutivo.md',
    exportHeader:   '# Informe Ejecutivo — Comité C-Level Virtual',
    promptPrefix:   'Envío de Workspace:\n\n',
    promptSuffix:   '\n\nAnalice este perfil de negocio con rigor ejecutivo, cubriendo viabilidad jurídica, financiera, tecnológica, de marketing y operacional.',
  },
  'zh-CN': {
    headerTitle:    '虚拟高管委员会',
    headerSub:      'powered by Gemini',
    tabWorkspace:   '工作区',
    tabChat:        '顾问',
    progressLabel:  '验证进度',
    checklistTitle: '运营清单',
    check0:         '法律定义与业务分类',
    check1:         '财务结构与利润率',
    check2:         '技术基础设施架构',
    check3:         '市场推广计划',
    check4:         '服务与支持护栏',
    workspaceTitle: '业务档案',
    labelProject:   '项目名称',
    labelEmail:     '负责人邮箱',
    labelDesc:      '业务描述',
    labelPriority:  '优先级',
    labelTags:      '业务领域',
    phProject:      '例：B2B金融科技平台',
    phEmail:        'ceo@company.com',
    phDesc:         '描述您的商业模式、目标市场和核心价值主张...',
    prioNone:       '选择优先级',
    prioLow:        '低',
    prioMed:        '中',
    prioHigh:       '高',
    prioCrit:       '紧急',
    tagLegal:       '法律',
    tagFinance:     '财务',
    tagTech:        '技术',
    tagMarketing:   '市场营销',
    tagOps:         '运营',
    tagHR:          '人力资源',
    submitBtn:      '提交执行分析 ↗',
    chatTitle:      '高管委员会',
    exportBtn:      '导出报告',
    emptyState:     '提交业务档案或输入问题以启动高管委员会咨询。',
    chatPh:         '输入您的咨询问题...',
    hint:           'Enter 发送 · Shift+Enter 换行',
    exportFilename: 'executive-report-zh.md',
    exportHeader:   '# 执行报告 — 虚拟高管委员会',
    promptPrefix:   '工作区提交:\n\n',
    promptSuffix:   '\n\n请以严格的执行标准分析此业务档案，涵盖法律、财务、技术、市场营销和运营可行性。',
  }
};

// ── State ────────────────────────────────────────────────────────────────────
let currentLang = 'en-US';
let conversationHistory = [];

// ── DOM Refs ─────────────────────────────────────────────────────────────────
const chatMessages   = document.getElementById('chat-messages');
const chatInput      = document.getElementById('chat-input');
const sendBtn        = document.getElementById('send-btn');
const emptyState     = document.getElementById('empty-state');
const workspaceForm  = document.getElementById('workspace-form');
const tagsContainer  = document.getElementById('tags');
const langSelector   = document.getElementById('language-selector');
const exportBtn      = document.getElementById('export-btn');
const progressFill   = document.getElementById('progress-fill');
const progressPct    = document.getElementById('progress-pct');
const tabWorkspace   = document.getElementById('tab-workspace');
const tabChat        = document.getElementById('tab-chat');
const panelWorkspace = document.getElementById('panel-workspace');
const panelChat      = document.getElementById('panel-chat');

// ── i18n: Apply translations ──────────────────────────────────────────────────
function applyTranslations(lang) {
  const t = i18n[lang] || i18n['en-US'];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  document.documentElement.lang = lang.split('-')[0];
}

// ── Language selector ─────────────────────────────────────────────────────────
langSelector.addEventListener('change', () => {
  currentLang = langSelector.value;
  applyTranslations(currentLang);
});

// ── Mobile Tabs ───────────────────────────────────────────────────────────────
function isMobile() { return window.innerWidth <= 640; }

tabWorkspace.addEventListener('click', () => {
  if (!isMobile()) return;
  tabWorkspace.classList.add('active');
  tabChat.classList.remove('active');
  panelWorkspace.classList.remove('hidden');
  panelChat.classList.add('hidden');
});

tabChat.addEventListener('click', () => {
  if (!isMobile()) return;
  tabChat.classList.add('active');
  tabWorkspace.classList.remove('active');
  panelChat.classList.remove('hidden');
  panelWorkspace.classList.add('hidden');
});

window.addEventListener('resize', () => {
  if (!isMobile()) {
    panelWorkspace.classList.remove('hidden');
    panelChat.classList.remove('hidden');
  }
});

// ── Checklist + Progress ──────────────────────────────────────────────────────
document.querySelectorAll('.check-item input[type="checkbox"]').forEach(cb => {
  cb.addEventListener('change', () => {
    cb.closest('.check-item').classList.toggle('checked', cb.checked);
    updateProgress();
  });
});

function updateProgress() {
  const total   = document.querySelectorAll('.check-item input[type="checkbox"]').length;
  const checked = document.querySelectorAll('.check-item input[type="checkbox"]:checked').length;
  const pct     = Math.round((checked / total) * 100);
  progressFill.style.width = pct + '%';
  progressPct.textContent  = pct + '%';
}

// ── Tag toggle ────────────────────────────────────────────────────────────────
tagsContainer.addEventListener('click', e => {
  if (e.target.classList.contains('tag')) {
    e.target.classList.toggle('active');
  }
});

// ── Auto-resize textarea ──────────────────────────────────────────────────────
chatInput.addEventListener('input', () => {
  chatInput.style.height = 'auto';
  chatInput.style.height = Math.min(chatInput.scrollHeight, 130) + 'px';
});

// ── Send handlers ─────────────────────────────────────────────────────────────
chatInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

sendBtn.addEventListener('click', () => sendMessage());

// ── Workspace form → chat ─────────────────────────────────────────────────────
workspaceForm.addEventListener('submit', e => {
  e.preventDefault();

  const t       = i18n[currentLang] || i18n['en-US'];
  const name    = document.getElementById('project-name').value.trim();
  const email   = document.getElementById('owner-email').value.trim();
  const desc    = document.getElementById('description').value.trim();
  const priority = document.getElementById('priority').value;
  const tags    = [...document.querySelectorAll('.tag.active')].map(el => el.textContent).join(', ');
  const checklist = [...document.querySelectorAll('.check-item input[type="checkbox"]:checked')]
    .map(cb => cb.closest('.check-item').querySelector('span').textContent).join(', ');

  if (!name && !desc) {
    alert(currentLang === 'pt-BR'
      ? 'Preencha ao menos o nome do projeto ou a descrição.'
      : currentLang === 'es-ES'
      ? 'Complete al menos el nombre del proyecto o la descripción.'
      : currentLang === 'zh-CN'
      ? '请至少填写项目名称或描述。'
      : 'Please fill in at least a project name or description.');
    return;
  }

  const parts = [];
  if (name)      parts.push(`**Project:** ${name}`);
  if (email)     parts.push(`**Owner:** ${email}`);
  if (priority)  parts.push(`**Priority:** ${priority}`);
  if (tags)      parts.push(`**Domains:** ${tags}`);
  if (checklist) parts.push(`**Validated Steps:** ${checklist}`);
  if (desc)      parts.push(`\n**Description:**\n${desc}`);

  const prompt = t.promptPrefix + parts.join('\n') + t.promptSuffix;
  sendMessage(prompt, true);

  // Switch to chat on mobile after submit
  if (isMobile()) tabChat.click();
});

// ── Core send function ────────────────────────────────────────────────────────
async function sendMessage(overrideText, isFormSubmission = false) {
  const text = overrideText ?? chatInput.value.trim();
  if (!text) return;

  hideEmptyState();

  const displayText = isFormSubmission
    ? (i18n[currentLang] || i18n['en-US']).promptPrefix.trim()
      .replace('\n\n', '') + ' [workspace submission]'
    : text;

  appendMessage('user', text, isFormSubmission);

  if (!overrideText) {
    chatInput.value = '';
    chatInput.style.height = 'auto';
  }

  setLoading(true);
  conversationHistory.push({ role: 'user', parts: [{ text }] });

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: text,
        history: conversationHistory.slice(0, -1),
        lang: currentLang
      })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Server error');

    const reply = data.reply;
    conversationHistory.push({ role: 'model', parts: [{ text: reply }] });
    appendMessage('assistant', reply);
  } catch (err) {
    appendMessage('assistant', `**[ERROR]** ${err.message}`);
    conversationHistory.pop();
  } finally {
    setLoading(false);
  }
}

// ── Markdown renderer ─────────────────────────────────────────────────────────
function renderMarkdown(raw) {
  let html = raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Code blocks (before inline code)
  html = html.replace(/```[\w]*\n?([\s\S]*?)```/g, (_, code) =>
    `<pre><code>${code.trim()}</code></pre>`);

  // Tables
  html = html.replace(/((?:\|[^\n]+\|\n?)+)/g, tableBlock => {
    const rows = tableBlock.trim().split('\n').filter(r => r.trim());
    let tableHtml = '<table>';
    rows.forEach((row, i) => {
      if (/^[\|\s\-:]+$/.test(row)) return;
      const cells = row.split('|').filter((_, ci) => ci > 0 && ci < row.split('|').length - 1);
      const tag = i === 0 ? 'th' : 'td';
      tableHtml += '<tr>' + cells.map(c => `<${tag}>${c.trim()}</${tag}>`).join('') + '</tr>';
    });
    tableHtml += '</table>';
    return tableHtml;
  });

  // Headings
  html = html.replace(/^#### (.+)$/gm, '<h4>$1</h4>');
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h2>$1</h2>');

  // Horizontal rule
  html = html.replace(/^---+$/gm, '<hr>');

  // Bold / Italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/__(.+?)__/g, '<strong>$1</strong>');
  html = html.replace(/_(.+?)_/g, '<em>$1</em>');

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Ordered lists
  html = html.replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>');
  html = html.replace(/(<li>.*<\/li>)\n(<li>)/g, '$1$2');
  html = html.replace(/(<li>[\s\S]+?<\/li>(?!\s*<li>))/g, '<ol>$1</ol>');

  // Unordered lists
  html = html.replace(/^[-*] (.+)$/gm, '<li>$1</li>');

  // Wrap consecutive <li> items not inside <ol> in <ul>
  html = html.replace(/(<li>(?:(?!<\/ol>)[\s\S])*?<\/li>)(?!\s*<\/ol>)/g, match => {
    if (!match.includes('<ol>')) return `<ul>${match}</ul>`;
    return match;
  });

  // Paragraphs — wrap lines that aren't block elements
  const blockTags = /^(<h[2-4]|<ul|<ol|<li|<table|<pre|<hr|<\/)/;
  html = html.split('\n').map(line => {
    if (line.trim() === '') return '';
    if (blockTags.test(line.trim())) return line;
    return `<p>${line}</p>`;
  }).join('\n');

  // Clean up empty paragraphs
  html = html.replace(/<p><\/p>/g, '');

  return html;
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function hideEmptyState() {
  if (emptyState) emptyState.style.display = 'none';
}

let typingEl = null;

function setLoading(on) {
  sendBtn.disabled  = on;
  chatInput.disabled = on;

  if (on) {
    typingEl = document.createElement('div');
    typingEl.className = 'message assistant typing';
    typingEl.innerHTML = `
      <div class="avatar">AI</div>
      <div class="bubble">
        <div class="dot"></div><div class="dot"></div><div class="dot"></div>
      </div>`;
    chatMessages.appendChild(typingEl);
    scrollToBottom();
  } else {
    if (typingEl) { typingEl.remove(); typingEl = null; }
    chatInput.disabled = false;
    chatInput.focus();
  }
}

function appendMessage(role, rawText, isCollapsed = false) {
  const wrapper = document.createElement('div');
  wrapper.className = `message ${role}`;

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = role === 'user' ? 'YOU' : 'AI';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';

  if (role === 'assistant') {
    bubble.innerHTML = renderMarkdown(rawText);
    bubble.dataset.raw = rawText;
  } else {
    bubble.textContent = isCollapsed
      ? rawText.split('\n')[0].slice(0, 120) + (rawText.length > 120 ? '...' : '')
      : rawText;
    bubble.dataset.raw = rawText;
  }

  wrapper.appendChild(avatar);
  wrapper.appendChild(bubble);
  chatMessages.appendChild(wrapper);
  scrollToBottom();
}

function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ── Export Report ─────────────────────────────────────────────────────────────
exportBtn.addEventListener('click', () => {
  const t = i18n[currentLang] || i18n['en-US'];
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ');

  let md = `${t.exportHeader}\n`;
  md += `**Generated:** ${now} | **Language:** ${currentLang}\n\n`;
  md += '---\n\n';

  const messages = chatMessages.querySelectorAll('.message:not(.typing)');

  if (messages.length === 0) {
    alert(currentLang === 'pt-BR'
      ? 'Nenhuma conversa para exportar.'
      : currentLang === 'es-ES'
      ? 'No hay conversación para exportar.'
      : currentLang === 'zh-CN'
      ? '暂无对话可导出。'
      : 'No conversation to export.');
    return;
  }

  messages.forEach((msg, idx) => {
    const isUser = msg.classList.contains('user');
    const bubble = msg.querySelector('.bubble');
    const raw    = bubble?.dataset?.raw || bubble?.textContent || '';
    const role   = isUser
      ? (currentLang === 'pt-BR' ? '### Consulta' : currentLang === 'es-ES' ? '### Consulta' : currentLang === 'zh-CN' ? '### 查询' : '### Query')
      : (currentLang === 'pt-BR' ? '### Resposta do Comitê' : currentLang === 'es-ES' ? '### Respuesta del Comité' : currentLang === 'zh-CN' ? '### 委员会回复' : '### Committee Response');

    md += `${role}\n\n${raw}\n\n---\n\n`;
  });

  // Checklist state
  const checked = [...document.querySelectorAll('.check-item input[type="checkbox"]:checked')]
    .map(cb => '- [x] ' + cb.closest('.check-item').querySelector('span').textContent);
  const unchecked = [...document.querySelectorAll('.check-item input[type="checkbox"]:not(:checked)')]
    .map(cb => '- [ ] ' + cb.closest('.check-item').querySelector('span').textContent);

  md += currentLang === 'pt-BR' ? '## Status do Checklist\n\n'
    : currentLang === 'es-ES' ? '## Estado del Checklist\n\n'
    : currentLang === 'zh-CN' ? '## 清单状态\n\n'
    : '## Checklist Status\n\n';
  md += [...checked, ...unchecked].join('\n') + '\n';

  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = t.exportFilename;
  a.click();
  URL.revokeObjectURL(url);
});

// ── Init ──────────────────────────────────────────────────────────────────────
applyTranslations(currentLang);
updateProgress();
