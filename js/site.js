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
      lbClose.focus();
    }
    function closeLb() {
      lb.hidden = true;
      document.body.classList.remove("lb-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.querySelectorAll(".brosur-zoom").forEach(function (btn) {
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
})();
