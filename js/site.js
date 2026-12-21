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
})();
