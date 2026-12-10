/* Siteyi data/site-data.js ve data/medya.js içeriğinden oluşturur.
   İçerik değiştirmek için bu dosyaya dokunmana gerek yok. */
(function () {
  const S = window.SITE || {};
  const MEDYA = window.MEDYA || {};
  const P = S.profil || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = (p) => (/^https?:/.test(p) ? p : encodeURI(p));
  const pad = (n) => String(n).padStart(2, "0");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const DURUM = { tamamlandi: "Tamamlandı", devam: "Devam ediyor", yakinda: "Yakında" };
  const TUR = { egitim: "Eğitim", is: "Deneyim", odul: "Ödül", proje: "Proje" };

  /* ---- Projeleri medya ile birleştir ---- */
  const projects = (S.projeler || []).map((p, i) => {
    const m = MEDYA[p.klasor] || {};
    const gorseller = m.gorseller || [];
    const youtube = (p.youtube || []).map((y) => String(y).replace(/.*(?:v=|youtu\.be\/|embed\/)/, "").slice(0, 11));
    const kapak = m.kapak || gorseller[0] || (youtube[0] ? `https://i.ytimg.com/vi/${youtube[0]}/hqdefault.jpg` : null);
    return {
      ...p,
      index: i,
      id: p.klasor || "proje-" + i,
      kapak,
      gorseller: m.kapak ? [m.kapak, ...gorseller] : gorseller,
      videolar: m.videolar || [],
      modeller: m.modeller || [],
      youtube,
      kapakYT: !m.kapak && !gorseller[0] && !!youtube[0],
      linkler: p.linkler || [],
      teknolojiler: p.teknolojiler || [],
      ozellikler: p.ozellikler || [],
      aciklama: Array.isArray(p.aciklama) ? p.aciklama : p.aciklama ? [p.aciklama] : [],
    };
  });
  window.PORTFOLIO_PROJECTS = projects;

  /* ---- Genel bilgiler ---- */
  const isim = P.ad || "Portfolyo";
  document.title = isim + " — " + (P.unvan || "Portfolyo");
  $("#topLogo").textContent = isim;
  $("#topCoord").textContent = (P.konum || "") + (P.konum && /konya/i.test(P.konum) ? " · 37.87°N 32.48°E" : "");
  $("#heroTag").textContent = P.girisEtiketi || P.konum || "";
  const alt = P.girisAltBaslik || "";
  $("#heroSub").innerHTML = alt ? `<span>${(Array.isArray(alt) ? alt : [alt]).map(esc).join("<br>")}</span>` : "";
  // Giriş başlığı: data'da "girisBasligi" varsa onu kullan, yoksa varsayılan
  const baslik = P.girisBasligi || ["Fikirden", "çalışan", "makineye"];
  $("#heroTitle").innerHTML = (Array.isArray(baslik) ? baslik : [baslik]).map(esc).join("<br>");
  $("#heroLead").textContent = P.kisaTanitim || "";

  /* ---- Rakamlar ---- */
  $("#numbers").innerHTML = (S.istatistikler || []).map((s) => {
    const raw = s.deger === "auto" ? String(projects.length) : String(s.deger);
    const m = raw.match(/^(\d+)(.*)$/);
    const val = m ? m[1] : raw, suf = m ? m[2] : "";
    return `<div class="num reveal">
      <div class="num__val" data-count="${m ? esc(val) : ""}">${esc(m ? "0" : val)}${suf ? `<sup>${esc(suf)}</sup>` : ""}</div>
      <div class="num__label">${esc(s.etiket)}${s.aciklama ? `<small>${esc(s.aciklama)}</small>` : ""}</div>
    </div>`;
  }).join("");

  $("#about").innerHTML = (P.hakkimda || []).map((t) => `<p>${esc(t)}</p>`).join("");

  if (P.eposta) { $("#contactMail").href = "mailto:" + P.eposta; $("#contactMail").textContent = P.eposta; }
  const links = [...(P.linkler || [])];
  if (P.telefon) links.push({ ad: P.telefon, url: "tel:" + P.telefon.replace(/\s/g, "") });
  if (P.cvDosyasi) links.unshift({ ad: "CV'yi indir ↓", url: P.cvDosyasi, indir: true });
  $("#contactLinks").innerHTML = links.map((l) =>
    `<a class="pill" href="${esc(l.url)}" ${l.indir ? "download" : 'target="_blank" rel="noopener"'}>${esc(l.ad)} <span>↗</span></a>`).join("");
  $("#footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(isim)}</span><span>${esc(P.konum || "")}</span><a href="#ust">Başa dön ↑</a>`;

  /* ---- Proje listesi ---- */
  const list = $("#projectList");
  list.innerHTML = projects.map((p, i) => `
    <li class="prow reveal" data-id="${esc(p.id)}" data-cat="${esc(p.kategori)}" tabindex="0" role="button" aria-label="${esc(p.baslik)} detayını aç">
      <span class="prow__num">${pad(i + 1)}</span>
      <div>
        <h3 class="prow__title">${esc(p.baslik)}</h3>
        <p class="prow__sum">${esc(p.ozet)}</p>
      </div>
      <div class="prow__tags">${p.teknolojiler.slice(0, 3).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <div class="prow__meta">
        <span class="status status--${esc(p.durum)}">${esc(DURUM[p.durum] || "")}</span>
        <span class="mono">${esc(p.kategori)} · ${esc(p.yil)}</span>
      </div>
      <span class="prow__go">→</span>
      ${p.kapak ? `<div class="prow__thumb"><img src="${url(p.kapak)}" alt="" loading="lazy"></div>` : ""}
    </li>`).join("") || `<p class="pd__empty">Henüz proje eklenmedi.</p>`;

  list.addEventListener("click", (e) => { const r = e.target.closest(".prow"); if (r) openProject(r.dataset.id); });
  list.addEventListener("keydown", (e) => { if (e.key === "Enter") { const r = e.target.closest(".prow"); if (r) openProject(r.dataset.id); } });

  // İmleci takip eden önizleme (masaüstü)
  const preview = $("#preview");
  if (finePointer) {
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, activeId = null;
    const loop = () => { x += (tx - x) * 0.16; y += (ty - y) * 0.16; preview.style.left = x + "px"; preview.style.top = y + "px"; raf = requestAnimationFrame(loop); };
    list.addEventListener("pointermove", (e) => {
      tx = e.clientX + 200; ty = e.clientY;
      if (tx + 180 > innerWidth) tx = e.clientX - 200;
      const r = e.target.closest(".prow");
      const id = r && r.dataset.id;
      if (id !== activeId) {
        activeId = id;
        const p = projects.find((q) => q.id === id);
        if (p && (p.kapak || p.videolar[0])) {
          preview.innerHTML = p.videolar[0]
            ? `<video src="${url(p.videolar[0])}" muted loop playsinline autoplay ${p.kapak ? `poster="${url(p.kapak)}"` : ""}></video>`
            : `<img src="${url(p.kapak)}" alt="">`;
          preview.classList.add("is-on");
        } else preview.classList.remove("is-on");
      }
      if (!raf) { x = tx; y = ty; loop(); }
    });
    list.addEventListener("pointerleave", () => { activeId = null; preview.classList.remove("is-on"); cancelAnimationFrame(raf); raf = 0; setTimeout(() => { if (!activeId) preview.innerHTML = ""; }, 300); });
  }

  /* ---- Filtreler ---- */
  const cats = [...new Set(projects.map((p) => p.kategori).filter(Boolean))];
  const filters = $("#filters");
  if (cats.length > 1) {
    filters.innerHTML = [["Tümü", "*"], ...cats.map((c) => [c, c])].map(([l, v], i) => {
      const n = v === "*" ? projects.length : projects.filter((p) => p.kategori === v).length;
      return `<button class="filter ${i === 0 ? "is-active" : ""}" data-f="${esc(v)}">${esc(l)}<sup>${n}</sup></button>`;
    }).join("");
    filters.addEventListener("click", (e) => {
      const b = e.target.closest(".filter"); if (!b) return;
      filters.querySelectorAll(".filter").forEach((x) => x.classList.toggle("is-active", x === b));
      let k = 0;
      $$(".prow", list).forEach((r) => {
        const hide = b.dataset.f !== "*" && r.dataset.cat !== b.dataset.f;
        r.classList.toggle("is-hidden", hide);
        if (!hide) r.querySelector(".prow__num").textContent = pad(++k);
      });
    });
  }

  /* ---- Zaman çizelgesi ---- */
  $("#timeline").innerHTML = (S.zamanCizelgesi || []).map((t) => `
    <li class="tl">
      <div class="tl__date mono">${esc(t.tarih)}</div>
      <div>
        <span class="tl__type mono" data-t="${esc(t.tur)}">● ${esc(TUR[t.tur] || t.tur || "")}</span>
        <h3>${esc(t.baslik)}</h3>
        ${t.kurum ? `<p class="tl__org">${t.link ? `<a href="${esc(t.link)}" target="_blank" rel="noopener">${esc(t.kurum)} ↗</a>` : esc(t.kurum)}</p>` : ""}
      </div>
      ${t.aciklama ? `<p class="tl__desc">${esc(t.aciklama)}</p>` : "<span></span>"}
    </li>`).join("");

  /* ---- Yetenekler ---- */
  $("#skills").innerHTML = (S.yetenekler || []).map((g, i) => `
    <div class="skill reveal">
      <span class="skill__num">${pad(i + 1)}</span>
      <h3>${esc(g.grup)}</h3>
      <div class="skill__list">${g.liste.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>
    </div>`).join("");

  $$(".sec-head, .about, .contact__title").forEach((el) => el.classList.add("reveal"));

  /* ---- Görünür olunca animasyon + sayaç ---- */
  const countUp = (el) => {
    const end = +el.dataset.count; if (!end) return;
    const sup = el.querySelector("sup"); const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 1400), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.firstChild.nodeValue = v;
      if (k < 1) requestAnimationFrame(step);
    };
    if (sup) el.firstChild.nodeValue = "0";
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("is-in");
    const c = en.target.querySelector("[data-count]"); if (c) countUp(c);
    io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".tl, .reveal").forEach((el, i) => {
    if (el.classList.contains("prow")) el.style.transitionDelay = Math.min(i % 6, 5) * 50 + "ms";
    io.observe(el);
  });

  /* ---- Alt menü + HUD ---- */
  const sections = $$("main section[data-nav]");
  const dock = $("#dock");
  dock.innerHTML = sections.map((s) => `<a href="#${s.id}" data-s="${s.id}">${esc(s.dataset.nav)}</a>`).join("");
  const navIo = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    $$("a", dock).forEach((a) => a.classList.toggle("is-active", a.dataset.s === en.target.id));
    $("#hudStatus").textContent = (en.target.dataset.nav || "").toLocaleUpperCase("tr") + " · AKTİF";
  }), { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => navIo.observe(s));

  const blocks = $$(".hud__blocks i"), mark = $("#hudRulerMark"), ruler = $("#hudRuler");
  const onScroll = () => {
    const k = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    mark.style.top = k * (ruler.clientHeight - 2) + "px";
    blocks.forEach((b, i) => b.classList.toggle("on", i < Math.round(k * blocks.length) || i === 0));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---- Proje detay penceresi ---- */
  const modal = $("#modal"), body = $("#modalBody");
  let current = null, modelViewerLoaded = false;
  const placeholder = (t) => `<div class="placeholder mono">${esc(t)}</div>`;

  function openProject(id, push = true) {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    current = p;
    preview.classList.remove("is-on");
    const prev = projects[(p.index - 1 + projects.length) % projects.length];
    const next = projects[(p.index + 1) % projects.length];
    const ytEmbed = (y) => `<iframe src="https://www.youtube-nocookie.com/embed/${esc(y)}" title="YouTube videosu" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;

    let hero;
    if (p.kapakYT) hero = ytEmbed(p.youtube[0]);
    else if (p.kapak) hero = `<img src="${url(p.kapak)}" alt="${esc(p.baslik)}">`;
    else if (p.videolar[0]) hero = `<video src="${url(p.videolar[0])}" controls playsinline preload="metadata"></video>`;
    else hero = placeholder(p.durum === "yakinda" ? "Görseller yakında" : "Görsel yok");

    const restImages = p.gorseller.filter((g) => g !== p.kapak);
    const videos = p.kapak ? p.videolar : p.videolar.slice(1);
    const ytList = p.kapakYT ? p.youtube.slice(1) : p.youtube;
    const videoCount = videos.length + ytList.length;

    body.innerHTML = `
      <header class="pd__head">
        <div class="row mono">
          <span>${pad(p.index + 1)} / ${pad(projects.length)}</span>
          <span class="status status--${esc(p.durum)}">${esc(DURUM[p.durum] || "")}</span>
          ${p.kategori ? `<span>${esc(p.kategori)}</span>` : ""}
          ${p.yil ? `<span>${esc(p.yil)}</span>` : ""}
        </div>
        <h2 id="modalTitle" class="chrome">${esc(p.baslik)}</h2>
      </header>
      <div class="pd__hero" ${p.kapak && !p.kapakYT ? 'data-lb="0" style="cursor:zoom-in"' : ""}>${hero}</div>
      <div class="pd__layout">
        <div class="pd__text">${(p.aciklama.length ? p.aciklama : [p.ozet]).map((t) => `<p${/^\[DÜZENLE/.test(t) ? ' class="todo"' : ""}>${esc(t)}</p>`).join("")}</div>
        <aside class="pd__side">
          ${p.ozellikler.length ? `<div><h4 class="mono">Teknik özellikler</h4><dl class="specs">${p.ozellikler.map((o) => `<div><dt>${esc(o.ad)}</dt><dd>${esc(o.deger)}</dd></div>`).join("")}</dl></div>` : ""}
          ${p.linkler.length ? `<div><h4 class="mono">Bağlantılar</h4><div class="pd__links">${p.linkler.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.ad)}<span>↗</span></a>`).join("")}</div></div>` : ""}
          ${p.teknolojiler.length ? `<div><h4 class="mono">Araçlar</h4><div class="tags">${p.teknolojiler.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>` : ""}
        </aside>
      </div>
      ${p.modeller.length ? `<section class="pd__section"><h3>3D model <span class="mono">sürükle · döndür</span></h3>
        <div class="model-box"><model-viewer src="${url(p.modeller[0])}" camera-controls auto-rotate shadow-intensity="1" exposure="1.1" environment-image="neutral" alt="${esc(p.baslik)} 3D modeli"></model-viewer></div></section>` : ""}
      ${videoCount ? `<section class="pd__section"><h3>Videolar <span class="mono">${videoCount}</span></h3>
        <div class="videos">${ytList.map((y) => `<div class="yt">${ytEmbed(y)}</div>`).join("")}${videos.map((v) => `<video src="${url(v)}" controls playsinline preload="metadata"></video>`).join("")}</div></section>` : ""}
      ${restImages.length ? `<section class="pd__section"><h3>Galeri <span class="mono">${restImages.length}</span></h3>
        <div class="gallery">${restImages.map((g) => `<button data-lb="${p.gorseller.indexOf(g)}"><img src="${url(g)}" alt="" loading="lazy"></button>`).join("")}</div></section>` : ""}
      ${!p.kapak && !p.videolar.length && !p.youtube.length ? `<section class="pd__section"><div class="pd__empty">Bu projenin görsel ve videoları yakında eklenecek.</div></section>` : ""}
      ${projects.length > 1 ? `<nav class="pd__nav">
        <button data-go="${esc(prev.id)}"><span class="mono">← Önceki</span><strong>${esc(prev.baslik)}</strong></button>
        <button data-go="${esc(next.id)}"><span class="mono">Sonraki →</span><strong>${esc(next.baslik)}</strong></button>
      </nav>` : ""}`;

    if (p.modeller.length && !modelViewerLoaded) {
      modelViewerLoaded = true;
      import("https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js").catch(() => {});
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    $(".modal__panel").scrollTop = 0;
    if (push) history.pushState({ p: p.id }, "", "#proje/" + encodeURIComponent(p.id));
    setTimeout(() => $(".modal__close").focus({ preventScroll: true }), 50);
  }

  function closeProject(push = true) {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    body.querySelectorAll("video").forEach((v) => v.pause());
    body.querySelectorAll("iframe").forEach((f) => f.remove());
    current = null;
    if (push) history.pushState({}, "", location.pathname + location.search);
  }

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) return closeProject();
    const go = e.target.closest("[data-go]"); if (go) return openProject(go.dataset.go);
    const lbBtn = e.target.closest("[data-lb]"); if (lbBtn && current) openLightbox(current.gorseller, +lbBtn.dataset.lb);
  });

  function fromHash() {
    const m = location.hash.match(/^#proje\/(.+)$/);
    if (m) openProject(decodeURIComponent(m[1]), false); else closeProject(false);
  }
  addEventListener("popstate", fromHash);
  if (location.hash.startsWith("#proje/")) fromHash();

  /* ---- Görsel büyütme ---- */
  const lb = $("#lightbox"), lbStage = $("#lightboxStage"), lbCount = $("#lightboxCount");
  let lbList = [], lbI = 0;
  function openLightbox(l, i) { lbList = l; lbI = i; showLb(); lb.classList.add("is-open"); }
  function showLb() {
    lbStage.innerHTML = `<img src="${url(lbList[lbI])}" alt="">`;
    lbCount.textContent = `${lbI + 1} / ${lbList.length}`;
    lb.querySelectorAll(".lightbox__nav").forEach((b) => (b.hidden = lbList.length < 2));
  }
  const lbStep = (d) => { lbI = (lbI + d + lbList.length) % lbList.length; showLb(); };
  lb.addEventListener("click", (e) => {
    if (e.target.closest(".lightbox__nav--prev")) return lbStep(-1);
    if (e.target.closest(".lightbox__nav--next")) return lbStep(1);
    if (!e.target.closest("img")) lb.classList.remove("is-open");
  });
  addEventListener("keydown", (e) => {
    if (lb.classList.contains("is-open")) {
      if (e.key === "Escape") lb.classList.remove("is-open");
      if (e.key === "ArrowLeft") lbStep(-1);
      if (e.key === "ArrowRight") lbStep(1);
    } else if (modal.classList.contains("is-open") && e.key === "Escape") closeProject();
  });

  /* ---- Yükleme ekranı (globe.js ilerlemeyi bildirir) ---- */
  const loader = $("#loader"), pctEl = $("#loaderPct"), bar = $("#loaderBar");
  document.body.classList.add("is-loading");
  let shown = 0, target = 0, finished = false;
  const tick = () => {
    shown += (target - shown) * 0.12;
    if (target >= 100 && shown > 99.4) shown = 100;
    pctEl.textContent = String(Math.round(shown)).padStart(3, "0");
    bar.style.width = shown + "%";
    if (shown >= 100) {
      loader.classList.add("is-done"); document.body.classList.remove("is-loading");
      return;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  window.Loader = {
    progress(k) { if (!finished) target = Math.max(target, Math.min(99, k * 100)); },
    done() { finished = true; target = 100; },
  };
  setTimeout(() => window.Loader.done(), 9000); // en kötü durumda 9 sn sonra aç

  window.openProject = openProject;
})();
