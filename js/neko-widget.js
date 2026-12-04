/**
 * 全局主题切换 + 棱镜星尘粒子背景 + 右下角可摸头小猫挂件
 */
(function () {
  const THEME_KEY = "prism_tavern_theme";
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  let audioCtx = null;
  window.playSoftChime = function (freqs = [660, 880, 1046], dur = 0.13) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + idx * 0.055);
        gain.gain.setValueAtTime(0.06, now + idx * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.055);
        osc.stop(now + idx * 0.055 + dur);
      });
    } catch (e) {}
  };

  window.initThemeToggle = function (btnId = "themeToggleBtn") {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const syncLabel = () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      btn.textContent = cur === "dark" ? "☀️ 日间晶体" : "🌙 暗夜棱镜";
    };
    syncLabel();
    btn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      syncLabel();
      window.playSoftChime([523, 784], 0.1);
    });
  };

  // 背景轻星尘粒子
  window.initPrismParticles = function (canvasId = "prismParticles") {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dots = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 34; i++) {
      dots.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1 + Math.random() * 2,
        vy: 0.2 + Math.random() * 0.55,
        vx: (Math.random() - 0.5) * 0.25,
        hue: [265, 190, 38, 330][i % 4],
        alpha: 0.25 + Math.random() * 0.45
      });
    }

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        d.y -= d.vy;
        d.x += d.vx + Math.sin(d.y * 0.014) * 0.2;
        if (d.y < -8) {
          d.y = canvas.height + 8;
          d.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${d.hue}, 90%, 72%, ${d.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    tick();
  };

  // 右下角可摸头小猫挂件
  window.mountNekoWidget = function (prefix = "") {
    if (document.getElementById("nekoDockRoot")) return;
    const dock = document.createElement("div");
    dock.className = "neko-dock";
    dock.id = "nekoDockRoot";

    const lines = [
      "喵呜～欢迎来我的小酒馆做客！点右上角可以切换日夜主题哦 ✨",
      "＞＜ 被摸头了！呼噜呼噜…记得去「秘密小屋」看壁炉呀！",
      "顺便推荐去「工具馆」玩一局盲盒抽卡，还自带存档导入导出～🎴",
      "正在用棱镜模式待机中～需要写新文章只要往 posts/ 丢个 .md 就行！"
    ];
    let idx = 0;
    let hideTimer = null;

    dock.innerHTML = `
      <div class="neko-bubble" id="nekoWidgetBubble"></div>
      <button class="neko-widget-btn" id="nekoWidgetBtn" title="摸摸猫猫头 (^ω^)">
        <svg id="nekoMiniSvg" width="44" height="44" viewBox="0 0 32 32" shape-rendering="crispEdges">
          <!-- 猫耳 -->
          <rect x="6" y="4" width="4" height="4" fill="#9c7aff"/>
          <rect x="22" y="4" width="4" height="4" fill="#9c7aff"/>
          <rect x="7" y="5" width="2" height="2" fill="#ffb8d9"/>
          <rect x="23" y="5" width="2" height="2" fill="#ffb8d9"/>
          <!-- 头部底色 -->
          <rect x="6" y="8" width="20" height="16" rx="2" fill="#8b66f0"/>
          <!-- 星星发饰 -->
          <rect x="22" y="7" width="3" height="3" fill="#70f3ff"/>
          <!-- 脸颊与表情 -->
          <rect x="8" y="10" width="16" height="12" fill="#fde9ef"/>
          <rect class="eye-normal" x="10" y="14" width="3" height="3" fill="#5e35b1"/>
          <rect class="eye-normal" x="19" y="14" width="3" height="3" fill="#5e35b1"/>
          <rect class="eye-xd" x="10" y="15" width="3" height="2" fill="#5e35b1" style="display:none"/>
          <rect class="eye-xd" x="19" y="15" width="3" height="2" fill="#5e35b1" style="display:none"/>
          <rect x="9" y="18" width="2" height="1" fill="#ff9bc2"/>
          <rect x="21" y="18" width="2" height="1" fill="#ff9bc2"/>
          <rect x="15" y="17" width="2" height="1" fill="#ff7eb3"/>
          <!-- 小围巾 -->
          <rect x="8" y="24" width="16" height="4" fill="#322c4a"/>
          <rect x="14" y="24" width="4" height="3" fill="#ffd166"/>
        </svg>
      </button>
    `;
    document.body.appendChild(dock);

    const btn = document.getElementById("nekoWidgetBtn");
    const bubble = document.getElementById("nekoWidgetBubble");
    const normalEyes = dock.querySelectorAll(".eye-normal");
    const xdEyes = dock.querySelectorAll(".eye-xd");

    btn.addEventListener("click", () => {
      btn.classList.remove("hop");
      void btn.offsetWidth;
      btn.classList.add("hop");

      normalEyes.forEach((e) => (e.style.display = "none"));
      xdEyes.forEach((e) => (e.style.display = "block"));
      setTimeout(() => {
        normalEyes.forEach((e) => (e.style.display = "block"));
        xdEyes.forEach((e) => (e.style.display = "none"));
      }, 900);

      bubble.innerHTML = `${lines[idx % lines.length]} <a href="${prefix}tavern.html" style="color:var(--accent-cyan);font-weight:700;margin-left:4px;">去小屋 →</a>`;
      bubble.classList.add("show");
      idx++;
      window.playSoftChime([740, 988, 1175], 0.14);

      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => bubble.classList.remove("show"), 5500);
    });
  };
})();
