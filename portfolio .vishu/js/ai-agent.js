// ── GLOBAL OPEN FREE AI AGENT ───────────────────────────────────────
// Injects a floating intelligent chat widget on all pages of the portfolio.

(function initAIAgent() {
  if (document.getElementById('ai-agent-widget')) return;

  // Render CSS
  const style = document.createElement('style');
  style.innerHTML = `
    .ai-agent-btn {
      position: fixed; bottom: 30px; right: 30px; z-index: 9999;
      width: 60px; height: 60px; border-radius: 50%;
      background: linear-gradient(135deg, #7c3aed, #06b6d4, #10b981);
      background-size: 200% 200%;
      box-shadow: 0 10px 30px rgba(124,58,237,0.4), inset 0 2px 10px rgba(255,255,255,0.4);
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      animation: aibtnGradient 4s ease infinite;
    }
    .ai-agent-btn:hover { transform: scale(1.1) translateY(-4px); box-shadow: 0 15px 40px rgba(6,182,212,0.6); }
    @keyframes aibtnGradient { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
    .ai-agent-btn i { font-size: 1.6rem; color: #fff; text-shadow: 0 2px 4px rgba(0,0,0,0.3); }

    .ai-widget {
      position: fixed; bottom: 110px; right: 30px; z-index: 9998;
      width: 380px; height: 550px;
      background: rgba(10, 15, 30, 0.85);
      backdrop-filter: blur(28px); -webkit-backdrop-filter: blur(28px);
      border: 1px solid rgba(255,255,255,0.08); border-radius: 24px;
      box-shadow: 0 24px 80px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.1);
      display: flex; flex-direction: column; overflow: hidden;
      transform-origin: bottom right; transform: scale(0.9) translateY(20px);
      opacity: 0; pointer-events: none; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .ai-widget.open { transform: scale(1) translateY(0); opacity: 1; pointer-events: auto; }

    .ai-header {
      padding: 16px 20px; background: rgba(255,255,255,0.03);
      border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: space-between;
    }
    .ai-status { display: flex; align-items: center; gap: 10px; }
    .ai-avatar {
      width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #7c3aed, #06b6d4);
      display: flex; align-items: center; justify-content: center; font-size: 1rem; color: #fff;
    }
    .ai-info h4 { font-family: 'Space Grotesk', sans-serif; font-size: 0.95rem; font-weight: 700; color: #fff; margin: 0; letter-spacing: -0.02em; }
    .ai-info p { font-size: 0.72rem; color: #10b981; margin: 2px 0 0; display: flex; align-items: center; gap: 4px; }
    .ai-info p::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #10b981; animation: pulse 2s infinite; }
    .ai-close { cursor: pointer; color: rgba(255,255,255,0.5); font-size: 1.1rem; transition: 0.2s; }
    .ai-close:hover { color: #fff; }

    .ai-body { flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; scroll-behavior: smooth; }
    .ai-body::-webkit-scrollbar { width: 4px; }
    .ai-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
    .msg { max-width: 85%; padding: 12px 16px; border-radius: 16px; font-size: 0.88rem; line-height: 1.5; font-family: 'Inter', sans-serif; animation: popIn 0.3s ease-out forwards; }
    .msg.bot { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); color: rgba(255,255,255,0.9); border-bottom-left-radius: 4px; align-self: flex-start; }
    .msg.user { background: linear-gradient(135deg, #7c3aed, #06b6d4); color: #fff; border-bottom-right-radius: 4px; align-self: flex-end; }
    @keyframes popIn { 0%{opacity:0;transform:translateY(10px)} 100%{opacity:1;transform:translateY(0)} }
    @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }

    .ai-input { padding: 16px; background: rgba(0,0,0,0.2); border-top: 1px solid rgba(255,255,255,0.05); display: flex; gap: 8px; }
    .ai-input input {
      flex: 1; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
      border-radius: 50px; padding: 0 18px; color: #fff; font-size: 0.88rem; outline: none; transition: 0.25s;
    }
    .ai-input input:focus { border-color: #7c3aed; background: rgba(255,255,255,0.06); }
    .ai-input button {
      width: 44px; height: 44px; border-radius: 50%; background: #7c3aed; color: #fff; border: none; cursor: pointer; transition: 0.25s; display: flex; align-items: center; justify-content: center;
    }
    .ai-input button:hover { background: #06b6d4; transform: rotate(15deg) scale(1.05); }
    
    .typing-ind { display: flex; gap: 4px; padding: 12px 16px; background: rgba(255,255,255,0.04); border-radius: 16px; align-self: flex-start; margin-bottom: 10px; display: none; }
    .typing-ind span { width: 6px; height: 6px; background: rgba(255,255,255,0.5); border-radius: 50%; animation: bounce 1.4s infinite ease-in-out both; }
    .typing-ind span:nth-child(1) { animation-delay: -0.32s; } .typing-ind span:nth-child(2) { animation-delay: -0.16s; }
    @keyframes bounce { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1.2);background:#06b6d4} }
    
    @media (max-width: 500px) {
      .ai-widget { width: 90vw; right: 5vw; bottom: 100px; height: 65vh; }
      .ai-agent-btn { width: 55px; height: 55px; bottom: 20px; right: 20px; }
    }
  `;
  document.head.appendChild(style);

  // Render HTML structure
  const widgetHtml = `
    <div class="ai-widget" id="ai-agent-widget">
      <div class="ai-header">
        <div class="ai-status">
          <div class="ai-avatar"><i class="fas fa-brain"></i></div>
          <div class="ai-info">
            <h4>Free AI Agent</h4>
            <p>Online &amp; Connected</p>
          </div>
        </div>
        <div class="ai-close" id="ai-close-btn"><i class="fas fa-xmark"></i></div>
      </div>
      <div class="ai-body" id="ai-body">
        <div class="msg bot">Hello! I'm Vishu's open AI Assistant, powered by the new backend API. How can I help you explore this portfolio?</div>
      </div>
      <div class="typing-ind" id="ai-typing"><span></span><span></span><span></span></div>
      <div class="ai-input">
        <input type="text" id="ai-input-field" placeholder="Ask me anything about Vishu..." autocomplete="off">
        <button id="ai-send-btn"><i class="fas fa-paper-plane"></i></button>
      </div>
    </div>
    <div class="ai-agent-btn" id="ai-toggle-btn" title="Open AI Assistant">
      <i class="fas fa-sparkles"></i>
    </div>
  `;
  const container = document.createElement('div');
  container.innerHTML = widgetHtml;
  document.body.appendChild(container);

  // Logic
  const widget = document.getElementById('ai-agent-widget');
  const toggleBtn = document.getElementById('ai-toggle-btn');
  const closeBtn = document.getElementById('ai-close-btn');
  const inputField = document.getElementById('ai-input-field');
  const sendBtn = document.getElementById('ai-send-btn');
  const chatBody = document.getElementById('ai-body');
  const typingInd = document.getElementById('ai-typing');

  const toggleChat = () => widget.classList.toggle('open');
  toggleBtn.addEventListener('click', toggleChat);
  closeBtn.addEventListener('click', () => widget.classList.remove('open'));

  const addMsg = (text, sender) => {
    const div = document.createElement('div');
    div.className = `msg ${sender}`;
    div.innerText = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  const handleSend = async () => {
    const text = inputField.value.trim();
    if (!text) return;
    addMsg(text, 'user');
    inputField.value = '';
    
    chatBody.appendChild(typingInd);
    typingInd.style.display = 'flex';
    chatBody.scrollTop = chatBody.scrollHeight;

    try {
      // First try to hit the local backend we just built.
      const res = await fetch('http://localhost:5000/api/ai/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text })
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      typingInd.style.display = 'none';
      if (data.success) {
        addMsg(data.response, 'bot');
      } else {
        throw new Error();
      }
    } catch (e) {
      // Fallback sophisticated robust response if backend is offline
      setTimeout(() => {
        typingInd.style.display = 'none';
        let fallback = "I'm currently unable to reach the live API, but as a local fallback: Vishu engineered this frontend and backend completely from scratch! Check out the eCommerce layout and real-time Crypto websocket streams.";
        const low = text.toLowerCase();
        if(low.includes('hire') || low.includes('job')) fallback = "Vishu is actively looking for high-end full-time roles or ambitious freelance projects. He excels at React, Node, WebSockets, and AI Model integration. Highly recommended!";
        else if(low.includes('tech') || low.includes('skill')) fallback = "His stack is massive! React, Next.js, Node.js, Express, Python, PyTorch, MongoDB, PostgreSQL, and AWS Architecture to name a few.";
        addMsg(fallback, 'bot');
      }, 1000);
    }
  };

  sendBtn.addEventListener('click', handleSend);
  inputField.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });

  // Add FontAwesome if missing
  if(!document.querySelector('link[href*="font-awesome"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
      document.head.appendChild(link);
  }
})();
