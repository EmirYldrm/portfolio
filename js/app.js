/* Siteyi data/site-data.js ve data/medya.js içeriğinden oluşturur.
   İçerik değiştirmek için bu dosyaya dokunmana gerek yok. */
(function () {
  const S = window.SITE || {};
  const MEDYA = window.MEDYA || {};
  const P = S.profil || {};
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = (p) => (/^https?:/.test(p) ? p : encodeURI(p));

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
      aciklama: Array.isArray(p.aciklama) ? p.aciklama : p.aciklama ? [p.aciklama] : [],
    };
  });
  window.PORTFOLIO_PROJECTS = projects;

  /* ---- Dişli SVG yolu ---- */
  (function buildGear() {
    const el = $("#gearPath");
    if (!el) return;
    const teeth = 18, ro = 150, ri = 128, d = [];
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2, s = (Math.PI * 2) / teeth;
      const pts = [[a, ri], [a + s * 0.12, ro], [a + s * 0.42, ro], [a + s * 0.54, ri]];
      pts.forEach(([ang, r], k) => d.push((i === 0 && k === 0 ? "M" : "L") + (Math.cos(ang) * r).toFixed(1) + " " + (Math.sin(ang) * r).toFixed(1)));
    }
    el.setAttribute("d", d.join(" ") + " Z");
  })();

  /* ---- Genel bilgiler ---- */
  const isim = P.ad || "Portfolyo";
  const parca = isim.trim().split(/\s+/);
  const bas = parca.map((x) => x[0]).join("").slice(0, 2).toLocaleUpperCase("tr");
  document.title = isim + " — " + (P.unvan || "Portfolyo");
  $("#navLogo").innerHTML = `<i>${esc(bas)}</i>${esc(isim)}`;
  $("#heroEyebrow").textContent = [P.unvan, P.konum].filter(Boolean).join(" · ");
  $("#heroTitle").innerHTML = parca.length > 1
    ? esc(parca.slice(0, -1).join(" ")) + "<br><em>" + esc(parca.at(-1)) + "</em>"
    : esc(isim);
  $("#heroLead").textContent = P.kisaTanitim || "";

  $("#stats").innerHTML = (S.istatistikler || []).map((s) => {
    const v = s.deger === "auto" ? projects.length : s.deger;
    return `<div><dt>${esc(v)}</dt><dd>${esc(s.etiket)}</dd></div>`;
  }).join("");

  $("#about").innerHTML = (P.hakkimda || []).map((t) => `<p>${esc(t)}</p>`).join("");

  if (P.eposta) { $("#contactMail").href = "mailto:" + P.eposta; $("#contactMail").textContent = P.eposta; }
  const links = [...(P.linkler || [])];
  if (P.telefon) links.push({ ad: P.telefon, url: "tel:" + P.telefon.replace(/\s/g, "") });
  if (P.cvDosyasi) links.unshift({ ad: "CV'yi indir ↓", url: P.cvDosyasi, indir: true });
  $("#contactLinks").innerHTML = links.map((l) =>
    `<a class="btn btn--ghost" href="${esc(l.url)}" ${l.indir ? "download" : 'target="_blank" rel="noopener"'}>${esc(l.ad)}</a>`).join("");
  $("#footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(isim)}</span><a href="#ust">Başa dön ↑</a>`;

  /* ---- Proje kartları ---- */
  const placeholder = (label) => `
    <div class="placeholder"><svg viewBox="-160 -160 320 320"><use href="#gearShape"/></svg>
    <span class="mono">${esc(label || "Görsel yakında")}</span></div>`;

  function cardMedia(p) {
    if (p.kapak) {
      const vid = p.videolar[0] ? `<video muted loop playsinline preload="none" data-src="${url(p.videolar[0])}"></video>` : "";
      return `<img src="${url(p.kapak)}" alt="${esc(p.baslik)}" loading="lazy">${vid}`;
    }
    if (p.videolar[0]) return `<video muted loop playsinline autoplay preload="metadata" src="${url(p.videolar[0])}#t=0.5" class="is-ready" style="opacity:1"></video>`;
    return placeholder(p.durum === "yakinda" ? "Yakında" : "Görsel yok");
  }

  const grid = $("#projectGrid");
  grid.innerHTML = projects.map((p) => `
    <article class="card ${p.oneCikan ? "is-featured" : ""}" data-id="${esc(p.id)}" data-cat="${esc(p.kategori)}" tabindex="0" role="button" aria-label="${esc(p.baslik)} detayını aç">
      <div class="card__media">
        <div class="card__badges">
          <span class="badge badge--${esc(p.durum)}">${esc(DURUM[p.durum] || p.durum || "")}</span>
          ${p.videolar.length + p.youtube.length ? `<span class="badge badge--plain">▶ ${p.videolar.length + p.youtube.length} video</span>` : ""}
        </div>
        ${cardMedia(p)}
      </div>
      <div class="card__body">
        <div class="card__meta mono"><span>${esc(String(p.index + 1).padStart(2, "0"))}</span><span>${esc(p.kategori)}</span><span>${esc(p.yil)}</span></div>
        <h3 class="card__title">${esc(p.baslik)}</h3>
        <p class="card__summary">${esc(p.ozet)}</p>
        <div class="card__foot"><span class="mono">${esc((p.teknolojiler || []).slice(0, 3).join(" · "))}</span><span class="card__arrow">→</span></div>
      </div>
    </article>`).join("") || `<p class="pd__empty">Henüz proje eklenmedi.</p>`;

  grid.addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) openProject(c.dataset.id); });
  grid.addEventListener("keydown", (e) => { if (e.key === "Enter") { const c = e.target.closest(".card"); if (c) openProject(c.dataset.id); } });

  // Üzerine gelince video önizleme
  grid.querySelectorAll(".card").forEach((card) => {
    const v = card.querySelector("video[data-src]");
    if (!v) return;
    card.addEventListener("mouseenter", () => {
      if (!v.src) { v.src = v.dataset.src; v.addEventListener("canplay", () => v.classList.add("is-ready"), { once: true }); }
      v.play().catch(() => {});
    });
    card.addEventListener("mouseleave", () => v.pause());
  });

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
      grid.querySelectorAll(".card").forEach((c) => c.classList.toggle("is-hidden", b.dataset.f !== "*" && c.dataset.cat !== b.dataset.f));
    });
  }

  /* ---- Zaman çizelgesi ---- */
  const tl = $("#timeline");
  tl.innerHTML = `<div class="timeline__progress" id="tlProgress"></div>` + (S.zamanCizelgesi || []).map((t) => `
    <li class="tl">
      <div class="tl__date mono">${esc(t.tarih)}</div>
      <span class="tl__dot"></span>
      <div class="tl__content">
        <span class="tl__type mono" data-t="${esc(t.tur)}">${esc(TUR[t.tur] || t.tur || "")}</span>
        <h3>${esc(t.baslik)}</h3>
        ${t.kurum ? `<p class="tl__org">${t.link ? `<a href="${esc(t.link)}" target="_blank" rel="noopener">${esc(t.kurum)} ↗</a>` : esc(t.kurum)}</p>` : ""}
        ${t.aciklama ? `<p class="tl__desc">${esc(t.aciklama)}</p>` : ""}
      </div>
    </li>`).join("");

  /* ---- Yetenekler ---- */
  $("#skills").innerHTML = (S.yetenekler || []).map((g, i) => `
    <div class="skill reveal"><h3>${esc(g.grup)}<span class="mono">${String(i + 1).padStart(2, "0")}</span></h3>
    <ul>${g.liste.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");

  document.querySelectorAll(".section__head, .about, .contact__title").forEach((el) => el.classList.add("reveal"));

  /* ---- Görünür olunca animasyon ---- */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".card, .tl, .reveal").forEach((el, i) => {
    if (el.classList.contains("card")) el.style.transitionDelay = (i % 3) * 70 + "ms";
    io.observe(el);
  });

  /* ---- Menü ---- */
  const nav = $("#nav");
  const tlProgress = $("#tlProgress");
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", scrollY > 30);
    const r = tl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
    tlProgress.style.height = p * (r.height - 16) + "px";
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#navBurger").addEventListener("click", () => nav.classList.toggle("is-open"));
  $("#navLinks").addEventListener("click", (e) => { if (e.target.closest("a")) nav.classList.remove("is-open"); });
  const sections = [...document.querySelectorAll("main section[id]")];
  const navIo = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) document.querySelectorAll("#navLinks a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => navIo.observe(s));

  $("#heroTourBtn").addEventListener("click", () => {
    $("#atolye").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => window.Showroom && window.Showroom.start(), 600);
  });

  /* ---- Proje detay penceresi ---- */
  const modal = $("#modal"), body = $("#modalBody");
  let current = null, modelViewerLoaded = false;

  function openProject(id, push = true) {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    current = p;
    const prev = projects[(p.index - 1 + projects.length) % projects.length];
    const next = projects[(p.index + 1) % projects.length];
    const heroVideo = p.videolar[0];

    let hero;
    const ytEmbed = (id) => `<iframe src="https://www.youtube-nocookie.com/embed/${esc(id)}" title="YouTube videosu" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    if (p.kapakYT) hero = ytEmbed(p.youtube[0]);
    else if (p.kapak) hero = `<img src="${url(p.kapak)}" alt="${esc(p.baslik)}">`;
    else if (heroVideo) hero = `<video src="${url(heroVideo)}" controls playsinline preload="metadata"></video>`;
    else hero = placeholder(p.durum === "yakinda" ? "Görseller yakında eklenecek" : "Görsel yok");

    const restImages = p.gorseller.filter((g) => g !== p.kapak);
    const allImages = p.gorseller;
    const videos = p.kapak ? p.videolar : p.videolar.slice(1);
    const ytList = p.kapakYT ? p.youtube.slice(1) : p.youtube;
    const videoCount = videos.length + ytList.length;

    body.innerHTML = `
      <header class="pd__head">
        <div class="badges">
          <span class="badge badge--${esc(p.durum)}">${esc(DURUM[p.durum] || "")}</span>
          ${p.kategori ? `<span class="badge badge--plain">${esc(p.kategori)}</span>` : ""}
          ${p.yil ? `<span class="badge badge--plain">${esc(p.yil)}</span>` : ""}
        </div>
        <h2 id="modalTitle">${esc(p.baslik)}</h2>
      </header>
      <div class="pd__hero" ${p.kapak && !p.kapakYT ? 'data-lb="0" style="cursor:zoom-in"' : ""}>${hero}</div>
      <div class="pd__layout">
        <div class="pd__text">${(p.aciklama.length ? p.aciklama : [p.ozet]).map((t) => `<p${/^\[DÜZENLE/.test(t) ? ' class="todo"' : ""}>${esc(t)}</p>`).join("")}</div>
        <aside class="pd__side">
          ${(p.ozellikler || []).length ? `<div><h4 class="mono">Teknik özellikler</h4><dl class="specs">${p.ozellikler.map((o) => `<div><dt>${esc(o.ad)}</dt><dd>${esc(o.deger)}</dd></div>`).join("")}</dl></div>` : ""}
          ${p.linkler.length ? `<div><h4 class="mono">Bağlantılar</h4><div class="pd__links">${p.linkler.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.ad)}<span>↗</span></a>`).join("")}</div></div>` : ""}
          ${(p.teknolojiler || []).length ? `<div><h4 class="mono">Araçlar</h4><div class="tags">${p.teknolojiler.map((t) => `<span>${esc(t)}</span>`).join("")}</div></div>` : ""}
        </aside>
      </div>
      ${p.modeller.length ? `<section class="pd__section"><h3>3D model <span class="mono">sürükle · döndür · yakınlaştır</span></h3>
        <div class="model-box"><model-viewer src="${url(p.modeller[0])}" camera-controls auto-rotate shadow-intensity="1" exposure="1.1" environment-image="neutral" alt="${esc(p.baslik)} 3D modeli"></model-viewer></div></section>` : ""}
      ${videoCount ? `<section class="pd__section"><h3>Videolar <span class="mono">${videoCount}</span></h3>
        <div class="videos">${ytList.map((y) => `<div class="yt">${ytEmbed(y)}</div>`).join("")}${videos.map((v) => `<video src="${url(v)}" controls playsinline preload="metadata"></video>`).join("")}</div></section>` : ""}
      ${restImages.length ? `<section class="pd__section"><h3>Galeri <span class="mono">${restImages.length}</span></h3>
        <div class="gallery">${restImages.map((g) => `<button data-lb="${allImages.indexOf(g)}"><img src="${url(g)}" alt="" loading="lazy"></button>`).join("")}</div></section>` : ""}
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
    setTimeout(() => $(".modal__close").focus(), 50);
  }

  function closeProject(push = true) {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    body.querySelectorAll("video").forEach((v) => v.pause());
    current = null;
    if (push) history.pushState({}, "", location.pathname + location.search);
  }

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) return closeProject();
    const go = e.target.closest("[data-go]"); if (go) return openProject(go.dataset.go);
    const lb = e.target.closest("[data-lb]"); if (lb && current) openLightbox(current.gorseller, +lb.dataset.lb);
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
  function openLightbox(list, i) { lbList = list; lbI = i; showLb(); lb.classList.add("is-open"); }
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

  window.openProject = openProject;
})();
