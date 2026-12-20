/* =========================================================
   Skill Vault - 3D hero scene (Three.js, loaded from a CDN)
   ---------------------------------------------------------
   Safe by design: every step is wrapped so that if Three.js
   cannot load, WebGL is missing, or anything throws, the page
   keeps working and the CSS gradient in the hero stays visible.

   Optional tweaks (edit the SETTINGS below):
   - THREE_URL   : CDN address of Three.js
   - colors      : neon colors of the objects
   ========================================================= */
(function () {
  "use strict";

  var SETTINGS = {
    THREE_URL: "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
    LOAD_TIMEOUT_MS: 8000,
    colors: [0x2f7bff, 0x8b5cf6, 0x22e0ff, 0xff4fd8]
  };

  var canvas = document.getElementById("scene");
  var hero = document.getElementById("hero");
  if (!canvas || !hero) return;

  /* ---------- Decide whether to run 3D at all ---------- */
  var nav = navigator;
  var conn = nav.connection || nav.mozConnection || nav.webkitConnection || {};
  var slowNet = conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || "");
  if (slowNet) return; // very slow internet or Data Saver: skip the 600 KB download

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Low-end phone detection (any one of these is enough)
  var lowEnd =
    (nav.deviceMemory && nav.deviceMemory <= 2) ||
    (nav.hardwareConcurrency && nav.hardwareConcurrency <= 4) ||
    (conn.effectiveType === "3g") ||
    Math.min(screen.width, screen.height) <= 400;

  /* ---------- Load Three.js with a timeout ---------- */
  function loadThree(done) {
    if (window.THREE) { done(true); return; }
    var finished = false;
    var s = document.createElement("script");
    var timer = setTimeout(function () { finish(false); }, SETTINGS.LOAD_TIMEOUT_MS);
    function finish(ok) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      done(ok && !!window.THREE);
    }
    s.src = SETTINGS.THREE_URL;
    s.async = true;
    s.onload = function () { finish(true); };
    s.onerror = function () { finish(false); };
    document.head.appendChild(s);
  }

  // Start after the page itself has loaded, so text and products show first.
  function start() {
    loadThree(function (ok) {
      if (!ok) return;
      try { init(); } catch (e) { fallback(e); }
    });
  }
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);

  function fallback(err) {
    if (window.console && console.warn) console.warn("3D scene disabled:", err);
    canvas.classList.remove("is-ready"); // gradient background remains
  }

  /* ---------- Scene ---------- */
  function init() {
    var THREE = window.THREE;

    var renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: !lowEnd,
      alpha: true,
      powerPreference: "low-power"
    });
    var maxDpr = lowEnd ? 1 : 1.75;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setClearColor(0x000000, 0);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 10;

    // Lights
    scene.add(new THREE.AmbientLight(0x6670aa, 0.9));
    var l1 = new THREE.PointLight(0x22e0ff, 1.4, 40); l1.position.set(-6, 4, 6); scene.add(l1);
    var l2 = new THREE.PointLight(0x8b5cf6, 1.4, 40); l2.position.set(6, -3, 6); scene.add(l2);

    var group = new THREE.Group();
    scene.add(group);

    var Mat = lowEnd ? THREE.MeshLambertMaterial : THREE.MeshStandardMaterial;
    var floaters = [];

    function glowMat(color) {
      var o = { color: color, emissive: color, emissiveIntensity: 0.55 };
      if (!lowEnd) { o.metalness = 0.3; o.roughness = 0.35; }
      return new Mat(o);
    }
    function addFloater(mesh, x, y, z, speed) {
      mesh.position.set(x, y, z);
      mesh.userData = {
        baseY: y, bob: Math.random() * 6.28,
        spin: new THREE.Vector3(
          (Math.random() - 0.5) * speed, (Math.random() * 0.6 + 0.3) * speed, (Math.random() - 0.5) * speed * 0.5)
      };
      group.add(mesh);
      floaters.push(mesh);
    }
    function pick(i) { return SETTINGS.colors[i % SETTINGS.colors.length]; }

    // Glowing books (box + neon outline)
    var bookGeo = new THREE.BoxGeometry(1.3, 1.8, 0.35);
    var bookEdges = new THREE.EdgesGeometry(bookGeo);
    function makeBook(color) {
      var m = new THREE.Mesh(bookGeo, glowMat(color));
      m.add(new THREE.LineSegments(bookEdges, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 })));
      return m;
    }
    // Crystals
    var crystalGeo = new THREE.OctahedronGeometry(0.9, 0);
    // Wireframe shape
    var icoGeo = new THREE.IcosahedronGeometry(1.1, lowEnd ? 0 : 1);
    // Torus knot (a bit heavy, so only on normal phones)
    var knotGeo = new THREE.TorusKnotGeometry(0.7, 0.22, lowEnd ? 40 : 80, 8);

    // Positions are spread around; the group is shifted per screen shape in resize()
    addFloater(makeBook(pick(0)), -3.4, 1.6, -1, 0.5);
    addFloater(makeBook(pick(1)), 3.0, -1.4, 0, 0.45);
    addFloater(new THREE.Mesh(crystalGeo, glowMat(pick(2))), 1.2, 2.6, -2, 0.7);
    addFloater(new THREE.Mesh(crystalGeo, glowMat(pick(3))), -1.8, -2.4, 0.5, 0.6);
    if (!lowEnd) {
      addFloater(makeBook(pick(2)), -0.2, 0.2, -4, 0.35);
      addFloater(new THREE.Mesh(knotGeo, glowMat(pick(1))), 4.4, 2.2, -2, 0.5);
      var wire = new THREE.Mesh(icoGeo, new THREE.MeshBasicMaterial({ color: pick(0), wireframe: true, transparent: true, opacity: 0.6 }));
      addFloater(wire, -4.6, -1.2, -2.5, 0.4);
      var wire2 = new THREE.Mesh(icoGeo, new THREE.MeshBasicMaterial({ color: pick(2), wireframe: true, transparent: true, opacity: 0.5 }));
      wire2.scale.setScalar(0.7);
      addFloater(wire2, 2.2, -3.2, -1.5, 0.55);
    } else {
      var wireLow = new THREE.Mesh(icoGeo, new THREE.MeshBasicMaterial({ color: pick(0), wireframe: true, transparent: true, opacity: 0.6 }));
      addFloater(wireLow, 4.2, 2.0, -2, 0.4);
    }

    // Drifting particles
    var COUNT = lowEnd ? 120 : 500;
    var pos = new Float32Array(COUNT * 3);
    for (var i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    var particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
      color: 0x9fd8ff, size: lowEnd ? 0.07 : 0.05, transparent: true, opacity: 0.8, depthWrite: false
    }));
    scene.add(particles);

    /* ---------- Sizing ---------- */
    var width = 0, height = 0;
    function resize() {
      var w = hero.clientWidth, h = hero.clientHeight;
      if (!w || !h || (w === width && h === height)) return;
      width = w; height = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      var wide = camera.aspect > 1;
      // Desktop: objects sit to the right of the text. Phone: above/behind the text.
      group.position.set(wide ? 4.0 : 0, wide ? 0 : 3.3, 0);
      group.scale.setScalar(wide ? 0.8 : 0.55);
    }
    resize();
    var rT;
    window.addEventListener("resize", function () { clearTimeout(rT); rT = setTimeout(resize, 120); });
    window.addEventListener("orientationchange", function () { setTimeout(resize, 250); });

    /* ---------- Input: mouse, finger and device tilt ---------- */
    var target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    var lastPointer = 0;
    function setFromPoint(cx, cy) {
      target.x = (cx / window.innerWidth) * 2 - 1;
      target.y = (cy / window.innerHeight) * 2 - 1;
      lastPointer = Date.now();
    }
    if (!reduceMotion) {
      window.addEventListener("pointermove", function (e) { setFromPoint(e.clientX, e.clientY); }, { passive: true });
      window.addEventListener("touchmove", function (e) {
        if (e.touches && e.touches[0]) setFromPoint(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      // Tilt (Android and most browsers; iOS needs a permission prompt, so we skip it there)
      if ("DeviceOrientationEvent" in window && typeof window.DeviceOrientationEvent.requestPermission !== "function") {
        window.addEventListener("deviceorientation", function (e) {
          if (Date.now() - lastPointer < 2500) return; // a finger/mouse is in control
          if (e.gamma == null || e.beta == null) return;
          target.x = Math.max(-1, Math.min(1, e.gamma / 30));
          target.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
        }, { passive: true });
      }
    }

    /* ---------- Animation loop ---------- */
    var running = false, rafId = 0, last = 0;
    var heroVisible = true, slowFrames = 0, frames = 0, degraded = false;

    function frame(now) {
      rafId = requestAnimationFrame(frame);
      var dt = Math.min((now - last) / 1000 || 0.016, 0.1);
      last = now;

      cur.x += (target.x - cur.x) * 0.05;
      cur.y += (target.y - cur.y) * 0.05;

      var t = now / 1000;
      for (var i = 0; i < floaters.length; i++) {
        var m = floaters[i], d = m.userData;
        m.rotation.x += d.spin.x * dt;
        m.rotation.y += d.spin.y * dt;
        m.rotation.z += d.spin.z * dt;
        m.position.y = d.baseY + Math.sin(t * 0.8 + d.bob) * 0.35;
      }
      particles.rotation.y += dt * 0.02;
      particles.position.y = Math.sin(t * 0.2) * 0.3;

      // gentle parallax toward the pointer / finger / tilt
      camera.position.x = cur.x * 1.2;
      camera.position.y = -cur.y * 0.8;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      // If the phone is struggling, lower the quality once.
      if (!degraded && ++frames > 30) {
        if (dt > 0.045) slowFrames++;
        if (frames > 120) {
          if (slowFrames > 40) {
            degraded = true;
            renderer.setPixelRatio(1);
            renderer.setSize(width, height, false);
            pGeo.setDrawRange(0, Math.floor(COUNT / 3));
          }
          frames = 0; slowFrames = 0;
          if (degraded === false) { /* keep checking */ }
        }
      }
    }
    function play() {
      if (running || reduceMotion || document.hidden || !heroVisible) return;
      running = true; last = performance.now();
      rafId = requestAnimationFrame(frame);
    }
    function pause() {
      running = false;
      cancelAnimationFrame(rafId);
    }

    // Pause when the tab is hidden
    document.addEventListener("visibilitychange", function () { document.hidden ? pause() : play(); });
    // Pause when the hero is scrolled out of view (saves battery)
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        heroVisible ? play() : pause();
      }, { threshold: 0 }).observe(hero);
    }
    // If the graphics context is lost, go back to the gradient
    canvas.addEventListener("webglcontextlost", function (e) {
      e.preventDefault(); pause(); fallback("context lost");
    });
    canvas.addEventListener("webglcontextrestored", function () {
      canvas.classList.add("is-ready"); play();
    });

    // First frame, then fade the canvas in over the gradient
    renderer.render(scene, camera);
    canvas.classList.add("is-ready");
    play(); // with reduced motion this stays a calm still image
  }
})();
