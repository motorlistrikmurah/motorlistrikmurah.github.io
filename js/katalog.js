(function () {
  var WA = "https://wa.me/6282225752556";
  var IMG = "assets/img/katalog/";

  var MODELS = [
    { id: "n3", brand: "alva", brandLabel: "ALVA", name: "ALVA N3 Next Gen", sim: "ALVA N3 NEXT GEN", otr: 18750000,
      img: "n3-hitam", colors: [{ label: "Shadow Black", img: "n3-hitam", dot: "#1c1d21" }, { label: "Glacier White", img: "n3-putih", dot: "#f2f4f6" }, { label: "Moonlight", img: "n3-moonlight", dot: "#b4b7be" }, { label: "Butterscotch Beige", img: "n3-butterscotch", dot: "#e6dcb4" }],
      speed: "80 km/jam", range: "140 km", power: "4,5 kW", battery: "3,3 kWh" },
    { id: "cervo-x-sewa", brand: "alva", brandLabel: "ALVA", name: "ALVA Cervo X Sewa Baterai", sim: "ALVA CERVO X (SEWA BATERAI)", otr: 33150000,
      img: "cervo-x", colors: [{ label: "Rocket Red", img: "cervo-x", dot: "#d8232a" }, { label: "Shadow Black", img: "cervo-x-shadow-black", dot: "#1c1d21" }, { label: "Glacier White", img: "cervo-x-glacier-white", dot: "#f2f4f6" }, { label: "Moonlight", img: "cervo-x-moonlight", dot: "#b4b7be" }],
      speed: "103 km/jam", range: "125 km", power: "9,8 kW", battery: "3,3 kWh" },
    { id: "cervo-x-beli", brand: "alva", brandLabel: "ALVA", name: "ALVA Cervo X Beli Baterai", sim: "ALVA CERVO X (BELI BATERAI)", otr: 43650000,
      img: "cervo-x", colors: [{ label: "Rocket Red", img: "cervo-x", dot: "#d8232a" }, { label: "Shadow Black", img: "cervo-x-shadow-black", dot: "#1c1d21" }, { label: "Glacier White", img: "cervo-x-glacier-white", dot: "#f2f4f6" }, { label: "Moonlight", img: "cervo-x-moonlight", dot: "#b4b7be" }],
      speed: "103 km/jam", range: "125 km", power: "9,8 kW", battery: "3,3 kWh" },
    { id: "cervo-q", brand: "alva", brandLabel: "ALVA", name: "ALVA Cervo Q Beli Baterai", sim: "ALVA CERVO Q (BELI BATERAI)", otr: 49750000,
      img: "cervo-q", colors: [{ label: "Viridian Green", img: "cervo-q", dot: "#40a184" }, { label: "Supernova Black White Accent", img: "cervo-q-supernova-black", dot: "#1c1d21" }, { label: "Halo White Black Accent", img: "cervo-q-halo-white", dot: "#f2f4f6" }, { label: "Moonlight", img: "cervo-q-moonlight", dot: "#b4b7be" }],
      speed: "103 km/jam", range: "125 km", power: "9,8 kW", battery: "2 × 1,8 kWh" },
    { id: "one-xp", brand: "alva", brandLabel: "ALVA", name: "ALVA One XP Beli Baterai", sim: "ALVA ONE XP (BELI BATERAI)", otr: 46750000,
      img: "one-xp", colors: [{ label: "Casual Blue", img: "one-xp", dot: "#2a3264" }, { label: "Edgy Turquoise", img: "one-xp-edgy-turquoise", dot: "#2fc4dc" }, { label: "Halo White", img: "one-xp-halo-white", dot: "#f2f4f6" }, { label: "Indie Red", img: "one-xp-indie-red", dot: "#c8202f" }, { label: "Supernova Black", img: "one-xp-supernova-black", dot: "#1c1d21" }],
      speed: "90 km/jam", range: "s.d. 140 km", power: "4 kW", battery: "2,7 kWh / baterai" },
    { id: "gt20", brand: "yadea", brandLabel: "Yadea", name: "Yadea GT 20", sim: "YADEA GT 20", otr: 15500000,
      img: "gt20", colors: [{ label: "Merah", img: "gt20", dot: "#ce0002" }, { label: "Biru", img: "gt20-biru", dot: "#194792" }, { label: "Putih", img: "gt20-putih", dot: "#f1f1f1" }, { label: "Abu-abu", img: "gt20-abu", dot: "#767676" }, { label: "Hitam", img: "gt20-hitam", dot: "#232323" }],
      speed: "51 km/jam", range: "80 km", power: "1.500 W", battery: "Graphene 72V 23Ah" },
    { id: "rs20", brand: "yadea", brandLabel: "Yadea", name: "Yadea RS 20", sim: "YADEA RS 20", otr: 17950000,
      img: "rs20", colors: [{ label: "Krem", img: "rs20", dot: "#cbcbb3" }, { label: "Hitam", img: "rs20-hitam", dot: "#313232" }, { label: "Abu-abu", img: "rs20-abu", dot: "#afa3a0" }, { label: "Putih", img: "rs20-putih", dot: "#f2f2f1" }],
      speed: "51 km/jam", range: "80 km", power: "1.200 W", battery: "Graphene 72V 23Ah" },
    { id: "gt80", brand: "yadea", brandLabel: "Yadea", name: "Yadea GT-80", sim: "YADEA GT-80", otr: 31000000,
      img: "gt80-hitam", colors: [{ label: "Glossy Black", img: "gt80-hitam", dot: "#15171c" }, { label: "Electric Red", img: "gt80-merah", dot: "#f1374a" }, { label: "Royal Blue", img: "gt80-biru", dot: "#4f83fd" }, { label: "Solo Gray", img: "gt80-solo-gray", dot: "#c5c9d2" }],
      speed: "90 km/jam", range: "120 km", power: "3.000 W", battery: "Lithium 72V 80Ah" },
    { id: "fox-200", brand: "polytron", brandLabel: "Polytron", name: "Polytron Fox 200", sim: "POLYTRON FOX 200", otr: 13600000,
      img: "fox-200", colors: [{ label: "Velora Black", img: "fox-200", dot: "#1c1d21" }, { label: "Milky White", img: "fox-200-putih", dot: "#f2f2f2" }, { label: "Lunara Grey", img: "fox-200-abu", dot: "#8a8f98" }],
      speed: "70 km/jam", range: "85 km", power: "1.500 W", battery: "1,94 kWh" },
    { id: "fox-350", brand: "polytron", brandLabel: "Polytron", name: "Polytron Fox 350", sim: "POLYTRON FOX 350", otr: 17950000,
      img: "fox-350", colors: [{ label: "White Hustle", img: "fox-350", dot: "#f6f6f6" }, { label: "Red Rush", img: "fox-350-merah", dot: "#b20118" }, { label: "Green Flux", img: "fox-350-hijau", dot: "#1f7a6e" }, { label: "Gray Warrior", img: "fox-350-abu", dot: "#636362" }],
      speed: "95 km/jam", range: "130 km", power: "3.000 W", battery: "3,75 kWh" },
    { id: "fox-500", brand: "polytron", brandLabel: "Polytron", name: "Polytron Fox 500", sim: "POLYTRON FOX 500", otr: 42400000,
      img: "fox-500", colors: [{ label: "Valiant White", img: "fox-500", dot: "#f2f2f2" }, { label: "Emerald Green", img: "fox-500-hijau", dot: "#1f8a5a" }],
      speed: "130 km/jam", range: "130 km", power: "5.000 W", battery: "3,89 kWh" },
    { id: "evo", brand: "vinfast", brandLabel: "VinFast", name: "VinFast EVO", sim: "VINFAST EVO", otr: 19845000, indent: true,
      img: "evo-white", colors: [{ label: "Putih", img: "evo-white", dot: "#f2f2f2" }, { label: "Hitam", img: "evo-black-matt", dot: "#1c1d21" }, { label: "Merah", img: "evo-red", dot: "#d62828" }, { label: "Olive", img: "evo-olive", dot: "#6b7a4a" }],
      speed: "80 km/jam", range: "150 km", power: "5.200 W", battery: "2 × 1,5 kWh" },
    { id: "feliz", brand: "vinfast", brandLabel: "VinFast", name: "VinFast Feliz II", sim: "VINFAST FELIZ II", otr: 20845000, indent: true,
      img: "feliz-white", colors: [{ label: "Putih", img: "feliz-white", dot: "#f2f2f2" }, { label: "Hitam", img: "feliz-black", dot: "#15171c" }, { label: "Merah", img: "feliz-red", dot: "#d62828" }, { label: "Olive", img: "feliz-olive", dot: "#6b7a4a" }],
      speed: "90 km/jam", range: "145 km", power: "5.200 W", battery: "2 × 1,5 kWh" },
    { id: "viper", brand: "vinfast", brandLabel: "VinFast", name: "VinFast Viper", sim: "VINFAST VIPER", otr: 24445000, indent: true,
      img: "viper-white", colors: [{ label: "Putih", img: "viper-white", dot: "#f2f2f2" }, { label: "Hitam Doff", img: "viper-matte-black", dot: "#15171c" }, { label: "Abu", img: "viper-grey", dot: "#8a8f98" }, { label: "Merah Hitam", img: "viper-red-black", dot: "#a32020" }, { label: "Beige Hitam", img: "viper-beige-black", dot: "#cdbb9a" }],
      speed: "90 km/jam", range: "145 km", power: "5.200 W", battery: "2 × 1,5 kWh" }
  ];

  var ICON = {
    speed: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="7"/><path d="M12 13l3.5-3.5M8 6h8"/></svg>',
    range: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16c2-6 14-6 16 0"/><path d="M12 16V9"/><circle cx="12" cy="16" r="1.4"/></svg>',
    power: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3L6 13h5l-1 8 8-12h-5l0-6z"/></svg>',
    battery: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8" width="14" height="9" rx="1.5"/><path d="M18 11h2v3h-2M7 11v3M10 11v3"/></svg>'
  };

  var grid = document.getElementById("poster-grid");
  var cf = document.getElementById("coverflow");
  var stage = document.getElementById("cf-stage");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".gal-tab"));
  if (!grid || !cf || !stage || !tabs.length) return;

  var panel = document.getElementById("gal-panel");
  var dots = document.getElementById("cf-dots");
  var ambA = document.getElementById("cf-amb-a");
  var ambB = document.getElementById("cf-amb-b");
  var toggle = document.getElementById("cf-toggle");
  var toggleLabel = document.getElementById("cf-toggle-label");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var currentImg = {};   // model id -> current image key
  var brand = "semua";
  var list = [];
  var active = 0;
  var cards = [];
  var playing = !reduceMotion;
  var timer = null;
  var ambFront = ambA;
  var ambBack = ambB;

  function rp(n) { return "Rp " + Number(n).toLocaleString("id-ID"); }
  function imgOf(m) { return IMG + (currentImg[m.id] || m.img) + ".jpg"; }
  function statusOf(m) { return m.indent ? "INDENT — KREDIVO & SHOPEE PAYLATER" : "READY STOCK"; }

  /* ---------- Poster grid (Semua Unit) ---------- */
  var VIDEO_FOR = { "n3": "alva-n3", "gt80": "yadea-gt80" };
  MODELS.forEach(function (m) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "poster";
    btn.setAttribute("data-id", m.id);
    btn.setAttribute("aria-label", m.name + ", " + m.brandLabel + ", OTR " + rp(m.otr) + ". Buka di tab " + m.brandLabel);
    btn.innerHTML =
      '<img src="' + imgOf(m) + '" alt="' + m.name + '" width="720" height="960" loading="lazy" decoding="async">' +
      '<span class="poster-tag">' + m.brandLabel + '</span>' +
      '<span class="poster-info">' +
        '<span class="poster-brand">' + m.brandLabel + '</span>' +
        '<span class="poster-name">' + m.name + '</span>' +
        '<span class="poster-otr">OTR ' + rp(m.otr) + '</span>' +
        (m.colors && m.colors.length > 1 ? '<span class="poster-colors" aria-label="Pilihan warna: ' + m.colors.map(function (c) { return c.label; }).join(", ") + '">' +
          m.colors.map(function (c) { return '<i class="dot" style="background:' + c.dot + '" title="' + c.label + '"></i>'; }).join("") +
          '<small>' + m.colors.length + ' warna</small></span>' : '') +
      '</span>';
    btn.addEventListener("click", function () { openBrand(m.brand, m.id, true); });
    if (VIDEO_FOR[m.id]) {
      var cell = document.createElement("div");
      cell.className = "poster-cell";
      cell.appendChild(btn);
      var watch = document.createElement("button");
      watch.type = "button";
      watch.className = "poster-video-btn";
      watch.setAttribute("data-video-model", VIDEO_FOR[m.id]);
      watch.textContent = "▶ Tonton Video";
      watch.addEventListener("click", function () {
        if (window.HFVideoGallery) window.HFVideoGallery.show(VIDEO_FOR[m.id]);
      });
      cell.appendChild(watch);
      grid.appendChild(cell);
    } else {
      grid.appendChild(btn);
    }
  });

  /* ---------- Tabs ---------- */
  function setTabs(key) {
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-gal") === key;
      t.classList.toggle("is-on", on);
      t.setAttribute("aria-selected", String(on));
      if (on && panel) panel.setAttribute("aria-labelledby", t.id);
    });
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      var key = t.getAttribute("data-gal");
      if (key === "semua") showAll();
      else openBrand(key, null, false);
    });
  });

  function showAll() {
    brand = "semua";
    stopAuto();
    setTabs("semua");
    cf.hidden = true;
    grid.hidden = false;
    // refresh poster images if color changed in carousel
    MODELS.forEach(function (m) {
      var img = grid.querySelector('[data-id="' + m.id + '"] img');
      if (img && img.getAttribute("src") !== imgOf(m)) img.src = imgOf(m);
    });
  }

  function openBrand(key, modelId, scroll) {
    brand = key;
    setTabs(key);
    grid.hidden = true;
    cf.hidden = false;
    list = MODELS.filter(function (m) { return m.brand === key; });
    active = 0;
    if (modelId) {
      list.forEach(function (m, i) { if (m.id === modelId) active = i; });
    }
    buildStage();
    layout(false);
    updateDetail();
    startAuto();
    if (scroll) {
      var top = document.getElementById("katalog");
      if (top) top.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }

  /* ---------- Cover-flow ---------- */
  function buildStage() {
    stage.innerHTML = "";
    dots.innerHTML = "";
    cards = list.map(function (m, i) {
      var c = document.createElement("button");
      c.type = "button";
      c.className = "cf-card";
      c.setAttribute("data-i", String(i));
      c.innerHTML = '<img src="' + imgOf(m) + '" alt="' + m.name + '" width="720" height="960" draggable="false" decoding="async">';
      c.addEventListener("click", function () {
        if (dragMoved) return;
        if (i !== active) { go(i); restartAuto(); }
      });
      stage.appendChild(c);

      var d = document.createElement("button");
      d.type = "button";
      d.className = "cf-dot";
      d.setAttribute("role", "tab");
      d.setAttribute("aria-label", m.name);
      d.addEventListener("click", function () { go(i); restartAuto(); });
      dots.appendChild(d);
      return c;
    });
  }

  function offset(i) {
    var n = list.length;
    var d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  }

  function layout(animate) {
    var w = cards.length ? cards[0].offsetWidth : 240;
    cards.forEach(function (c, i) {
      var d = offset(i);
      var ad = Math.abs(d);
      var tx, sc, ry, op, z;
      if (d === 0) { tx = 0; sc = 1; ry = 0; op = 1; z = 30; }
      else {
        var dir = d > 0 ? 1 : -1;
        tx = dir * (w * 0.62 + (ad - 1) * w * 0.42);
        sc = Math.max(0.5, 0.74 - (ad - 1) * 0.1);
        ry = -dir * 38;
        op = ad === 1 ? 0.62 : Math.max(0.12, 0.38 - (ad - 2) * 0.14);
        z = 20 - ad;
      }
      if (list.length <= 3 && ad > 1) op = 0;
      c.style.transition = animate === false || reduceMotion ? "none" : "";
      c.style.transform = "translate(-50%, -50%) translateX(" + tx.toFixed(1) + "px) translateZ(" + (d === 0 ? 60 : -80) + "px) rotateY(" + ry + "deg) scale(" + sc + ")";
      c.style.opacity = String(op);
      c.style.zIndex = String(z);
      c.style.pointerEvents = op < 0.1 ? "none" : "auto";
      c.classList.toggle("is-center", d === 0);
      c.setAttribute("aria-hidden", d === 0 ? "false" : "true");
      c.tabIndex = d === 0 ? 0 : -1;
      c.setAttribute("aria-label", list[i].name + (d === 0 ? " (sedang ditampilkan)" : ", tampilkan"));
    });
    Array.prototype.forEach.call(dots.children, function (d, i) {
      d.classList.toggle("is-on", i === active);
      d.setAttribute("aria-selected", String(i === active));
    });
  }

  function setAmbient(src) {
    var url = 'url("' + src + '")';
    if (ambFront.style.backgroundImage === url) return;
    ambBack.style.backgroundImage = url;
    ambBack.classList.add("is-on");
    ambFront.classList.remove("is-on");
    var t = ambFront; ambFront = ambBack; ambBack = t;
  }

  function go(i) {
    var n = list.length;
    active = ((i % n) + n) % n;
    layout(true);
    updateDetail();
  }
  function next() { go(active + 1); }
  function prev() { go(active - 1); }

  /* ---------- Detail panel ---------- */
  var elBrand = document.getElementById("cf-brand");
  var elStatus = document.getElementById("cf-status");
  var elName = document.getElementById("cf-name");
  var elOtr = document.getElementById("cf-otr");
  var elSpecs = document.getElementById("cf-specs");
  var elColors = document.getElementById("cf-colors");
  var elSwatches = document.getElementById("cf-swatches");
  var elColorLabel = document.getElementById("cf-color-label");
  var elNote = document.getElementById("cf-note");
  var elWa = document.getElementById("cf-wa");
  var elSim = document.getElementById("cf-sim");

  function badge(icon, value, label) {
    return '<span class="spec-badge">' + ICON[icon] + '<span><b>' + value + '</b><small>' + label + '</small></span></span>';
  }

  function updateDetail() {
    var m = list[active];
    if (!m) return;
    elBrand.textContent = m.brandLabel;
    elStatus.textContent = statusOf(m);
    elStatus.classList.toggle("is-indent", !!m.indent);
    elName.textContent = m.name;
    elOtr.textContent = rp(m.otr);
    elSpecs.innerHTML =
      badge("speed", m.speed, "Top Speed") +
      badge("range", m.range, "Jarak Tempuh") +
      badge("power", m.power, "Daya Motor") +
      badge("battery", m.battery, "Baterai");
    elNote.hidden = !m.indent;

    if (m.indent) {
      elWa.textContent = "Tanya WA Info Indent";
      elWa.href = WA + "?text=" + encodeURIComponent("Halo HF Autobike, saya ingin info inden " + m.name + ".");
    } else {
      elWa.textContent = "Tanya WA";
      elWa.href = WA + "?text=" + encodeURIComponent("Halo HF Autobike, saya ingin bertanya tentang " + m.name + ".");
    }
    elSim.textContent = "Simulasi Kredit";

    var videoBtn = document.getElementById("cf-video");
    if (videoBtn) {
      var videoKey = VIDEO_FOR[m.id];
      videoBtn.hidden = !videoKey;
      videoBtn.setAttribute("data-video-model", videoKey || "");
    }

    // colors
    elSwatches.innerHTML = "";
    if (m.colors && m.colors.length > 1) {
      elColors.hidden = false;
      var cur = currentImg[m.id] || m.img;
      m.colors.forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "swatch" + (c.img === cur ? " is-on" : "");
        b.setAttribute("aria-pressed", String(c.img === cur));
        b.innerHTML = '<i class="dot" style="background:' + c.dot + '"></i>' + c.label;
        if (c.img === cur) elColorLabel.textContent = c.label;
        b.addEventListener("click", function () {
          currentImg[m.id] = c.img;
          var card = cards[active];
          if (card) card.querySelector("img").src = imgOf(m);
          setAmbient(imgOf(m));
          updateDetail();
        });
        elSwatches.appendChild(b);
      });
    } else {
      elColors.hidden = true;
    }
    setAmbient(imgOf(m));
  }

  elSim.addEventListener("click", function (e) {
    e.preventDefault();
    var m = list[active];
    var sel = document.getElementById("sim-model");
    if (sel && m) {
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].textContent.trim() === m.sim) {
          sel.value = sel.options[i].value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
          break;
        }
      }
    }
    var target = document.getElementById("simulasi") || document.getElementById("pricelist");
    if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });

  /* ---------- Autoplay ---------- */
  function startAuto() {
    stopAuto();
    if (!playing || cf.hidden || list.length < 2) return;
    timer = setInterval(next, 3800);
  }
  function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }
  function restartAuto() { if (playing) startAuto(); }
  function syncToggle() {
    toggle.classList.toggle("is-paused", !playing);
    toggle.setAttribute("aria-pressed", String(!playing));
    toggleLabel.textContent = playing ? "Pause" : "Play";
  }
  toggle.addEventListener("click", function () {
    playing = !playing;
    syncToggle();
    if (playing) startAuto(); else stopAuto();
  });
  syncToggle();

  document.getElementById("cf-next").addEventListener("click", function () { next(); restartAuto(); });
  document.getElementById("cf-prev").addEventListener("click", function () { prev(); restartAuto(); });

  stage.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { next(); restartAuto(); e.preventDefault(); }
    if (e.key === "ArrowLeft") { prev(); restartAuto(); e.preventDefault(); }
  });

  // pause while pointer is over the stage (desktop)
  stage.addEventListener("mouseenter", stopAuto);
  stage.addEventListener("mouseleave", function () { if (playing) startAuto(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopAuto(); else if (playing) startAuto();
  });

  /* ---------- Drag / swipe ---------- */
  var dragX = 0, dragY = 0, dragging = false, dragMoved = false, pointerId = null;
  stage.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging = true; dragMoved = false; dragX = e.clientX; dragY = e.clientY; pointerId = e.pointerId;
    stopAuto();
  });
  stage.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var dx = e.clientX - dragX, dy = e.clientY - dragY;
    if (!dragMoved && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
      dragMoved = true;
      try { stage.setPointerCapture(pointerId); } catch (err) {}
      stage.classList.add("is-dragging");
    }
  });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove("is-dragging");
    var dx = e.clientX - dragX;
    if (dragMoved) {
      if (dx < -40) next(); else if (dx > 40) prev();
      setTimeout(function () { dragMoved = false; }, 60);
    }
    if (playing) startAuto();
  }
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", function () { dragging = false; stage.classList.remove("is-dragging"); if (playing) startAuto(); });
  stage.addEventListener("dragstart", function (e) { e.preventDefault(); });

  window.addEventListener("resize", function () { if (!cf.hidden) layout(false); });

  showAll();
})();

  (function () {
    var videoBtn = document.getElementById("cf-video");
    if (!videoBtn) return;
    videoBtn.addEventListener("click", function () {
      var key = videoBtn.getAttribute("data-video-model");
      if (key && window.HFVideoGallery) window.HFVideoGallery.show(key);
    });
  })();
