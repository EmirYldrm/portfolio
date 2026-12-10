/* Giriş sahnesi: ortada Dünya, etrafındaki yörüngede kavisli proje kartları.
   Projeler data/site-data.js'ten otomatik gelir; kartın görseli projenin kapağıdır. */
(function () {
  const canvas = document.getElementById("globe");
  const hero = document.getElementById("ust");
  const tip = document.getElementById("orbitTip");
  const L = () => window.Loader || { progress() {}, done() {} };

  // Dünya dokuları (three.js örnek dokuları, jsDelivr CDN üzerinden)
  const TEX = "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/textures/planets/";

  start().catch((err) => {
    console.error(err);
    document.getElementById("globeFallback").hidden = false;
    L().done();
  });

  async function start() {
    const THREE = await import("three");
    L().progress(0.15);

    const projects = window.PORTFOLIO_PROJECTS || [];
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 500);
    let camZ = 21, camY = 1.9;
    const LOOK_Y = -0.9;                 // bakış noktası (düşürünce sahne ekranda yukarı çıkar)          // kamera uzaklığı ve yüksekliği
    camera.position.set(0, camY, camZ);
    camera.lookAt(0, LOOK_Y, 0);

    /* ---------- Yükleme takibi ---------- */
    const manager = new THREE.LoadingManager();
    manager.onProgress = (_u, loaded, total) => L().progress(0.15 + 0.85 * (loaded / total));
    manager.onLoad = () => L().done();
    manager.onError = () => {};
    const texLoader = new THREE.TextureLoader(manager);
    const tex = (name, srgb = true) => {
      const t = texLoader.load(TEX + name);
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    };

    /* ---------- Işık ---------- */
    scene.add(new THREE.AmbientLight(0x30406a, 0.55));
    const sun = new THREE.DirectionalLight(0xffffff, 2.6);
    sun.position.set(-14, 6, 10);
    scene.add(sun);

    /* ---------- Dünya ---------- */
    const R_EARTH = 3.6;
    const world = new THREE.Group();
    world.rotation.z = 0.41; // eksen eğikliği
    scene.add(world);

    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(R_EARTH, 96, 96),
      new THREE.MeshPhongMaterial({
        map: tex("earth_atmos_2048.jpg"),
        specularMap: tex("earth_specular_2048.jpg", false),
        normalMap: tex("earth_normal_2048.jpg", false),
        normalScale: new THREE.Vector2(0.85, -0.85),
        specular: new THREE.Color(0x335577),
        shininess: 18,
      })
    );
    world.add(earth);

    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(R_EARTH * 1.012, 96, 96),
      new THREE.MeshLambertMaterial({ map: tex("earth_clouds_1024.png"), transparent: true, opacity: 0.85, depthWrite: false })
    );
    world.add(clouds);

    // Atmosfer parıltısı
    const atmo = new THREE.Mesh(
      new THREE.SphereGeometry(R_EARTH * 1.18, 64, 64),
      new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
        uniforms: { c: { value: new THREE.Color(0x4f8dff) } },
        vertexShader: `varying vec3 vN; varying vec3 vP;
          void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.); vP = mv.xyz; gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform vec3 c; varying vec3 vN; varying vec3 vP;
          void main(){ float f = pow(clamp(-dot(vN, normalize(-vP)), 0., 1.), 3.0); gl_FragColor = vec4(c, f * 0.9); }`,
      })
    );
    scene.add(atmo);

    /* ---------- Yıldızlar ---------- */
    const starGeo = new THREE.BufferGeometry();
    const N = 2200, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 90 + Math.random() * 120, t = Math.random() * Math.PI * 2, u = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(u) * Math.cos(t), r * Math.cos(u), r * Math.sin(u) * Math.sin(t)], i * 3);
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.45, transparent: true, opacity: 0.8, depthWrite: false }));
    scene.add(stars);

    /* ---------- Yörünge kartları ---------- */
    const n = Math.max(projects.length, 1);
    const CW = 3.1, CH = 2.05;                       // kart boyutu
    const R = Math.max(8.2, (n * (CW + 0.55)) / (Math.PI * 2)); // yörünge yarıçapı
    const ring = new THREE.Group();
    ring.rotation.x = 0.16;
    ring.rotation.z = -0.07;
    scene.add(ring);

    // Yörünge çizgisi
    const orbitLine = new THREE.Mesh(
      new THREE.TorusGeometry(R, 0.006, 6, 256),
      new THREE.MeshBasicMaterial({ color: 0x7fb0ff, transparent: true, opacity: 0.35 })
    );
    orbitLine.rotation.x = Math.PI / 2;
    ring.add(orbitLine);

    // Kartın yörüngeye göre kavisli geometrisi
    function curvedPlane(w, h, r) {
      const g = new THREE.PlaneGeometry(w, h, 32, 1);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), a = x / r;
        p.setX(i, Math.sin(a) * r);
        p.setZ(i, Math.cos(a) * r - r);
      }
      g.computeVertexNormals();
      return g;
    }
    const cardGeo = curvedPlane(CW, CH, R);
    const frameGeo = curvedPlane(CW + 0.08, CH + 0.08, R - 0.01);

    // Yuvarlak köşe maskesi (ortak)
    const mask = (() => {
      const c = document.createElement("canvas"); c.width = 512; c.height = Math.round(512 * CH / CW);
      const x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = "#fff"; roundRect(x, 0, 0, c.width, c.height, 26); x.fill();
      return new THREE.CanvasTexture(c);
    })();
    const backMat = new THREE.MeshBasicMaterial({ color: 0x0a1224, side: THREE.BackSide, alphaMap: mask, alphaTest: 0.5 });
    const frameMat = new THREE.MeshBasicMaterial({ color: 0x9cc2ff, transparent: true, opacity: 0.22, alphaMap: mask, side: THREE.DoubleSide, depthWrite: false });

    function roundRect(x, l, t, w, h, r) {
      x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r);
      x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath();
    }

    // Kart dokusu: kapak + alt kısımda başlık
    function cardTexture(p, i, img) {
      const W = 768, H = Math.round(W * CH / CW);
      const c = document.createElement("canvas"); c.width = W; c.height = H;
      const x = c.getContext("2d");
      x.save(); roundRect(x, 0, 0, W, H, 34); x.clip();
      x.fillStyle = "#0b1224"; x.fillRect(0, 0, W, H);
      if (img) {
        const k = Math.max(W / img.width, H / img.height);
        const w = img.width * k, h = img.height * k;
        x.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
      } else {
        x.strokeStyle = "rgba(127,176,255,.12)";
        for (let g = 0; g < W; g += 28) { x.beginPath(); x.moveTo(g, 0); x.lineTo(g, H); x.stroke(); }
        for (let g = 0; g < H; g += 28) { x.beginPath(); x.moveTo(0, g); x.lineTo(W, g); x.stroke(); }
      }
      const gr = x.createLinearGradient(0, H * 0.45, 0, H);
      gr.addColorStop(0, "rgba(3,6,14,0)"); gr.addColorStop(1, "rgba(3,6,14,.92)");
      x.fillStyle = gr; x.fillRect(0, 0, W, H);
      x.fillStyle = "#7fb0ff"; x.font = "500 20px 'JetBrains Mono', monospace";
      x.fillText(String(i + 1).padStart(2, "0") + "  ·  " + String(p.kategori || "").toLocaleUpperCase("tr"), 30, H - 86);
      x.fillStyle = "#ffffff"; x.font = "800 38px Archivo, sans-serif";
      let t = String(p.baslik).toLocaleUpperCase("tr");
      while (x.measureText(t).width > W - 60 && t.length > 4) t = t.slice(0, -2);
      x.fillText(t === String(p.baslik).toLocaleUpperCase("tr") ? t : t + "…", 30, H - 38);
      x.restore();
      x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 2; roundRect(x, 1, 1, W - 2, H - 2, 34); x.stroke();
      const tx = new THREE.CanvasTexture(c);
      tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
      return tx;
    }

    const cards = [];
    projects.forEach((p, i) => {
      const a = (i / n) * Math.PI * 2;
      const pivot = new THREE.Group();
      pivot.rotation.y = a;
      ring.add(pivot);

      const holder = new THREE.Group();
      holder.position.z = R;
      // kartları hafifçe yukarı-aşağı dağıt
      holder.position.y = Math.sin(i * 2.1) * 0.35;
      pivot.add(holder);

      const mat = new THREE.MeshBasicMaterial({ map: cardTexture(p, i, null), side: THREE.FrontSide, alphaTest: 0.5, toneMapped: false });
      const front = new THREE.Mesh(cardGeo, mat);
      front.userData = { i };
      const back = new THREE.Mesh(cardGeo, backMat);
      const frame = new THREE.Mesh(frameGeo, frameMat.clone());
      frame.position.z = -0.02;
      holder.add(frame, front, back);
      cards.push({ p, i, pivot, holder, front, frame, hover: 0 });

      if (p.kapak) {
        const im = new Image();
        im.crossOrigin = "anonymous";
        manager.itemStart(p.kapak);
        im.onload = () => { mat.map.dispose(); mat.map = cardTexture(p, i, im); mat.needsUpdate = true; manager.itemEnd(p.kapak); };
        im.onerror = () => manager.itemEnd(p.kapak);
        im.src = /^https?:/.test(p.kapak) ? p.kapak : encodeURI(p.kapak);
      }
    });

    /* ---------- Etkileşim ---------- */
    let spin = 0, vel = 0, dragging = false, lastX = 0, downX = 0, downY = 0, hovered = -1, pointerIn = false;
    const AUTO = 0.06; // otomatik dönüş hızı (rad/sn)
    const ray = new THREE.Raycaster(), m = new THREE.Vector2();
    const fronts = cards.map((c) => c.front);

    function pick(e) {
      const r = canvas.getBoundingClientRect();
      m.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(m, camera);
      const hits = ray.intersectObjects([earth, ...fronts], false);
      return hits.length && hits[0].object !== earth ? hits[0].object.userData.i : -1;
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true; lastX = downX = e.clientX; downY = e.clientY;
      if (e.pointerType === "mouse") canvas.setPointerCapture(e.pointerId);
    });
    addEventListener("pointerup", (e) => {
      if (!dragging) return;
      dragging = false;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
        const i = pick(e);
        if (i >= 0) window.openProject(cards[i].p.id);
      }
    });
    canvas.addEventListener("pointermove", (e) => {
      pointerIn = true;
      if (dragging) {
        const dx = e.clientX - lastX; lastX = e.clientX;
        vel = dx * 0.0042;
        spin += vel;
      }
      const i = dragging ? -1 : pick(e);
      if (i !== hovered) {
        hovered = i;
        canvas.style.cursor = i >= 0 ? "pointer" : "";
        if (i >= 0) {
          document.getElementById("orbitTipMeta").textContent = `${String(i + 1).padStart(2, "0")} · ${cards[i].p.kategori} · ${cards[i].p.yil}`;
          document.getElementById("orbitTipTitle").textContent = cards[i].p.baslik;
        }
        tip.hidden = i < 0;
      }
      if (i >= 0) { tip.style.left = e.clientX + "px"; tip.style.top = e.clientY + "px"; }
    });
    canvas.addEventListener("pointerleave", () => { pointerIn = false; hovered = -1; tip.hidden = true; canvas.style.cursor = ""; });

    // Fare ile hafif kamera kayması (paralaks)
    let mx = 0, my = 0;
    hero.addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });

    /* ---------- Boyut ---------- */
    let wide = true;
    function resize() {
      const w = hero.clientWidth, h = hero.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      wide = w > 900;
      camera.fov = w < 640 ? 58 : w < 900 ? 46 : 36;
      camZ = w < 640 ? 25 : w < 900 ? 23 : 21;
      // geniş ekranda dünyayı biraz sağa al, sol tarafta yazıya yer kalsın
      if (wide) camera.setViewOffset(w, h, -w * 0.17, 0, w, h); else camera.clearViewOffset();
      camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(hero);
    resize();

    let visible = true;
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0.02 }).observe(hero);

    /* ---------- Döngü ---------- */
    const clock = new THREE.Clock();
    let intro = 0;
    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!visible || document.hidden) return;
      const t = clock.elapsedTime;
      intro = Math.min(1, intro + dt / 2.4);
      const ei = 1 - Math.pow(1 - intro, 3);

      earth.rotation.y += dt * 0.05;
      clouds.rotation.y += dt * 0.065;
      stars.rotation.y += dt * 0.004;

      if (!dragging) {
        vel *= 0.94;
        const auto = hovered >= 0 ? 0 : AUTO * dt;
        spin += vel + auto;
      }
      ring.rotation.y = spin + (1 - ei) * -1.4;
      ring.scale.setScalar(0.7 + 0.3 * ei);

      cards.forEach((c) => {
        c.hover += ((c.i === hovered ? 1 : 0) - c.hover) * 0.15;
        const s = 1 + c.hover * 0.08;
        c.holder.scale.setScalar(s);
        c.holder.position.y = Math.sin(c.i * 2.1) * 0.35 + Math.sin(t * 0.8 + c.i) * 0.06 + c.hover * 0.15;
        c.front.material.color.setScalar(1 + c.hover * 0.25);
        c.frame.material.opacity = 0.22 + c.hover * 0.6;
      });

      const cx = mx * 1.4, cy = camY - my * 1.0;
      camera.position.x += (cx - camera.position.x) * 0.04;
      camera.position.y += (cy - camera.position.y) * 0.04;
      camera.position.z = camZ + (1 - ei) * 8;
      camera.lookAt(0, LOOK_Y, 0);
      renderer.render(scene, camera);
    });

    window.Globe = { scene, camera, ring, cards };
  }
})();
