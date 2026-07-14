(function () {
  const FAQ = [
    {
      keywords: ['hello', 'hi', 'hey', 'sasa', 'niaje'],
      answer: "Hey! 👋 I'm the MERC.hub assistant. Ask me about our services, pricing, timelines, or how to start a project."
    },
    {
      keywords: ['service', 'offer', 'do you do', 'what do you'],
      answer: "We work across two tracks:\n\n**Tech**  web apps, e-commerce, M-Pesa & SMS integration, AI chatbots, edge-AI/hardware prototypes.\n\n**Media**  brand identity, logo design, video production, social & paid marketing.\n\nWant rates for a specific one? Ask me, or check the [Services page](services.html)."
    },
    {
      keywords: ['price', 'cost', 'rate', 'charge', 'how much', 'quote', 'ksh', 'kes'],
      answer: "Rough starting ranges (KES):\n\n• Portfolio site  9,590–15,590\n• Business site  25,000–70,000\n• E-commerce  60,000–200,000+\n• Custom web app  100,000–500,000+\n• Logo & branding  from 15,000\n• Video production  from 8,000/video\n• AI chatbot  from 25,000\n\nFull breakdown is on the [Services page](services.html)  final quotes depend on scope."
    },
    {
      keywords: ['web', 'website', 'app', 'ecommerce', 'e-commerce', 'marketplace'],
      answer: "We build full-stack web apps and marketplaces  Node.js/Express, PostgreSQL, React  with M-Pesa checkout and SMS notifications built in from day one. Ranges from a simple 5-page site to a full multivendor marketplace."
    },
    {
      keywords: ['mpesa', 'm-pesa', 'payment', 'stk', 'till', 'paybill'],
      answer: "Yes  M-Pesa STK push, Till, and Paybill integrations are something we ship in production regularly, not just in demos."
    },
    {
      keywords: ['chatbot', 'bot', 'ai chat', 'whatsapp bot'],
      answer: "We build AI chatbots trained on your business logic, connected to WhatsApp, Telegram, or your website  from KES 25,000. (Fun fact: this very chat widget is one we built!)"
    },
    {
      keywords: ['video', 'media', 'brand', 'logo', 'design', 'content'],
      answer: "On the media side we do logo & brand identity systems, short-form video (Reels/TikTok), corporate promos, and full post-production  from KES 3,000 for a single asset up to full brand books for larger companies."
    },
    {
      keywords: ['marketing', 'ads', 'social media', 'seo', 'ppc'],
      answer: "We run social media management, paid ads (Google/Meta), and SEO  starting from KES 20,000/month, or KES 30,000/month for full social management."
    },
    {
      keywords: ['time', 'long', 'timeline', 'how fast', 'duration'],
      answer: "Timelines depend on scope  a simple site can ship in 1–2 weeks, while a custom app or full brand system usually runs 4–8 weeks. We'll give you a firm timeline after a short scoping call."
    },
    {
      keywords: ['team', 'who', 'founder', 'people'],
      answer: "We're a three-person studio — engineering, media/brand, and operations  based in Nairobi. Direct access to whoever's building your product, no account managers in between."
    },
    {
      keywords: ['where', 'located', 'location', 'nairobi', 'kenya', 'based'],
      answer: "We're based in Nairobi, Kenya, and build with a Kenya-first lens  M-Pesa, Africa's Talking SMS, and Swahili localization are default, not an afterthought."
    },
    {
      keywords: ['contact', 'email', 'reach', 'talk', 'get in touch', 'start a project', 'hire'],
      answer: "Best way in: hello@merc.hub, or fill out the [Contact page](contact.html)  we usually reply within 24 hours, Mon–Sat."
    },
    {
      keywords: ['work', 'portfolio', 'project', 'example', 'case study'],
      answer: "Check out the [Work page](work.html)  includes 3FTERS (a thrift marketplace with M-Pesa checkout), RESQU (an offline fire-detection prototype), and several brand/portfolio projects."
    },
    {
      keywords: ['thank', 'thanks', 'asante'],
      answer: "You're welcome! Anything else you'd like to know about MERC.hub?"
    },
  ];

  const FALLBACK = "I don't have a specific answer for that yet — but I can tell you about our **services**, **pricing**, **timelines**, or how to **start a project**. What would you like to know?";

  const QUICK_QUESTIONS = [
    'What services do you offer?',
    'How much does a website cost?',
    'How long does a project take?',
    'How do I start a project?'
  ];

  function getAnswer(userText) {
    const t = userText.toLowerCase();
    for (const entry of FAQ) {
      if (entry.keywords.some(k => t.includes(k))) return entry.answer;
    }
    return FALLBACK;
  }

  /* ---------- 2. RENDER MARKDOWN-LITE ---------- */
  // Minimal support for **bold**, bullet lines, and [text](link.html)
  function renderRich(text) {
    let html = text
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
    const lines = html.split('\n');
    let out = '', inList = false;
    for (const line of lines) {
      if (line.trim().startsWith('•') || line.trim().startsWith('-')) {
        if (!inList) { out += '<ul>'; inList = true; }
        out += `<li>${line.replace(/^[•-]\s*/, '')}</li>`;
      } else {
        if (inList) { out += '</ul>'; inList = false; }
        if (line.trim()) out += `<p>${line}</p>`;
      }
    }
    if (inList) out += '</ul>';
    return out || `<p>${html}</p>`;
  }

  /* ---------- 3. BUILD WIDGET DOM ---------- */
  const root = document.createElement('div');
  root.innerHTML = `
    <a id="mhub-wa-btn" href="https://wa.me/254721153625?text=Hello%2C%20I%27m%20interested%20in%20your%20services" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 6.32A8.86 8.86 0 0 0 12.02 3.6c-4.9 0-8.9 4-8.9 8.9 0 1.57.4 3.1 1.18 4.44L3 21l4.15-1.28a8.92 8.92 0 0 0 4.87 1.42h.01c4.9 0 8.9-4 8.9-8.9a8.85 8.85 0 0 0-3.33-6.92zm-5.58 13.7h-.01a7.4 7.4 0 0 1-3.77-1.03l-.27-.16-2.8.87.85-2.73-.18-.28a7.4 7.4 0 0 1-1.13-3.95 7.42 7.42 0 0 1 7.43-7.42 7.37 7.37 0 0 1 5.24 2.18 7.36 7.36 0 0 1 2.18 5.25c0 4.09-3.35 7.44-7.44 7.44l-.03-.01zm4.07-5.57c-.22-.11-1.32-.65-1.53-.73-.2-.07-.35-.11-.5.11-.15.22-.58.73-.71.88-.13.15-.26.16-.48.05-.22-.11-.95-.35-1.8-1.11-.67-.6-1.11-1.33-1.24-1.55-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.39-.07-.11-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38h-.43c-.15 0-.39.05-.6.28-.2.22-.79.77-.79 1.87 0 1.1.81 2.16.92 2.31.11.15 1.6 2.44 3.87 3.42.54.23.96.37 1.29.48.54.17 1.03.15 1.42.09.43-.06 1.32-.54 1.51-1.06.19-.52.19-.97.13-1.06-.05-.1-.2-.15-.42-.26z"/></svg>
    </a>
    <button id="mhub-chat-btn" aria-label="Open chat">
      <svg class="mhub-icon-chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
      </svg>
      <svg class="mhub-icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
      </svg>
      <span class="mhub-chat-dot"></span>
    </button>

    <div id="mhub-chat-window">
      <div class="mhub-chat-header">
        <div class="mhub-chat-header-left">
          <div class="mhub-chat-avatar">M</div>
          <div>
            <h3>MERC Assistant</h3>
            <div class="mhub-online"><span></span>Online</div>
          </div>
        </div>
        <button id="mhub-chat-close" aria-label="Close chat">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <div id="mhub-chat-messages"></div>
      <div id="mhub-quick-wrap"></div>
      <form id="mhub-chat-form">
        <textarea id="mhub-chat-input" rows="1" placeholder="Ask about services, pricing..."></textarea>
        <button type="submit" aria-label="Send">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
          </svg>
        </button>
      </form>
    </div>
  `;
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(root));
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    document.body.appendChild(root);
  }

  /* ---------- 4. WIRE UP BEHAVIOR ---------- */
  function init() {
    const btn = document.getElementById('mhub-chat-btn');
    const win = document.getElementById('mhub-chat-window');
    const closeBtn = document.getElementById('mhub-chat-close');
    const messages = document.getElementById('mhub-chat-messages');
    const quickWrap = document.getElementById('mhub-quick-wrap');
    const form = document.getElementById('mhub-chat-form');
    const input = document.getElementById('mhub-chat-input');
    if (!btn || !win) return;

    function addMessage(role, text) {
      const bubble = document.createElement('div');
      bubble.className = `mhub-msg mhub-msg-${role}`;
      bubble.innerHTML = role === 'assistant' ? renderRich(text) : `<p>${text.replace(/</g,'&lt;')}</p>`;
      messages.appendChild(bubble);
      messages.scrollTop = messages.scrollHeight;
    }

    function showTyping() {
      const t = document.createElement('div');
      t.className = 'mhub-msg mhub-msg-assistant mhub-typing';
      t.id = 'mhub-typing';
      t.innerHTML = '<span></span><span></span><span></span>';
      messages.appendChild(t);
      messages.scrollTop = messages.scrollHeight;
    }
    function hideTyping() {
      const t = document.getElementById('mhub-typing');
      if (t) t.remove();
    }

    function renderQuickQuestions() {
      quickWrap.innerHTML = '<p class="mhub-quick-label">Quick questions:</p>' +
        QUICK_QUESTIONS.map(q => `<button type="button" class="mhub-quick-btn">${q}</button>`).join('');
      quickWrap.querySelectorAll('.mhub-quick-btn').forEach(b => {
        b.addEventListener('click', () => sendMessage(b.textContent));
      });
    }

    function sendMessage(text) {
      text = text.trim();
      if (!text) return;
      addMessage('user', text);
      input.value = '';
      quickWrap.style.display = 'none';
      showTyping();
      setTimeout(() => {
        hideTyping();
        addMessage('assistant', getAnswer(text));
      }, 500 + Math.random() * 400);
    }

    // greet once
    addMessage('assistant', "Hi! I'm the MERC.hub assistant. Ask me about services, pricing, timelines, or how to start a project.");
    renderQuickQuestions();

    btn.addEventListener('click', () => {
      const opening = !win.classList.contains('open');
      win.classList.toggle('open');
      btn.classList.toggle('open');
      if (opening) input.focus();
    });
    closeBtn.addEventListener('click', () => {
      win.classList.remove('open');
      btn.classList.remove('open');
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      sendMessage(input.value);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(input.value);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    setTimeout(init, 0);
  }
})();