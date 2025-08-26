(() => {
  const fab = document.querySelector('.agri-chat-fab');
  const win = document.querySelector('.agri-chat-window');
  const closeBtn = document.querySelector('.agri-chat-close');
  const input = document.getElementById('agri-input');
  const sendBtn = document.getElementById('agri-send');
  const msgs = document.getElementById('agri-messages');
  const langSel = document.getElementById('agri-lang');

  let history = []; // {role:'user'|'assistant', content:''}

  const toggle = () => win.classList.toggle('hidden');
  fab.addEventListener('click', toggle);
  closeBtn.addEventListener('click', toggle);

  // Auto-resize textarea
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 140) + 'px';
  });

  // Enter to send, Shift+Enter = newline
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  });
  sendBtn.addEventListener('click', send);

  function append(role, text, klass=''){
    const el = document.createElement('div');
    el.className = `msg ${role} ${klass}`.trim();
    el.textContent = text;
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
    return el;
  }

  async function send(){
    const text = input.value.trim();
    if (!text) return;
    append('user', text);
    input.value = ''; input.style.height='auto';

    const typing = append('bot','…', 'typing');

    try {
      const res = await fetch('http://127.0.0.1:8000/api/chat', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
          message: text,
          history,
          language: langSel.value
        })
      });
      const data = await res.json();
      typing.remove();
      append('bot', data.reply || '(no reply)');

      // maintain local history (for better context)
      history.push({role:'user', content:text});
      history.push({role:'assistant', content:data.reply || ''});
    } catch (err){
      typing.remove();
      append('bot', 'Sorry, I had trouble reaching the assistant. Please try again.');
      console.error(err);
    }
  }
})();
