(() => {
  const MODE = document.body.dataset.mode; // "famille" ou "jade"
  const CFG = window.NOEL_CONFIG || {};
  const rpc = async (fn, body = {}) => {
    const r = await fetch(`${CFG.supabaseUrl}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { "content-type": "application/json", apikey: CFG.supabaseKey },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (!r.ok) throw new Error(fn);
    return r.json();
  };
  const grid = document.getElementById("grid");
  const errorBox = document.getElementById("error");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rayonOf = (id) => window.RAYONS.find((r) => r.id === id) || window.RAYONS[0];

  /* neige */
  const snow = document.querySelector(".snow");
  for (let i = 0; i < 26; i++) {
    const f = document.createElement("span");
    const s = 4 + Math.random() * 6;
    f.className = "flake";
    f.style.width = f.style.height = s + "px";
    f.style.left = Math.random() * 100 + "vw";
    f.style.animationDuration = 12 + Math.random() * 14 + "s";
    f.style.animationDelay = -Math.random() * 26 + "s";
    f.style.setProperty("--drift", Math.random() * 60 - 30 + "px");
    snow.appendChild(f);
  }

  /* petit renne dans la barre et en bas */
  document.querySelectorAll("[data-deer]").forEach((el) => (el.innerHTML = window.DEER_SVG));

  /* ---------- cartes ---------- */
  const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>`;
  const visual = (it, big) => {
    if (it.image) return `<img src="${esc(it.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" data-icon="${it.icon}">`;
    if (it.id === "bon-pantalon") return `<div class="voucher"><b>Bon cadeau</b><span>${esc(it.price.replace("~", ""))}</span></div>`;
    return `<svg class="fallback" viewBox="0 0 64 64">${window.ICONS[it.icon] || ""}</svg>`;
  };

  const PIN_COLORS = ["--rose", "--lavande", "--menthe", "--peche", "--ciel", "--beurre", "--lilas", "--corail"];
  const RATIOS = ["4/5", "1/1", "3/4", "4/5", "5/6", "2/3", "1/1", "3/4", "4/5", "5/6"];
  grid.innerHTML = window.ITEMS.map((it, i) => `
      <article class="card pin" data-id="${it.id}" style="--d:${(i % 6) * 0.06}s; --bg: var(${PIN_COLORS[i % PIN_COLORS.length]}); --ar: ${RATIOS[i % RATIOS.length]}">
        <div class="photo">
          ${it.url ? `<a class="cover-link" href="${esc(it.url)}" target="_blank" rel="noopener" aria-label="Voir le produit"></a>` : ""}
          ${it.price ? `<span class="price">${esc(it.price)}</span>` : ""}
          ${it.url ? `<a class="go" href="${esc(it.url)}" target="_blank" rel="noopener" aria-label="Voir le produit">${ARROW}</a>` : ""}
          ${visual(it)}
          <div class="pin-actions"><span class="slot"></span></div>
        </div>
        <div class="info">
          <h3>${esc(it.name)}</h3>
          ${it.shop ? `<div class="shop">${esc(it.shop)}</div>` : ""}
          ${it.joke ? `<p class="joke">${esc(it.joke)}</p>` : ""}
          ${it.note ? `<div class="note">${esc(it.note)}</div>` : ""}
        </div>
      </article>`).join("");

  // si une photo ne charge pas, on met le petit dessin à la place
  grid.querySelectorAll("img[data-icon]").forEach((img) => {
    img.addEventListener("error", () => {
      img.outerHTML = `<svg class="fallback" viewBox="0 0 64 64">${window.ICONS[img.dataset.icon] || ""}</svg>`;
    }, { once: true });
  });

  const applyFilter = () => {};

  /* ---------- toast, confettis ---------- */
  const toastEl = document.getElementById("toast");
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => toastEl.classList.remove("show"), 3000);
  };
  function confetti(x, y, n = 30) {
    const cols = ["#ff7a9c", "#ffd6e0", "#e7defe", "#d4f1e4", "#ffe2cf", "#d9eafe", "#fff1b8", "#4fb487"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("span");
      c.className = "confetti";
      c.style.left = x + "px"; c.style.top = y + "px";
      c.style.background = cols[i % cols.length];
      const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 160;
      c.style.setProperty("--dx", Math.cos(a) * d + "px");
      c.style.setProperty("--dy", Math.sin(a) * d - 70 + "px");
      c.style.setProperty("--rot", Math.random() * 720 + "deg");
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 1300);
    }
  }
  const showError = (m) => { errorBox.textContent = m; errorBox.style.display = m ? "block" : "none"; };

  if (MODE !== "famille") {
    // page de Jade : aucun état, juste un bouton vers le produit
    grid.querySelectorAll(".card").forEach((c) => {
      const it = window.ITEMS.find((x) => x.id === c.dataset.id);
      c.querySelector(".slot").innerHTML = it.url
        ? `<a class="btn btn-pin btn-white" href="${esc(it.url)}" target="_blank" rel="noopener">Voir</a>` : "";
    });
    return;
  }

  /* ---------- jetons ---------- */
  const KEY = "noel-jade-mes-jetons";
  const loadTokens = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const saveTokens = (t) => { try { localStorage.setItem(KEY, JSON.stringify(t)); } catch {} };

  let taken = new Set(), shown = new Set(), first = true;

  function render() {
    const tokens = loadTokens();
    grid.querySelectorAll(".card").forEach((c) => {
      const id = c.dataset.id;
      const isTaken = taken.has(id), isMine = isTaken && !!tokens[id];
      c.classList.toggle("taken", isTaken);
      c.classList.toggle("mine", isMine);
      c.classList.toggle("fresh", isTaken && !shown.has(id) && !first);
      const photo = c.querySelector(".photo");
      photo.querySelector(".status")?.remove();
      if (isTaken) {
        photo.insertAdjacentHTML("beforeend", `<span class="status">${isMine ? "Pris par toi" : "Déjà pris"}</span>`);
      }
      c.querySelector(".slot").innerHTML = !isTaken
        ? `<button class="btn btn-pin" data-take="${id}">Je le prends</button>`
        : isMine ? `<button class="btn btn-pin btn-white" data-release="${id}">Annuler</button>` : "";
    });
    shown = new Set(taken);
    first = false;

    const total = window.ITEMS.length, left = window.ITEMS.filter((it) => !taken.has(it.id)).length;
    document.getElementById("left").textContent = left;
    document.getElementById("total").textContent = total;
    const fg = document.querySelector(".ring .fg");
    const L = 2 * Math.PI * 12;
    fg.style.strokeDasharray = L;
    fg.style.strokeDashoffset = L * (left / total);
    applyFilter();
  }

  async function refresh() {
    try {
      taken = new Set(await rpc("noel_list"));
      const t = loadTokens();
      for (const id of Object.keys(t)) if (!taken.has(id)) delete t[id];
      saveTokens(t);
      showError("");
    } catch {
      showError("Impossible de charger ce qui est déjà pris. Réessaie dans un instant.");
    }
    render();
  }
  // même format de réponse qu'avant, pour garder le reste du code simple
  const post = async ({ id, action, token }) => {
    try {
      if (action === "take") {
        const t = await rpc("noel_take", { p_id: id });
        return t ? { status: 200, data: { token: t } } : { status: 409, data: {} };
      }
      await rpc("noel_release", { p_id: id, p_token: token || "00000000-0000-0000-0000-000000000000" });
      return { status: 200, data: {} };
    } catch { return { status: 500, data: {} }; }
  };

  /* ---------- feuille de confirmation ---------- */
  const sheet = document.getElementById("sheet"), sheetBg = document.getElementById("sheet-bg");
  let pending = null;
  const openSheet = (id) => {
    const it = window.ITEMS.find((x) => x.id === id);
    pending = id;
    const thumb = sheet.querySelector(".thumb");
    
    thumb.style.background = getComputedStyle(grid.querySelector(`[data-id="${id}"]`)).getPropertyValue("--bg"); thumb.innerHTML = visual(it);
    const ti = thumb.querySelector("img");
    if (ti) ti.addEventListener("error", () => (thumb.innerHTML = `<svg class="fallback" viewBox="0 0 64 64">${window.ICONS[it.icon] || ""}</svg>`), { once: true });
    sheet.querySelector("h3").textContent = it.name;
    sheet.classList.add("open"); sheetBg.classList.add("open");
  };
  const closeSheet = () => { sheet.classList.remove("open"); sheetBg.classList.remove("open"); pending = null; };
  sheetBg.addEventListener("click", closeSheet);
  document.getElementById("sheet-no").addEventListener("click", closeSheet);

  const MSGS = [
    "C'est noté. Jade ne saura rien.",
    "Excellent goût, vraiment.",
    "Réservé ! Personne ne peut te le piquer.",
    "Le Père Noël te remercie pour la sous-traitance.",
    "Bon courage pour l'emballage !",
  ];
  document.getElementById("sheet-yes").addEventListener("click", async (e) => {
    const id = pending;
    if (!id) return;
    const btn = e.currentTarget;
    btn.disabled = true;
    const { status, data } = await post({ id, action: "take" });
    btn.disabled = false;
    closeSheet();
    if (status === 200 && data.token) {
      const t = loadTokens(); t[id] = data.token; saveTokens(t);
      const card = grid.querySelector(`[data-id="${id}"] .photo`).getBoundingClientRect();
      confetti(card.left + card.width / 2, card.top + card.height / 2, 40);
      toast(MSGS[Math.floor(Math.random() * MSGS.length)]);
    } else if (status === 409) showError("Trop tard, quelqu'un vient de le prendre.");
    else showError("Ça n'a pas marché, réessaie.");
    refresh();
  });

  grid.addEventListener("click", async (e) => {
    const take = e.target.closest("[data-take]");
    const rel = e.target.closest("[data-release]");
    if (take) openSheet(take.dataset.take);
    if (rel) {
      rel.disabled = true;
      const id = rel.dataset.release, t = loadTokens();
      const { status } = await post({ id, action: "release", token: t[id] });
      if (status === 200) { delete t[id]; saveTokens(t); toast("Annulé, c'est de nouveau libre."); }
      else showError("Ça n'a pas marché, réessaie.");
      refresh();
    }
  });

  refresh();
  setInterval(refresh, 20000);
})();
