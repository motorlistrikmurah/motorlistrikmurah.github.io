/* Galeri Video Produk: filter chips, carousel arrows, one video at a time. */
(function () {
  var section = document.getElementById("video-produk");
  var track = document.getElementById("vg-track");
  if (!section || !track) return;

  var chips = Array.prototype.slice.call(section.querySelectorAll(".vg-chip"));
  var cards = Array.prototype.slice.call(track.querySelectorAll(".vg-card"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyFilter(key) {
    chips.forEach(function (chip) {
      var on = chip.getAttribute("data-vg") === key;
      chip.classList.toggle("is-on", on);
      chip.setAttribute("aria-selected", String(on));
    });
    cards.forEach(function (card) {
      var show = key === "semua" || card.getAttribute("data-model") === key;
      card.hidden = !show;
      if (!show) {
        var v = card.querySelector("video");
        if (v && !v.paused) v.pause();
      }
    });
    track.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      applyFilter(chip.getAttribute("data-vg"));
    });
  });

  function scrollByCard(dir) {
    var visible = cards.filter(function (c) { return !c.hidden; });
    if (!visible.length) return;
    var step = visible[0].getBoundingClientRect().width + 12;
    track.scrollBy({ left: dir * step, behavior: reduceMotion ? "auto" : "smooth" });
  }
  var prev = document.getElementById("vg-prev");
  var next = document.getElementById("vg-next");
  if (prev) prev.addEventListener("click", function () { scrollByCard(-1); });
  if (next) next.addEventListener("click", function () { scrollByCard(1); });

  document.addEventListener("play", function (e) {
    var current = e.target;
    if (!current || current.tagName !== "VIDEO") return;
    Array.prototype.forEach.call(document.querySelectorAll("video"), function (v) {
      if (v !== current && !v.paused) v.pause();
    });
  }, true);

  window.HFVideoGallery = {
    show: function (model) {
      applyFilter(model || "semua");
      section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  };

  /* Sampul cadangan di atas video sampai video mulai diputar / digeser */
  Array.prototype.forEach.call(track.querySelectorAll(".vg-cover"), function (cover) {
    var v = cover.parentNode.querySelector("video");
    if (!v) return;
    function hide() { cover.hidden = true; }
    v.addEventListener("play", hide);
    v.addEventListener("playing", hide);
    v.addEventListener("seeked", function () { if (v.currentTime > 0.05) hide(); });
  });
})();
