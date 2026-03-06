/* ================================================
   YHILE CHATBOT — Knowledge base & UI logic
   ================================================ */
(function () {
  'use strict';

  /* ---------- Knowledge Base ---------- */
  const KB = [
    {
      patterns: ['hello', 'hi', 'hey', 'sup', 'yo', 'howdy', 'greetings'],
      response: "Hey there! 👋 I'm yhile.com Bot — your guide to everything at yhile.com. Ask me about our projects, team, downloads, or community!"
    },
    {
      patterns: ['what is yhile', 'about yhile', 'who are you', 'what do you do', 'tell me about yhile', 'what is yhile.com', 'about yhile.com'],
      response: "yhile.com is a creative software and engineering studio founded by <strong>Abhigyan</strong> in August 2024. We build software tools, coding experiments, and robotics projects — all focused on learning, building, and exploring tech. 🚀"
    },
    {
      patterns: ['founder', 'who made', 'who created', 'abhigyan', 'creator', 'owner'],
      response: "yhile.com was founded and built by <strong>Abhigyan</strong> in August 2024. A developer and maker passionate about creative coding, automation, and hardware experiments. 🛠️"
    },
    {
      patterns: ['projects', 'what have you built', 'what projects', 'show projects'],
      response: "We currently have three projects:<br><br>🎮 <strong>Yhile.AFK</strong> — a free game tool that prevents AFK timeout<br>🎵 <strong>DiskChanger</strong> — convert audio to Minecraft Music Disks (Bedrock)<br>🤖 <strong>Robotics</strong> — coming soon!<br><br>Check out the <a href='projects.html'>Projects page</a> for more."
    },
    {
      patterns: ['afk', 'yhile afk', 'yhile.afk', 'anti afk', 'auto key'],
      response: "Yhile.AFK is a free tool that simulates WS, AD, and Jump key presses automatically — keeping you from getting kicked for being AFK in games. Head to the <a href='store.html'>Store</a> to grab it for free! No signup needed. 🎮"
    },
    {
      patterns: ['diskchanger', 'disk changer', 'minecraft', 'music disk', 'audio', 'bedrock'],
      response: "DiskChanger lets you turn any audio file into a Minecraft Music Disk for Bedrock Edition — completely free, no account needed, and unaffiliated with Mojang. Try it here: <a href='https://yhile.github.io/Diskchanger/' target='_blank'>DiskChanger ↗</a> 🎵"
    },
    {
      patterns: ['robotics', 'robot', 'arduino', 'hardware', 'automation', 'when robotics'],
      response: "Robotics is our most exciting upcoming project — covering Arduino builds, sensors, automation systems, and more. We're deep in development. Stay tuned on <a href='https://www.youtube.com/@Yhile_0' target='_blank'>YouTube</a> for updates! 🤖"
    },
    {
      patterns: ['store', 'shop', 'buy', 'download', 'free', 'price', 'cost', 'how much'],
      response: "Everything in our store is <strong>FREE</strong> — no subscriptions, no signups. Right now we have <strong>Yhile.AFK</strong> available. More apps are on the way. Visit the <a href='store.html'>Store</a>! 🛒"
    },
    {
      patterns: ['youtube', 'video', 'channel', 'watch', 'tutorial'],
      response: "We post project updates, experiments, and tutorials on YouTube! 📺<br><br><a href='https://www.youtube.com/@Yhile_0' target='_blank'>👉 Visit the YouTube Channel</a>"
    },
    {
      patterns: ['contact', 'reach', 'email', 'support', 'help', 'question'],
      response: "The best way to reach us is through <a href='https://www.youtube.com/@Yhile_0' target='_blank'>YouTube</a> or check the <a href='about.html'>About page</a> for more info! 💬"
    },
    {
      patterns: ['blog', 'thoughts', 'posts', 'articles', 'daily', 'write', 'journal'],
      response: "Abhigyan writes thoughts, updates, and behind-the-scenes posts on the <a href='blog.html'>yhile.com Blog</a>. Check it out to follow along with what's happening at yhile.com! ✍️"
    },
    {
      patterns: ['privacy', 'data', 'cookies', 'analytics', 'tracking'],
      response: "We use Google Analytics to understand site traffic — it's anonymous and doesn't personally identify you. We never sell your data. Read the full <a href='privacy.html'>Privacy Statement</a> for details. 🔒"
    },
    {
      patterns: ['when', 'release', 'launch', 'soon', 'coming soon', 'update'],
      response: "Robotics is our next big launch — it's actively in development! Follow us on <a href='https://www.youtube.com/@Yhile_0' target='_blank'>YouTube</a> to be the first to know when it drops. 🚀"
    },
    {
      patterns: ['safe', 'virus', 'malware', 'trust', 'legit', 'secure'],
      response: "All yhile.com software is published directly from yhile.com and is safe to use. Never download from third-party sources claiming to be us. ✅"
    },
    {
      patterns: ['founded', 'history', 'start', 'began', 'origin', '2024'],
      response: "yhile.com was founded in <strong>August 2024</strong> by Abhigyan with a mission to build light, useful software and creative coding experiments for everyone. 📅"
    },
    {
      patterns: ['thanks', 'thank you', 'ty', 'thx', 'cheers', 'appreciate'],
      response: "You're welcome! 😊 Let me know if you have any other questions about yhile.com."
    },
    {
      patterns: ['bye', 'goodbye', 'later', 'see ya', 'cya'],
      response: "See you around! 👋 Check out our <a href='https://www.youtube.com/@Yhile_0' target='_blank'>YouTube</a> for updates!"
    },
    {
      patterns: ['cool', 'awesome', 'nice', 'great', 'love it', 'amazing'],
      response: "Thanks, glad you think so! 🔥 We put a lot of work into everything — check out our <a href='projects.html'>projects</a> to see more."
    }
  ];

  const FALLBACK = [
    "Hmm, I'm not sure about that one! Try asking about our <a href='projects.html'>projects</a>, <a href='store.html'>downloads</a>, or check the <a href='blog.html'>blog</a>. 🤔",
    "I don't have an answer for that yet! Check out the <a href='about.html'>About page</a> or our <a href='https://www.youtube.com/@Yhile_0' target='_blank'>YouTube</a>. 💬",
    "That's outside my knowledge base — try one of the quick reply buttons, or visit the <a href='about.html'>About</a> page! 😊"
  ];

  const QUICK_REPLIES = ['What is yhile.com?', 'Projects', 'Blog', 'Free Downloads', 'YouTube'];

  /* ---------- Match engine ---------- */
  function getResponse(input) {
    const text = input.toLowerCase().trim();
    for (const item of KB) {
      if (item.patterns.some(p => text.includes(p))) {
        return item.response;
      }
    }
    return FALLBACK[Math.floor(Math.random() * FALLBACK.length)];
  }

  /* ---------- Build HTML ---------- */
  const html = `
    <button class="chat-fab" id="chatFab" aria-label="Open chat">
      <span class="notif-dot" id="notifDot"></span>
      <svg class="icon-chat" viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
      <svg class="icon-close" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
    </button>

    <div class="chat-window chat-widget" id="chatWindow" role="dialog" aria-label="yhile.com Chatbot">
      <div class="chat-header">
        <div class="chat-header-avatar">🤖</div>
        <div class="chat-header-info">
          <div class="chat-header-name">yhile.com Bot</div>
          <div class="chat-header-status">Online</div>
        </div>
        <button class="chat-header-close" id="chatClose" aria-label="Close chat">×</button>
      </div>

      <div class="chat-messages" id="chatMessages"></div>

      <div class="chat-quick-replies" id="quickReplies"></div>

      <div class="chat-input-row">
        <input class="chat-input" id="chatInput" type="text" placeholder="Ask me anything…" autocomplete="off" maxlength="200" />
        <button class="chat-send" id="chatSend" aria-label="Send message">
          <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
        </button>
      </div>
    </div>
  `;

  /* ---------- Inject ---------- */
  const wrapper = document.createElement('div');
  wrapper.className = 'chat-widget';
  wrapper.innerHTML = html;
  document.body.appendChild(wrapper);

  /* ---------- References ---------- */
  const fab       = document.getElementById('chatFab');
  const win       = document.getElementById('chatWindow');
  const closeBtn  = document.getElementById('chatClose');
  const messages  = document.getElementById('chatMessages');
  const input     = document.getElementById('chatInput');
  const sendBtn   = document.getElementById('chatSend');
  const qrWrap    = document.getElementById('quickReplies');
  const notifDot  = document.getElementById('notifDot');

  let isOpen = false;
  let typingEl = null;

  /* ---------- Toggle ---------- */
  function openChat() {
    isOpen = true;
    win.classList.add('open');
    fab.classList.add('open');
    if (notifDot) notifDot.style.display = 'none';
    setTimeout(() => input.focus(), 300);
    if (messages.childElementCount === 0) {
      addBotMsg("Hi! 👋 I'm <strong>yhile.com Bot</strong>. Ask me anything about yhile.com — projects, blog, downloads, and more!");
      renderQuickReplies();
    }
  }

  function closeChat() {
    isOpen = false;
    win.classList.remove('open');
    fab.classList.remove('open');
  }

  fab.addEventListener('click', () => isOpen ? closeChat() : openChat());
  closeBtn.addEventListener('click', closeChat);

  /* ---------- Messages ---------- */
  function scrollBottom() {
    messages.scrollTop = messages.scrollHeight;
  }

  function addUserMsg(text) {
    const msg = document.createElement('div');
    msg.className = 'chat-msg user';
    msg.innerHTML = `<div class="chat-bubble">${escHtml(text)}</div>`;
    messages.appendChild(msg);
    scrollBottom();
  }

  function addBotMsg(html) {
    const msg = document.createElement('div');
    msg.className = 'chat-msg bot';
    msg.innerHTML = `
      <div class="chat-msg-avatar">Y</div>
      <div class="chat-bubble">${html}</div>
    `;
    messages.appendChild(msg);
    scrollBottom();
  }

  function showTyping() {
    typingEl = document.createElement('div');
    typingEl.className = 'chat-msg bot typing-indicator';
    typingEl.innerHTML = `
      <div class="chat-msg-avatar">Y</div>
      <div class="typing-dots"><span></span><span></span><span></span></div>
    `;
    messages.appendChild(typingEl);
    scrollBottom();
  }

  function hideTyping() {
    if (typingEl) { typingEl.remove(); typingEl = null; }
  }

  function escHtml(str) {
    return str
      .replace(/&/g,'&amp;')
      .replace(/</g,'&lt;')
      .replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;');
  }

  /* ---------- Quick replies ---------- */
  function renderQuickReplies() {
    qrWrap.innerHTML = '';
    QUICK_REPLIES.forEach(label => {
      const btn = document.createElement('button');
      btn.className = 'qr-btn';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        qrWrap.innerHTML = '';
        handleSend(label);
      });
      qrWrap.appendChild(btn);
    });
  }

  /* ---------- Send ---------- */
  function handleSend(text) {
    const msg = (text || input.value).trim();
    if (!msg) return;
    input.value = '';
    addUserMsg(msg);
    showTyping();
    const delay = 600 + Math.random() * 500;
    setTimeout(() => {
      hideTyping();
      addBotMsg(getResponse(msg));
    }, delay);
  }

  sendBtn.addEventListener('click', () => handleSend());
  input.addEventListener('keydown', e => { if (e.key === 'Enter') handleSend(); });

  /* ---------- Auto-open hint after delay ---------- */
  setTimeout(() => {
    if (!isOpen && notifDot) notifDot.style.display = 'block';
  }, 3000);

})();
