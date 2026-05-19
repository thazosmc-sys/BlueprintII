const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const emptyState = document.getElementById('empty-state');
const workspaceForm = document.getElementById('workspace-form');
const tags = document.getElementById('tags');

let conversationHistory = [];

// ── Tag toggle ──────────────────────────────────────────────
tags.addEventListener('click', (e) => {
  if (e.target.classList.contains('tag')) {
    e.target.classList.toggle('active');
  }
});

// ── Auto-resize textarea ─────────────────────────────────────
chatInput.addEventListener('input', () => {
  chatInput.style.height = 'auto';
  chatInput.style.height = Math.min(chatInput.scrollHeight, 140) + 'px';
});

// ── Send on Enter (Shift+Enter = newline) ────────────────────
chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

sendBtn.addEventListener('click', () => sendMessage());

// ── Workspace form → chat ────────────────────────────────────
workspaceForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('project-name').value.trim();
  const email = document.getElementById('owner-email').value.trim();
  const description = document.getElementById('description').value.trim();
  const priority = document.getElementById('priority').value;
  const activeTags = [...document.querySelectorAll('.tag.active')]
    .map(t => t.dataset.tag)
    .join(', ');

  if (!name && !description) {
    alert('Please fill in at least a project name or description.');
    return;
  }

  const parts = [];
  if (name) parts.push(`Project: ${name}`);
  if (email) parts.push(`Owner: ${email}`);
  if (priority) parts.push(`Priority: ${priority}`);
  if (activeTags) parts.push(`Tags: ${activeTags}`);
  if (description) parts.push(`\n${description}`);

  const prompt = `Here is a workspace submission:\n\n${parts.join('\n')}\n\nPlease review this and provide helpful feedback, suggestions, or next steps.`;
  sendMessage(prompt);
});

// ── Core send function ───────────────────────────────────────
async function sendMessage(overrideText) {
  const text = overrideText ?? chatInput.value.trim();
  if (!text) return;

  hideEmptyState();
  appendMessage('user', text);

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
      body: JSON.stringify({ message: text, history: conversationHistory.slice(0, -1) })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'Server error');
    }

    const reply = data.reply;
    conversationHistory.push({ role: 'model', parts: [{ text: reply }] });
    appendMessage('assistant', reply);
  } catch (err) {
    appendMessage('assistant', `Error: ${err.message}`);
    conversationHistory.pop();
  } finally {
    setLoading(false);
  }
}

// ── Helpers ──────────────────────────────────────────────────
function hideEmptyState() {
  if (emptyState) emptyState.style.display = 'none';
}

let typingEl = null;

function setLoading(on) {
  sendBtn.disabled = on;
  chatInput.disabled = on;

  if (on) {
    typingEl = document.createElement('div');
    typingEl.className = 'message assistant typing';
    typingEl.innerHTML = `
      <div class="avatar">AI</div>
      <div class="bubble">
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
      </div>`;
    chatMessages.appendChild(typingEl);
    scrollToBottom();
  } else {
    if (typingEl) { typingEl.remove(); typingEl = null; }
    chatInput.disabled = false;
    chatInput.focus();
  }
}

function appendMessage(role, text) {
  const wrapper = document.createElement('div');
  wrapper.className = `message ${role}`;

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = role === 'user' ? 'You' : 'AI';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  wrapper.appendChild(avatar);
  wrapper.appendChild(bubble);
  chatMessages.appendChild(wrapper);
  scrollToBottom();
}

function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
