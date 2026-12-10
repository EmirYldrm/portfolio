/* 3D Atölye — projeleri üç boyutlu bir sergi salonunda gösterir.
   Projeler otomatik olarak data/site-data.js'ten gelir; bir proje klasöründe
   model.glb varsa kaide üzerinde o model gösterilir, yoksa dişli heykeli. */
(function () {
  const $ = (s) => document.querySelector(s);
  const wrap = $("#showroom"), canvas = $("#showroomCanvas");
  const startEl = $("#showroomStart"), hud = $("#showroomHud"), loading = $("#showroomLoading");
  let started = false;

  async function start() {
    if (started) return;
    started = true;
    startEl.classList.add("is-gone");
    loading.hidden = false;
    try {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
      build(THREE, OrbitControls, RoomEnvironment);
      hud.hidden = false;
    } catch (err) {
      console.error(err);
      loading.textContent = "3D sahne yüklenemedi (internet bağlantısı veya WebGL gerekli).";
      return;
    }
    loading.hidden = true;
  }

  $("#showroomStartBtn").addEventListener("click", start);
  window.Showroom = { start };

  function build(THREE, OrbitControls, RoomEnvironment) {
    const projects = window.PORTFOLIO_PROJECTS || [];
    const ACCENT = 0xff6a13, BLUE = 0x4cb3ff;

    /* ---------- Temel ---------- */
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0b0d);
    scene.fog = new THREE.Fog(0x0a0b0d, 18, 48);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 200);
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minDistance = 2.2;
    controls.maxDistance = 34;
    controls.enablePan = true;
    controls.screenSpacePanning = false;

    scene.add(new THREE.HemisphereLight(0xbfd8ff, 0x0b0b0b, 0.35));
    const key = new THREE.DirectionalLight(0xffffff, 0.6);
    key.position.set(6, 12, 4);
    scene.add(key);

    /* ---------- Zemin ---------- */
    const n = Math.max(projects.length, 1);
    const R = Math.max(9.5, (n * 4.6) / (Math.PI * 2) + 4);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(80, 64),
      new THREE.MeshStandardMaterial({ color: 0x0e1013, roughness: 0.55, metalness: 0.4 })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const grid = new THREE.GridHelper(120, 120, 0x22262d, 0x171a1f);
    grid.position.y = 0.002;
    scene.add(grid);

    const ring = (r, w, color, opacity) => {
      const m = new THREE.Mesh(new THREE.RingGeometry(r - w, r, 128),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide }));
      m.rotation.x = -Math.PI / 2; m.position.y = 0.005; scene.add(m); return m;
    };
    ring(R + 1.6, 0.02, BLUE, 0.35);
    ring(R - 1.8, 0.01, BLUE, 0.2);
    ring(2.6, 0.04, ACCENT, 0.7);

    /* ---------- Dişli geometrisi ---------- */
    function gearGeometry(teeth, rOuter, rInner, hole, depth) {
      const shape = new THREE.Shape();
      const step = (Math.PI * 2) / teeth;
      for (let i = 0; i < teeth; i++) {
        const a = i * step;
        const pts = [[a, rInner], [a + step * 0.12, rOuter], [a + step * 0.42, rOuter], [a + step * 0.54, rInner]];
        pts.forEach(([ang, r], k) => {
          const x = Math.cos(ang) * r, y = Math.sin(ang) * r;
          if (i === 0 && k === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
        });
      }
      shape.closePath();
      const h = new THREE.Path(); h.absarc(0, 0, hole, 0, Math.PI * 2, true); shape.holes.push(h);
      // hafifletme delikleri
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2, rr = (rInner + hole) / 2, s = (rInner - hole) * 0.22;
        const p = new THREE.Path(); p.absarc(Math.cos(a) * rr, Math.sin(a) * rr, s, 0, Math.PI * 2, true); shape.holes.push(p);
      }
      const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 2, curveSegments: 24 });
      g.center();
      return g;
    }
    const steel = new THREE.MeshStandardMaterial({ color: 0xb9bec7, metalness: 1, roughness: 0.32 });
    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x2a2e35, metalness: 0.9, roughness: 0.45 });
    const orange = new THREE.MeshStandardMaterial({ color: ACCENT, metalness: 0.5, roughness: 0.35, emissive: ACCENT, emissiveIntensity: 0.08 });

    const spinners = [];

    /* ---------- Orta heykel ---------- */
    const center = new THREE.Group();
    const big = new THREE.Mesh(gearGeometry(24, 1.5, 1.32, 0.35, 0.22), steel);
    big.position.set(0, 2.2, 0);
    const small = new THREE.Mesh(gearGeometry(12, 0.82, 0.66, 0.2, 0.22), orange);
    small.position.set(2.2, 2.2 + 0.2, 0.0);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.2, 24), darkSteel);
    shaft.position.y = 1.1;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 0.3, 64), darkSteel);
    base.position.y = 0.15;
    center.add(big, small, shaft, base);
    center.rotation.y = Math.PI / 4;
    scene.add(center);
    spinners.push({ m: big, axis: "z", speed: 0.25 }, { m: small, axis: "z", speed: -0.5 });
    const cLight = new THREE.PointLight(ACCENT, 6, 9, 2);
    cLight.position.set(0, 4.5, 0);
    scene.add(cLight);

    /* ---------- Dokular ---------- */
    const PANEL_W = 3.4, PANEL_H = 2.1;
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    function fitCover(tex, iw, ih) {
      const panelR = PANEL_W / PANEL_H, imgR = iw / ih;
      tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
      if (imgR > panelR) { tex.repeat.set(panelR / imgR, 1); tex.offset.set((1 - panelR / imgR) / 2, 0); }
      else { tex.repeat.set(1, imgR / panelR); tex.offset.set(0, (1 - imgR / panelR) / 2); }
    }

    function placeholderTexture(p) {
      const c = document.createElement("canvas"); c.width = 1024; c.height = Math.round(1024 * PANEL_H / PANEL_W);
      const x = c.getContext("2d");
      x.fillStyle = "#14171c"; x.fillRect(0, 0, c.width, c.height);
      x.strokeStyle = "rgba(76,179,255,.12)"; x.lineWidth = 1;
      for (let i = 0; i < c.width; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, c.height); x.stroke(); }
      for (let i = 0; i < c.height; i += 32) { x.beginPath(); x.moveTo(0, i); x.lineTo(c.width, i); x.stroke(); }
      x.fillStyle = "#ff6a13"; x.font = "500 26px 'JetBrains Mono', monospace";
      x.fillText((p.durum === "yakinda" ? "YAKINDA" : "GÖRSEL YOK"), 56, 80);
      x.fillStyle = "#ecebe8"; x.font = "600 64px 'Space Grotesk', sans-serif";
      wrapText(x, p.baslik, 56, c.height / 2 + 10, c.width - 112, 72);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    }
    function wrapText(ctx, text, x, y, maxW, lh) {
      const words = String(text).split(" "); let line = "", lines = [];
      words.forEach((w) => { const t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
      lines.push(line);
      lines.slice(0, 3).forEach((l, i) => ctx.fillText(l, x, y + (i - (lines.length - 1) / 2) * lh));
    }
    function labelTexture(p, i) {
      const c = document.createElement("canvas"); c.width = 1024; c.height = 200;
      const x = c.getContext("2d");
      x.fillStyle = "#ff6a13"; x.font = "500 30px 'JetBrains Mono', monospace";
      x.fillText(String(i + 1).padStart(2, "0") + "  /  " + (p.kategori || "").toLocaleUpperCase("tr") + (p.yil ? "  ·  " + p.yil : ""), 0, 44);
      x.fillStyle = "#ecebe8"; x.font = "600 64px 'Space Grotesk', sans-serif";
      let t = p.baslik; while (x.measureText(t).width > c.width && t.length > 4) t = t.slice(0, -2);
      x.fillText(t === p.baslik ? t : t + "…", 0, 130);
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
    }

    /* ---------- Sergiler ---------- */
    const exhibits = [];
    const clickable = [];
    const videos = [];

    projects.forEach((p, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      const g = new THREE.Group();
      g.position.set(Math.cos(a) * R, 0, Math.sin(a) * R);
      g.lookAt(0, 0, 0);
      scene.add(g);

      // Panel çerçevesi
      const frame = new THREE.Mesh(new THREE.BoxGeometry(PANEL_W + 0.14, PANEL_H + 0.14, 0.08), darkSteel);
      frame.position.set(0, 2.55, -1.1);
      g.add(frame);
      const panelMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(PANEL_W, PANEL_H), panelMat);
      panel.position.set(0, 2.55, -1.05);
      panel.userData.index = i;
      g.add(panel);
      clickable.push(panel);

      // Panel ayakları
      [-PANEL_W / 2 + 0.2, PANEL_W / 2 - 0.2].forEach((x) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.5, 0.06), darkSteel);
        leg.position.set(x, 0.75, -1.12); g.add(leg);
      });

      // Doku: kapak > video > yer tutucu
      if (p.kapak) {
        panelMat.map = placeholderTexture(p);
        const im = new Image();
        im.crossOrigin = "anonymous";
        im.onload = () => {
          // GPU belleği için en fazla 1024 px
          const k = Math.min(1, 1024 / Math.max(im.width, im.height));
          const c = document.createElement("canvas");
          c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          const t = new THREE.CanvasTexture(c);
          t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso;
          fitCover(t, c.width, c.height);
          panelMat.map = t; panelMat.needsUpdate = true;
        };
        im.src = /^https?:/.test(p.kapak) ? p.kapak : encodeURI(p.kapak);
      } else if (p.videolar[0]) {
        const v = document.createElement("video");
        v.src = encodeURI(p.videolar[0]); v.muted = true; v.loop = true; v.playsInline = true; v.crossOrigin = "anonymous";
        const vt = new THREE.VideoTexture(v); vt.colorSpace = THREE.SRGBColorSpace;
        v.addEventListener("loadedmetadata", () => fitCover(vt, v.videoWidth, v.videoHeight));
        panelMat.map = vt; videos.push(v);
      } else {
        panelMat.map = placeholderTexture(p);
      }

      // Etiket
      const label = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.66),
        new THREE.MeshBasicMaterial({ map: labelTexture(p, i), transparent: true, toneMapped: false }));
      label.position.set(0, 1.12, -1.0);
      g.add(label);

      // Kaide
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.9, 48), darkSteel);
      ped.position.set(0, 0.45, 0.35);
      ped.userData.index = i;
      g.add(ped); clickable.push(ped);
      const pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.63, 0.012, 8, 64),
        new THREE.MeshBasicMaterial({ color: p.durum === "devam" ? ACCENT : p.durum === "yakinda" ? BLUE : 0x3ddc97 }));
      pedRing.rotation.x = Math.PI / 2; pedRing.position.set(0, 0.88, 0.35);
      g.add(pedRing);

      // Kaide üzerindeki obje
      const holder = new THREE.Group();
      holder.position.set(0, 1.55, 0.35);
      g.add(holder);
      if (p.modeller[0]) loadModel(p.modeller[0], holder, THREE);
      else {
        const gear = new THREE.Mesh(gearGeometry(10 + (i % 4) * 4, 0.48, 0.38, 0.1, 0.12), i % 2 ? orange : steel);
        holder.add(gear);
        holder.rotation.x = -0.25;
        spinners.push({ m: gear, axis: "z", speed: 0.35 + (i % 3) * 0.1 });
      }
      spinners.push({ m: holder, axis: "y", speed: 0.25, wobble: true });

      // Spot ışık
      const spot = new THREE.SpotLight(0xffffff, 18, 9, Math.PI / 7, 0.6, 1.6);
      spot.position.set(0, 5.2, 2.4);
      spot.target = holder;
      g.add(spot);

      // Yumuşak gölge
      const sh = new THREE.Mesh(new THREE.CircleGeometry(1.3, 48), new THREE.MeshBasicMaterial({ map: radialTex(), transparent: true, depthWrite: false }));
      sh.rotation.x = -Math.PI / 2; sh.position.set(0, 0.01, 0.35);
      g.add(sh);

      exhibits.push({ p, g, angle: a, panel, frame });
    });

    function radialTex() {
      const c = document.createElement("canvas"); c.width = c.height = 128;
      const x = c.getContext("2d"), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, "rgba(0,0,0,.65)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    }

    async function loadModel(path, holder, THREE) {
      try {
        const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js");
        new GLTFLoader().load(encodeURI(path), (gltf) => {
          const obj = gltf.scene;
          const box = new THREE.Box3().setFromObject(obj);
          const size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
          const s = 1.25 / Math.max(size.x, size.y, size.z);
          obj.position.sub(c).multiplyScalar(s);
          obj.scale.setScalar(s);
          holder.add(obj);
        });
      } catch (e) { console.warn("Model yüklenemedi:", path, e); }
    }

    /* ---------- Kamera hareketi ---------- */
    let focus = -1;
    const tween = { active: false, t: 0, fromPos: new THREE.Vector3(), toPos: new THREE.Vector3(), fromTgt: new THREE.Vector3(), toTgt: new THREE.Vector3() };
    const overviewPos = new THREE.Vector3(0, R * 0.7 + 2, R * 1.15 + 2);
    const overviewTgt = new THREE.Vector3(0, 1.2, 0);

    function flyTo(pos, tgt) {
      tween.fromPos.copy(camera.position); tween.toPos.copy(pos);
      tween.fromTgt.copy(controls.target); tween.toTgt.copy(tgt);
      tween.t = 0; tween.start = performance.now(); tween.active = true;
    }
    function focusOn(i) {
      if (!exhibits.length) return;
      focus = (i + exhibits.length) % exhibits.length;
      const e = exhibits[focus];
      const dir = new THREE.Vector3(Math.cos(e.angle), 0, Math.sin(e.angle));
      const narrow = wrap.clientWidth < 640;
      const tgt = e.g.position.clone().add(new THREE.Vector3(0, narrow ? 1.05 : 1.75, 0)).addScaledVector(dir, 0.3);
      const pos = e.g.position.clone().addScaledVector(dir, narrow ? -6.2 : -4.9).add(new THREE.Vector3(0, 2.2, 0));
      flyTo(pos, tgt);
      updateHud();
      videos.forEach((v) => v.pause());
      const vt = e.panel.material.map;
      if (vt && vt.isVideoTexture) vt.image.play().catch(() => {});
    }
    function overview() {
      focus = -1;
      flyTo(overviewPos, overviewTgt);
      updateHud();
    }

    function updateHud() {
      const e = exhibits[focus];
      if (!e) {
        $("#hudIndex").textContent = `${exhibits.length} sergi`;
        $("#hudTitle").textContent = "Genel görünüm";
        $("#hudMeta").textContent = "Bir sergiye tıkla ya da → ile gezmeye başla";
        $("#hudOpen").textContent = "Turu başlat";
        return;
      }
      $("#hudIndex").textContent = `${String(focus + 1).padStart(2, "0")} / ${String(exhibits.length).padStart(2, "0")}`;
      $("#hudTitle").textContent = e.p.baslik;
      $("#hudMeta").textContent = [e.p.kategori, e.p.yil].filter(Boolean).join(" · ");
      $("#hudOpen").textContent = "Detayı aç";
    }

    $("#hudPrev").onclick = () => focusOn(focus < 0 ? exhibits.length - 1 : focus - 1);
    $("#hudNext").onclick = () => focusOn(focus + 1);
    $("#hudOverview").onclick = overview;
    $("#hudOpen").onclick = () => (focus < 0 ? focusOn(0) : window.openProject(exhibits[focus].p.id));
    $("#hudFull").onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else wrap.requestFullscreen?.().catch(() => {});
    };

    /* ---------- Tıklama / üzerine gelme ---------- */
    const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
    let downAt = null, hovered = null;
    function pick(ev) {
      const r = canvas.getBoundingClientRect();
      mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(mouse, camera);
      const hit = ray.intersectObjects(clickable, false)[0];
      return hit ? hit.object.userData.index : null;
    }
    canvas.addEventListener("pointerdown", (e) => { downAt = [e.clientX, e.clientY]; tween.active = false; });
    canvas.addEventListener("pointerup", (e) => {
      if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
      const i = pick(e);
      if (i == null) return;
      if (i === focus) window.openProject(exhibits[i].p.id); else focusOn(i);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (e.buttons) return;
      const i = pick(e);
      if (i !== hovered) {
        hovered = i;
        canvas.style.cursor = i == null ? "grab" : "pointer";
        exhibits.forEach((ex, k) => ex.frame.material = k === i ? orange : darkSteel);
      }
    });

    let visible = true;
    addEventListener("keydown", (e) => {
      if (!visible || document.querySelector("#modal.is-open")) return;
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (/INPUT|TEXTAREA/.test(tag)) return;
      if (e.key === "ArrowRight") { focusOn(focus + 1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { focusOn(focus < 0 ? exhibits.length - 1 : focus - 1); e.preventDefault(); }
    });

    /* ---------- Boyut ve döngü ---------- */
    function resize() {
      const w = wrap.clientWidth, h = wrap.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w < 640 ? 62 : 48;
      camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(wrap);
    resize();

    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0.05 }).observe(wrap);

    // Giriş animasyonu: yukarıdan inerek genel görünüme
    camera.position.set(0, R * 2.4 + 10, R * 2.2 + 10);
    controls.target.copy(overviewTgt);
    overview();

    window.Showroom.debug = { camera, controls, tween, exhibits };
    const clock = new THREE.Clock();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!visible) return;
      const t = clock.elapsedTime;
      spinners.forEach((s) => {
        s.m.rotation[s.axis] += s.speed * dt;
        if (s.wobble) s.m.position.y = 1.55 + Math.sin(t * 1.2 + s.m.id) * 0.04;
      });
      if (tween.active) {
        tween.t = Math.min(1, (performance.now() - tween.start) / 1600);
        const k = ease(tween.t);
        camera.position.lerpVectors(tween.fromPos, tween.toPos, k);
        controls.target.lerpVectors(tween.fromTgt, tween.toTgt, k);
        if (tween.t >= 1) tween.active = false;
      }
      controls.update();
      renderer.render(scene, camera);
    });
  }
})();
