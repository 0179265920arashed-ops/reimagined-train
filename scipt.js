/* FF Support Premium Loader */
(function(){
    // 1. Add Styles
    const s = document.createElement("style");
    s.textContent = "#ff-support-premium{width:100%;padding:0 10px;margin:8px 0!important;box-sizing:border-box}.premium-support-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.premium-card{position:relative;display:flex;align-items:center;gap:6px;padding:10px 8px;border-radius:14px;text-decoration:none!important;cursor:pointer;border:1px solid rgba(255,255,255,0.1);transition:0.3s ease}.whatsapp-card{background:linear-gradient(135deg,#1e3a2a,#25d366)}.telegram-card{background:linear-gradient(135deg,#4a1c1c,#d32f2f)}.chat-card{background:linear-gradient(135deg,#2b2b2b,#444)}.icon-wrap{width:32px;height:32px;min-width:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.2)}.icon-wrap img{width:16px;height:16px}.premium-tag{font-size:7px;font-weight:800;color:#e0e0e0;letter-spacing:0.5px}.premium-name{color:#fff;font-size:10px;font-weight:700;font-family:sans-serif}.live-dot{position:absolute;top:6px;right:6px;width:6px;height:6px;background:#00ff66;border-radius:50%;box-shadow:0 0 5px #00ff66}";
    document.head.appendChild(s);

    // 2. Add HTML
    const d = document.createElement("div");
    d.id = "ff-support-premium";
    d.innerHTML = `<div class="premium-support-grid">
        <a href="https://wa.me/8801340911285" target="_blank" class="premium-card whatsapp-card"><div class="icon-wrap"><img src="https://cdn-icons-png.flaticon.com/512/733/733585.png"></div><div class="premium-info"><span class="premium-tag">24/7 SUPPORT</span><br><span class="premium-name">WhatsApp</span></div></a>
        <a href="https://t.me/Owner_Rashed_Khan" target="_blank" class="premium-card telegram-card"><div class="icon-wrap"><img src="https://cdn-icons-png.flaticon.com/512/2111/2111646.png"></div><div class="premium-info"><span class="premium-tag">DIRECT HELP</span><br><span class="premium-name">Telegram</span></div></a>
        <div class="premium-card chat-card" onclick="if(window.botpress&&window.botpress.open){window.botpress.open()}else{alert('নিচে বাম পাশে থাকা Live Chat বাটনে ক্লিক করুন 😊')}"><div class="icon-wrap"><img src="https://cdn-icons-png.flaticon.com/512/4712/4712027.png"></div><div class="premium-info"><span class="premium-tag">LIVE ASSIST</span><br><span class="premium-name">AI Chat</span></div><div class="live-dot"></div></div>
    </div>`;

    // 3. Logic to inject
    window.addEventListener('load', () => {
        const path = window.location.pathname;
        if(path === '/' || path === '/index.php' || path === '/index.html' || path === '') {
            const t = document.querySelector('.banner-slider')||document.querySelector('.carousel')||document.querySelector('header');
            if(t) { t.parentNode.insertBefore(d, t.nextSibling); }
        }
    });
})();
