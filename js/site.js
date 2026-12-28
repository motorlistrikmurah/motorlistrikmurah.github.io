(function () {
  var menuBtn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    if (!menuBtn || !menu) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });
  }

  document.querySelectorAll("[data-switcher]").forEach(function (card) {
    var img = card.querySelector("img");
    var label = card.querySelector("[data-color-label]");
    var buttons = card.querySelectorAll("[data-src]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        img.src = btn.getAttribute("data-src");
        img.alt = btn.getAttribute("data-alt");
        if (label) label.textContent = btn.getAttribute("data-color");
        buttons.forEach(function (other) {
          var on = other === btn;
          other.classList.toggle("is-on", on);
          other.setAttribute("aria-pressed", String(on));
        });
      });
    });
  });

  /* ---------- Analytics events (GA4) ----------
     window.hfTrackEvent(name, params) forwards to gtag when GA4 is loaded.
     Events are also kept in window.hfEventLog (max 50) for debugging. */
  window.hfEventLog = window.hfEventLog || [];
  window.hfTrackEvent = function (name, params) {
    var data = params || {};
    try {
      window.hfEventLog.push({ event: name, params: data, t: Date.now() });
      if (window.hfEventLog.length > 50) window.hfEventLog.shift();
    } catch (e) {}
    if (typeof gtag === "function") {
      gtag("event", name, data);
    }
  };

  function txt(el) { return el ? (el.textContent || "").replace(/\s+/g, " ").trim() : ""; }

  function waLocation(a) {
    if (a.classList.contains("top-wa")) return "header";
    if (a.classList.contains("faq-cta")) return "faq_cta";
    if (a.closest(".hero")) return "hero";
    if (a.classList.contains("brosur-cta")) return "brosur_promo";
    if (a.closest("#lightbox")) return "brosur_lightbox";
    if (a.classList.contains("promo-cta") || a.closest("#promo")) return "promo";
    if (a.id === "cf-wa") return "katalog_detail";
    if (a.closest("#vinfast")) return "vinfast_indent";
    if (a.id === "sim-wa") return "simulasi_kredit";
    if (a.closest("#katalog")) return "katalog";
    if (a.closest("#pricelist")) return "pricelist";
    if (a.classList.contains("wa-main")) return "kontak_utama";
    if (a.closest("#kontak")) return "kontak";
    if (a.closest("footer")) return "footer";
    var sec = a.closest("section[id]");
    return sec ? sec.id : "lainnya";
  }

  function brandFrom(text) {
    var t = (text || "").toLowerCase();
    if (t.indexOf("alva") !== -1) return "ALVA";
    if (t.indexOf("yadea") !== -1) return "Yadea";
    if (t.indexOf("polytron") !== -1 || t.indexOf("fox") !== -1) return "Polytron";
    if (t.indexOf("vinfast") !== -1) return "VinFast";
    return "";
  }

  function waContext(a) {
    var model = "", brand = "";
    if (a.id === "cf-wa") {
      model = txt(document.getElementById("cf-name"));
      brand = txt(document.getElementById("cf-brand"));
    } else if (a.id === "sim-wa") {
      var sel = document.getElementById("sim-model");
      if (sel && sel.selectedIndex >= 0) model = txt(sel.options[sel.selectedIndex]);
      brand = brandFrom(model);
    } else if (a.closest("#vinfast")) {
      brand = "VinFast";
    } else {
      var card = a.closest("article, .brosur, .promo-card, figure");
      var hint = "";
      try { hint = decodeURIComponent(a.getAttribute("href") || ""); } catch (e) { hint = a.getAttribute("href") || ""; }
      if (card) {
        var zb = card.querySelector(".brosur-zoom");
        if (zb) hint += " " + (zb.getAttribute("data-title") || "");
        var h = card.querySelector("h3, h4");
        if (h) hint += " " + txt(h);
        var im = card.querySelector("img[alt]");
        if (im) hint += " " + im.getAttribute("alt");
      }
      brand = brandFrom(hint);
      var mm = hint.match(/\b(ALVA\s+(?:N3(?:\s+Next\s+Gen)?|Cervo\s+X|Cervo\s+Q|One\s+XP)|Yadea\s+(?:GT[-\s]?\d+|RS[-\s]?\d+)|(?:Polytron\s+)?Fox\s+\d+|VinFast\s+(?:EVO|Feliz(?:\s+II)?|Viper))\b/i);
      if (mm) {
        model = mm[1].replace(/\s+/g, " ").trim();
        if (/^fox/i.test(model)) model = "Polytron " + model;
      }
      if (mm) model = mm[1].trim();
    }
    return { model: model, brand: brand };
  }

  function socialNetwork(href) {
    if (/(^|\/\/|\.)facebook\.com\//i.test(href)) return "facebook";
    if (/(^|\/\/|\.)instagram\.com\//i.test(href)) return "instagram";
    if (/(^|\/\/|\.)tiktok\.com\//i.test(href)) return "tiktok";
    if (/(^|\/\/|\.)(t\.me|telegram\.me)\//i.test(href)) return "telegram";
    return "";
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    var a = t && t.closest ? t.closest("a[href]") : null;
    if (!a || a.classList.contains("bs-wa")) return;
    var href = a.href || "";
    if (/(^|\/\/|\.)(wa\.me|api\.whatsapp\.com|whatsapp\.com)\//i.test(href)) {
      var ctx = waContext(a);
      window.hfTrackEvent("wa_click", {
        button_location: waLocation(a),
        model_name: ctx.model,
        brand: ctx.brand,
        link_url: href,
        wa_number: (href.match(/wa\.me\/(\d+)/) || [])[1] || ""
      });
      return;
    }
    var net = socialNetwork(href);
    if (net) {
      var where = a.closest("footer") ? "footer" : (a.closest(".social-more") ? "komunitas" : "kontak_sosial");
      window.hfTrackEvent("social_click", { network: net, button_location: where, link_url: href });
    }
  }, true);

  /* Simulasi kredit */
  [["sim-model", "model"], ["sim-tenor", "tenor"], ["sim-dp", "dp"]].forEach(function (pair) {
    var el = document.getElementById(pair[0]);
    if (!el) return;
    el.addEventListener("change", function () {
      var ms = document.getElementById("sim-model");
      var ts = document.getElementById("sim-tenor");
      var model = ms && ms.selectedIndex >= 0 ? txt(ms.options[ms.selectedIndex]) : "";
      var tenor = ts && ts.selectedIndex >= 0 ? txt(ts.options[ts.selectedIndex]) : "";
      window.hfTrackEvent("simulator_interact", {
        control: pair[1],
        model_name: model,
        brand: brandFrom(model),
        tenor: tenor
      });
    });
  });

  /* Brosur lightbox */
  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbImg = document.getElementById("lb-img");
    var lbTitle = document.getElementById("lb-title");
    var lbZoom = document.getElementById("lb-zoom");
    var lbClose = document.getElementById("lb-close");
    var lbStage = document.getElementById("lb-stage");
    var lastFocus = null;

    function setZoom(on) {
      lb.classList.toggle("is-zoomed", on);
      lbZoom.setAttribute("aria-pressed", String(on));
      lbZoom.textContent = on ? "Perkecil" : "Perbesar";
      if (!on) { lbStage.scrollTop = 0; lbStage.scrollLeft = 0; }
    }
    function openLb(src, title, alt) {
      lastFocus = document.activeElement;
      lbImg.src = src;
      lbImg.alt = alt || title;
      lbTitle.textContent = title;
      setZoom(false);
      lb.hidden = false;
      document.body.classList.add("lb-open");
      if (typeof window.hfTrackEvent === "function") {
        if (src && src.indexOf("bukti-layanan") !== -1) {
          window.hfTrackEvent("proof_zoom", { image_name: title || "", image_src: src || "" });
        } else {
          window.hfTrackEvent("brochure_zoom", { brochure_name: title || "", brochure_src: src || "" });
        }
      }
      lbClose.focus();
    }
    function closeLb() {
      lb.hidden = true;
      document.body.classList.remove("lb-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.querySelectorAll(".brosur-zoom, .img-zoom").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        openLb(btn.getAttribute("data-full"), btn.getAttribute("data-title"), img ? img.alt : "");
      });
    });
    lbZoom.addEventListener("click", function () { setZoom(!lb.classList.contains("is-zoomed")); });
    lbImg.addEventListener("click", function () { setZoom(!lb.classList.contains("is-zoomed")); });
    lbClose.addEventListener("click", closeLb);
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target === lbStage) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lb.hidden) closeLb();
    });
  }

  /* FAQ accordion: track when a visitor expands a question */
  document.querySelectorAll("#faq details.faq-item").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      window.hfTrackEvent("faq_open", { question: txt(d.querySelector(".faq-q")) });
    });
  });
})();
