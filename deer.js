// Le renne de l'intro : il s'enfuit quand on approche de son nez,
// puis finit par se laisser faire.
(() => {
  const DEER_SVG = `
  <svg viewBox="0 0 220 250" aria-hidden="true">
    <g class="body">
      <!-- petit corps -->
      <ellipse cx="110" cy="222" rx="50" ry="30" fill="#d9a27a"/>
      <ellipse cx="110" cy="228" rx="30" ry="18" fill="#fbe6d2"/>
      <ellipse cx="80" cy="246" rx="13" ry="7" fill="#9c6b4e"/>
      <ellipse cx="140" cy="246" rx="13" ry="7" fill="#9c6b4e"/>
      <!-- bois tout doux -->
      <g fill="none" stroke="#f0d3a8" stroke-width="13" stroke-linecap="round">
        <path d="M80 62 Q70 40 76 18"/><path d="M75 42 Q60 38 52 26"/>
        <path d="M140 62 Q150 40 144 18"/><path d="M145 42 Q160 38 168 26"/>
      </g>
      <!-- oreilles -->
      <ellipse cx="44" cy="96" rx="24" ry="13" fill="#d9a27a" transform="rotate(-28 44 96)"/>
      <ellipse cx="46" cy="96" rx="13" ry="6.5" fill="#ffc7d4" transform="rotate(-28 46 96)"/>
      <ellipse cx="176" cy="96" rx="24" ry="13" fill="#d9a27a" transform="rotate(28 176 96)"/>
      <ellipse cx="174" cy="96" rx="13" ry="6.5" fill="#ffc7d4" transform="rotate(28 174 96)"/>
      <!-- écharpe -->
      <path d="M62 180 Q110 204 158 180 L162 200 Q110 224 58 200 Z" fill="#bfe8d4"/>
      <path d="M128 196 Q134 214 130 232 L114 228 Q118 212 116 200 Z" fill="#a6dcc2"/>
      <!-- étiquette prénom -->
      <path d="M110 200 L110 210" stroke="#a6dcc2" stroke-width="3"/>
      <rect x="72" y="208" width="76" height="24" rx="12" fill="#fff" stroke="#ffc7d4" stroke-width="2.5"/>
      <text x="110" y="225" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="14" fill="#f0577f">Paillette</text>
      <!-- tête -->
      <ellipse cx="110" cy="122" rx="72" ry="66" fill="#d9a27a"/>
      <path d="M96 60 Q102 46 110 58 Q118 46 124 60" fill="#d9a27a"/>
      <ellipse cx="110" cy="156" rx="42" ry="28" fill="#fbe6d2"/>
      <!-- joues -->
      <ellipse cx="62" cy="146" rx="13" ry="8" fill="#ffadc0" opacity=".75"/>
      <ellipse cx="158" cy="146" rx="13" ry="8" fill="#ffadc0" opacity=".75"/>
      <!-- grands yeux brillants -->
      <g class="blink">
        <g class="pupils">
          <ellipse cx="80" cy="118" rx="12" ry="15" fill="#3b2a3a"/>
          <ellipse cx="140" cy="118" rx="12" ry="15" fill="#3b2a3a"/>
          <circle cx="84" cy="112" r="4.8" fill="#fff"/>
          <circle cx="144" cy="112" r="4.8" fill="#fff"/>
          <circle cx="77" cy="124" r="2.2" fill="#fff"/>
          <circle cx="137" cy="124" r="2.2" fill="#fff"/>
        </g>
      </g>
      <!-- sourire -->
      <path d="M100 170 Q105 176 110 170 Q115 176 120 170" fill="none" stroke="#3b2a3a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- gros nez rouge -->
      <g class="nose">
        <ellipse cx="110" cy="150" rx="19" ry="16" fill="#ff5a78"/>
        <ellipse cx="103" cy="144" rx="6.5" ry="4.5" fill="#fff" opacity=".7"/>
      </g>
    </g>
  </svg>`;
  window.DEER_SVG = DEER_SVG;

  const intro = document.getElementById("intro");
  if (!intro) return;
  const deer = document.getElementById("deer");
  deer.innerHTML = DEER_SVG + `<div class="bubble" id="bubble"></div>`;
  const bubble = document.getElementById("bubble");
  const nose = deer.querySelector(".nose");
  const pupils = deer.querySelector(".pupils");

  const TAUNTS = ["Hop, raté !", "Trop lent", "Hihi, essaie encore", "Presque…", "Même pas en rêve", "Tu fatigues ?", "Allez, encore un effort", "Pfff, ok, tu as gagné"];
  const MAX_DODGES = 7; // nombre de fuites avant qu'il se laisse attraper
  let dodges = 0, ready = false, busy = false;
  let pos = { x: 0, y: 0 };

  const size = () => deer.getBoundingClientRect();
  const say = (t, ms = 1300) => {
    bubble.textContent = t;
    bubble.classList.add("show");
    clearTimeout(say.t);
    if (ms) say.t = setTimeout(() => bubble.classList.remove("show"), ms);
  };
  const place = (x, y, rot = 0) => {
    pos = { x, y };
    deer.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`;
  };

  function center() {
    if (!document.body.contains(intro)) return;
    const r = size();
    const textBottom = document.querySelector(".intro-text").getBoundingClientRect().bottom;
    const free = innerHeight - textBottom - 60;
    place((innerWidth - r.width) / 2, textBottom + Math.max(10, (free - r.height) / 2));
  }

  function dodge(px, py) {
    if (busy || ready) return;
    busy = true;
    dodges++;
    const r = size();
    const minY = 90, maxY = innerHeight - r.height - 50;
    const maxX = innerWidth - r.width - 10;
    let x, y, tries = 0;
    do {
      x = 10 + Math.random() * Math.max(0, maxX - 10);
      y = minY + Math.random() * Math.max(0, maxY - minY);
      tries++;
    } while (tries < 30 && Math.hypot(x + r.width / 2 - px, y + r.height / 2 - py) < Math.min(innerWidth, innerHeight) * 0.38);
    deer.classList.remove("jump"); void deer.offsetWidth; deer.classList.add("jump");
    place(x, y, Math.random() * 20 - 10);
    if (dodges >= MAX_DODGES) {
      setTimeout(() => {
        ready = true;
        center();
        deer.classList.add("ready");
        say(TAUNTS[TAUNTS.length - 1], 0);
        document.getElementById("hint-text").textContent = "Vas-y, appuie sur son nez";
      }, 550);
    } else {
      say(TAUNTS[(dodges - 1) % (TAUNTS.length - 1)]);
    }
    setTimeout(() => (busy = false), 420);
  }

  // souris : il s'enfuit dès qu'on s'approche du nez
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !document.body.contains(intro)) return;
    const n = nose.getBoundingClientRect();
    const nx = n.left + n.width / 2, ny = n.top + n.height / 2;
    // les yeux suivent la souris
    const a = Math.atan2(e.clientY - ny, e.clientX - nx);
    pupils.style.transform = `translate(${Math.cos(a) * 4}px, ${Math.sin(a) * 4}px)`;
    if (!ready && Math.hypot(e.clientX - nx, e.clientY - ny) < n.width * 1.6) dodge(e.clientX, e.clientY);
  });

  // tactile ou clic : il s'enfuit tant qu'il n'est pas prêt
  deer.addEventListener("pointerdown", (e) => {
    if (!ready) { e.preventDefault(); dodge(e.clientX, e.clientY); }
  });

  function enter(x, y) {
    const rv = document.createElement("div");
    rv.className = "reveal";
    rv.style.left = x + "px"; rv.style.top = y + "px";
    document.body.appendChild(rv);
    requestAnimationFrame(() => rv.classList.add("go"));
    setTimeout(() => {
      intro.classList.add("gone");
      document.body.classList.remove("locked");
      window.dispatchEvent(new Event("intro-done"));
    }, 650);
    setTimeout(() => { intro.remove(); rv.remove(); }, 1500);
  }

  nose.addEventListener("click", (e) => {
    if (!ready) return;
    say("Joyeux Noël !", 0);
    enter(e.clientX, e.clientY);
  });

  document.body.classList.add("locked");
  deer.style.transition = "none";
  center();
  void deer.offsetWidth;
  deer.style.transition = "";
  setTimeout(() => say("Coucou !", 1600), 700);
  addEventListener("resize", () => { if (!dodges || ready) center(); });
})();
