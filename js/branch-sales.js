/* HF Autobike - Branch Sales WhatsApp Selector (Purworejo & Kebumen)
   Opens a HUD modal with the 3 sales of the clicked branch.
   Trigger: any element with data-branch-sales="purworejo" | "kebumen".
   data-branch-sales="semua" (sticky WA button on every page) shows all 6 sales,
   grouped by branch: Purworejo (Sony, Wulan, Siti) & Kebumen (Efri, Alung, Laras). */
(function () {
  "use strict";

  var MAIN_WA = "https://wa.me/6282225752556";

  var BRANCHES = {
    purworejo: {
      label: "Purworejo",
      sales: [
        { name: "Sony", avatar: "sony", display: "0889-8377-3277", number: "6288983773277",
          url: "https://wa.me/6288983773277?text=Halo%20Mas%20Sony%20HF%20Autobike%20Purworejo%2C%20saya%20mau%20tanya%20info%20motor%20listrik." },
        { name: "Wulan", avatar: "wulan", display: "0895-1732-5563", number: "6289517325563",
          url: "https://wa.me/6289517325563?text=Halo%20Mba%20Wulan%20HF%20Autobike%20Purworejo%2C%20saya%20mau%20tanya%20info%20motor%20listrik." },
        { name: "Siti", avatar: "siti", display: "0822-4777-1915", number: "6282247771915",
          url: "https://wa.me/6282247771915?text=Halo%20Mba%20Siti%20HF%20Autobike%20Purworejo%2C%20saya%20mau%20tanya%20info%20motor%20listrik." }
      ]
    },
    kebumen: {
      label: "Kebumen",
      sales: [
        { name: "Efri", avatar: "efri", display: "0852-1172-3836", number: "6285211723836",
          url: "https://wa.me/6285211723836?text=Halo%20Mas%20Efri%20HF%20Autobike%20Kebumen%2C%20saya%20mau%20tanya%20info%20motor%20listrik." },
        { name: "Alung", avatar: "alung", display: "0819-1262-7023", number: "6281912627023",
          url: "https://wa.me/6281912627023?text=Halo%20Mas%20Alung%20HF%20Autobike%20Kebumen%2C%20saya%20mau%20tanya%20info%20motor%20listrik." },
        { name: "Laras", avatar: "laras", display: "0812-5234-7103", number: "6281252347103",
          url: "https://wa.me/6281252347103?text=Halo%20Mba%20Laras%20HF%20Autobike%20Kebumen%2C%20saya%20mau%20tanya%20info%20motor%20listrik." }
      ]
    }
  };

  /* ---------- Avatars (inline SVG, 64x64 viewBox) ---------- */
  function eyes(cx1, cx2, y) {
    return '<ellipse cx="' + cx1 + '" cy="' + y + '" rx="1.7" ry="2.1" fill="#2a1c14"/>' +
           '<ellipse cx="' + cx2 + '" cy="' + y + '" rx="1.7" ry="2.1" fill="#2a1c14"/>' +
           '<circle cx="' + (cx1 + 0.6) + '" cy="' + (y - 0.7) + '" r="0.6" fill="#fff"/>' +
           '<circle cx="' + (cx2 + 0.6) + '" cy="' + (y - 0.7) + '" r="0.6" fill="#fff"/>';
  }
  function smile(y) {
    return '<path d="M28 ' + y + ' Q32 ' + (y + 3.4) + ' 36 ' + y + '" stroke="#a8453f" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
  }
  function nose() {
    return '<path d="M31.4 33.5 Q32 35.6 33.2 35" stroke="#b97a55" stroke-width="0.9" fill="none" stroke-linecap="round"/>';
  }
  function blush() {
    return '<ellipse cx="24.8" cy="34" rx="2.4" ry="1.3" fill="#f08a7a" opacity="0.35"/>' +
           '<ellipse cx="39.2" cy="34" rx="2.4" ry="1.3" fill="#f08a7a" opacity="0.35"/>';
  }

  var AVATARS = {
    // Sony: male, short neat side-part black hair, navy polo
    sony: function () {
      return '<rect x="28" y="36" width="8" height="10" rx="3" fill="#d9a37c"/>' +
        '<path d="M12 64 C13 52 21 47 32 47 C43 47 51 52 52 64 Z" fill="#1f3a68"/>' +
        '<path d="M27.5 47 L32 53 L36.5 47 L35 46 L32 49 L29 46 Z" fill="#2e5494"/>' +
        '<path d="M21 20 C21 11 27 8 32 8 C38 8 43 11.5 43 20 L43 27 L21 27 Z" fill="#1c1714"/>' +
        '<ellipse cx="21.2" cy="28.5" rx="1.8" ry="2.6" fill="#e3ad86"/>' +
        '<ellipse cx="42.8" cy="28.5" rx="1.8" ry="2.6" fill="#e3ad86"/>' +
        '<ellipse cx="32" cy="28" rx="10.6" ry="12.2" fill="#edbc95"/>' +
        '<path d="M21.5 24 C21 15 26 11.5 32 11.5 C34 11.5 35.5 12 36.5 12.6 C33 14.5 27.5 16 22.6 22 Z" fill="#1c1714"/>' +
        '<path d="M36.5 12.6 C40 13.5 42.5 16.5 42.6 22.5 C41 18.5 39 16.5 36 15.2 Z" fill="#1c1714"/>' +
        '<path d="M25 25.2 Q27.3 24 29.6 25.2" stroke="#1c1714" stroke-width="1.1" fill="none" stroke-linecap="round"/>' +
        '<path d="M34.4 25.2 Q36.7 24 39 25.2" stroke="#1c1714" stroke-width="1.1" fill="none" stroke-linecap="round"/>' +
        eyes(27.4, 36.6, 28.6) + nose() + smile(37.6);
    },
    // Efri: male, curly/textured dark-brown hair, round glasses, teal shirt
    efri: function () {
      return '<rect x="28" y="36" width="8" height="10" rx="3" fill="#c9906a"/>' +
        '<path d="M12 64 C13 52 21 47 32 47 C43 47 51 52 52 64 Z" fill="#0f6f78"/>' +
        '<path d="M28 47 L32 51.5 L36 47" stroke="#19a3ad" stroke-width="1.4" fill="none"/>' +
        '<ellipse cx="21" cy="28.5" rx="1.8" ry="2.6" fill="#d49c76"/>' +
        '<ellipse cx="43" cy="28.5" rx="1.8" ry="2.6" fill="#d49c76"/>' +
        '<ellipse cx="32" cy="28.3" rx="10.6" ry="12" fill="#dba67f"/>' +
        '<g fill="#3a261c">' +
        '<circle cx="22.5" cy="20" r="4.2"/><circle cx="26.5" cy="15.5" r="4.4"/><circle cx="32" cy="13.8" r="4.6"/>' +
        '<circle cx="37.5" cy="15.5" r="4.4"/><circle cx="41.5" cy="20" r="4.2"/><circle cx="21.8" cy="24.5" r="2.6"/><circle cx="42.2" cy="24.5" r="2.6"/>' +
        '</g>' +
        '<g fill="none" stroke="#2b2f36" stroke-width="1">' +
        '<circle cx="27.3" cy="28.8" r="4.3" fill="rgba(190,230,255,0.12)"/>' +
        '<circle cx="36.7" cy="28.8" r="4.3" fill="rgba(190,230,255,0.12)"/>' +
        '<path d="M31.6 28.6 H32.4"/><path d="M23 28 L21.4 27.4"/><path d="M41 28 L42.6 27.4"/>' +
        '</g>' +
        eyes(27.3, 36.7, 28.8) + nose() + smile(37.6) +
        '<path d="M28.5 40.8 Q32 42.6 35.5 40.8" stroke="#8a5a3c" stroke-width="0.8" fill="none" opacity="0.5"/>';
    },
    // Alung: male, short faded hair, light beard, maroon shirt
    alung: function () {
      return '<rect x="28" y="36" width="8" height="10" rx="3" fill="#cf9a72"/>' +
        '<path d="M12 64 C13 52 21 47 32 47 C43 47 51 52 52 64 Z" fill="#6e2436"/>' +
        '<path d="M27 47 L32 52 L37 47 L32 49.5 Z" fill="#f1e6d2"/>' +
        '<path d="M21.2 22 C21.2 12 26.5 9 32 9 C37.5 9 42.8 12 42.8 22 L42.8 25 L21.2 25 Z" fill="#241a14"/>' +
        '<path d="M21.4 24 L21.4 20 L42.6 20 L42.6 24 Z" fill="#3a2a20" opacity="0.55"/>' +
        '<ellipse cx="21.2" cy="28.5" rx="1.8" ry="2.6" fill="#d8a37c"/>' +
        '<ellipse cx="42.8" cy="28.5" rx="1.8" ry="2.6" fill="#d8a37c"/>' +
        '<ellipse cx="32" cy="28.4" rx="10.6" ry="12" fill="#e2ad84"/>' +
        '<path d="M21.6 30.5 C21.8 37.5 26 41.6 32 41.6 C38 41.6 42.2 37.5 42.4 30.5 C41.4 35 39 37 36.8 36.4 C35.2 35.8 34 35.6 32 35.6 C30 35.6 28.8 35.8 27.2 36.4 C25 37 22.6 35 21.6 30.5 Z" fill="#3b2a20" opacity="0.55"/>' +
        '<path d="M24.8 24.8 Q27.2 23.8 29.6 24.8" stroke="#241a14" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
        '<path d="M34.4 24.8 Q36.8 23.8 39.2 24.8" stroke="#241a14" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
        eyes(27.4, 36.6, 28.4) + nose() +
        '<path d="M28.6 37.6 Q32 39.8 35.4 37.6" stroke="#7a3330" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
    },
    // Wulan: female, shoulder-length hair, NO hijab, soft pink top
    wulan: function () {
      return '<path d="M18 26 C17 12 23 6.5 32 6.5 C41 6.5 47 12 46 26 L47.5 45 L40 44 L24 44 L16.5 45 Z" fill="#3b2318"/>' +
        '<path d="M12 64 C13 52 21 47.5 32 47.5 C43 47.5 51 52 52 64 Z" fill="#c4547a"/>' +
        '<path d="M27 47.5 Q32 52.5 37 47.5" stroke="#f3c6d4" stroke-width="1.3" fill="none"/>' +
        '<rect x="28.5" y="36" width="7" height="10" rx="3" fill="#e6ad8a"/>' +
        '<ellipse cx="21.4" cy="29" rx="1.6" ry="2.4" fill="#efbb99"/>' +
        '<ellipse cx="42.6" cy="29" rx="1.6" ry="2.4" fill="#efbb99"/>' +
        '<ellipse cx="32" cy="28.5" rx="10.4" ry="12" fill="#f6c8a8"/>' +
        '<path d="M21.6 27 C21 15 26 11 32 11 C38 11 43 15 42.4 27 C41.6 22 40 19.5 38.5 18.5 C36 21.5 28.5 22.5 24.5 20.5 C23 22 22.2 24.5 21.6 27 Z" fill="#3b2318"/>' +
        '<path d="M21.2 26 C20.4 34 21.2 41 23.2 44.5 L26.4 44.5 C24 40 23.4 33 23.6 27 Z" fill="#3b2318"/>' +
        '<path d="M42.8 26 C43.6 34 42.8 41 40.8 44.5 L37.6 44.5 C40 40 40.6 33 40.4 27 Z" fill="#3b2318"/>' +
        '<path d="M20.2 33.5 L20.2 35.5" stroke="#f5c76b" stroke-width="1.2" stroke-linecap="round"/>' +
        '<path d="M43.8 33.5 L43.8 35.5" stroke="#f5c76b" stroke-width="1.2" stroke-linecap="round"/>' +
        '<path d="M24.6 25.6 Q27.2 24.3 29.8 25.4" stroke="#3b2318" stroke-width="1" fill="none" stroke-linecap="round"/>' +
        '<path d="M34.2 25.4 Q36.8 24.3 39.4 25.6" stroke="#3b2318" stroke-width="1" fill="none" stroke-linecap="round"/>' +
        '<path d="M25.4 27.6 L24.4 26.8 M38.6 27.6 L39.6 26.8" stroke="#2a1c14" stroke-width="0.8" stroke-linecap="round"/>' +
        eyes(27.3, 36.7, 28.8) + nose() + blush() + smile(37.4);
    },
    // Siti: female, neat modern hijab in deep teal/cyan
    siti: function () {
      return '<path d="M12 64 C13 52 21 47.5 32 47.5 C43 47.5 51 52 52 64 Z" fill="#1d5f6b"/>' +
        '<path d="M32 6.5 C21 6.5 15.5 14 15.5 25 C15.5 33 14 41 12.5 48.5 C18 51.5 25 53 32 53 C39 53 46 51.5 51.5 48.5 C50 41 48.5 33 48.5 25 C48.5 14 43 6.5 32 6.5 Z" fill="#1f8a99"/>' +
        '<path d="M16 30 C15.6 39 14.5 45 13 48.5 C17 50.5 21 51.8 25 52.5 C20 46 18 38 18.4 31 Z" fill="#166b78"/>' +
        '<path d="M48 30 C48.4 39 49.5 45 51 48.5 C47 50.5 43 51.8 39 52.5 C44 46 46 38 45.6 31 Z" fill="#166b78"/>' +
        '<ellipse cx="32" cy="29" rx="11.8" ry="13.4" fill="#176f7c"/>' +
        '<ellipse cx="32" cy="29.6" rx="9.8" ry="11.6" fill="#f3c3a3"/>' +
        '<path d="M23 21.5 Q32 16.5 41 21.5" stroke="#5fc9d4" stroke-width="1" fill="none" opacity="0.7"/>' +
        '<path d="M24.8 26 Q27.3 24.8 29.8 25.8" stroke="#4a2e22" stroke-width="1" fill="none" stroke-linecap="round"/>' +
        '<path d="M34.2 25.8 Q36.7 24.8 39.2 26" stroke="#4a2e22" stroke-width="1" fill="none" stroke-linecap="round"/>' +
        '<path d="M25.6 28 L24.6 27.2 M38.4 28 L39.4 27.2" stroke="#2a1c14" stroke-width="0.8" stroke-linecap="round"/>' +
        eyes(27.4, 36.6, 29.2) + nose() + blush() + smile(37.6);
    },
    // Laras: female, neat modern hijab in gold/champagne with a small pin
    laras: function () {
      return '<path d="M12 64 C13 52 21 47.5 32 47.5 C43 47.5 51 52 52 64 Z" fill="#7a5a2a"/>' +
        '<path d="M32 6.5 C21 6.5 15.5 14 15.5 25 C15.5 33 14 41 12.5 48.5 C18 51.5 25 53 32 53 C39 53 46 51.5 51.5 48.5 C50 41 48.5 33 48.5 25 C48.5 14 43 6.5 32 6.5 Z" fill="#d9b36a"/>' +
        '<path d="M16 30 C15.6 39 14.5 45 13 48.5 C17 50.5 21 51.8 25 52.5 C20 46 18 38 18.4 31 Z" fill="#b8914a"/>' +
        '<path d="M48 30 C48.4 39 49.5 45 51 48.5 C47 50.5 43 51.8 39 52.5 C44 46 46 38 45.6 31 Z" fill="#b8914a"/>' +
        '<ellipse cx="32" cy="29" rx="11.8" ry="13.4" fill="#c29c55"/>' +
        '<ellipse cx="32" cy="29.6" rx="9.8" ry="11.6" fill="#f1bd9b"/>' +
        '<path d="M23 21.5 Q32 16.5 41 21.5" stroke="#f6e2b0" stroke-width="1" fill="none" opacity="0.8"/>' +
        '<circle cx="42.2" cy="40.5" r="1.5" fill="#00e5ff" stroke="#e8fbff" stroke-width="0.5"/>' +
        '<path d="M24.8 26 Q27.3 24.8 29.8 25.8" stroke="#4a2e22" stroke-width="1" fill="none" stroke-linecap="round"/>' +
        '<path d="M34.2 25.8 Q36.7 24.8 39.2 26" stroke="#4a2e22" stroke-width="1" fill="none" stroke-linecap="round"/>' +
        '<path d="M25.6 28 L24.6 27.2 M38.4 28 L39.4 27.2" stroke="#2a1c14" stroke-width="0.8" stroke-linecap="round"/>' +
        eyes(27.4, 36.6, 29.2) + nose() + blush() + smile(37.6);
    }
  };

  var BG = {
    sony: "#0d1a2e", efri: "#0c2226", alung: "#24121a",
    wulan: "#241426", siti: "#0c2228", laras: "#241d10"
  };

  function avatarSVG(key, name) {
    var id = "bsav-" + key;
    return '<svg class="bs-avatar" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Avatar ' + name + '" data-avatar="' + key + '">' +
      '<defs><clipPath id="' + id + '"><circle cx="32" cy="32" r="29"/></clipPath>' +
      '<radialGradient id="' + id + '-bg" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#1d2b40"/><stop offset="1" stop-color="' + (BG[key] || "#0a0e17") + '"/></radialGradient></defs>' +
      '<circle cx="32" cy="32" r="31.2" fill="none" stroke="#00e5ff" stroke-opacity="0.55" stroke-width="0.9" stroke-dasharray="3 2.2"/>' +
      '<circle cx="32" cy="32" r="29" fill="url(#' + id + '-bg)"/>' +
      '<g clip-path="url(#' + id + ')">' + AVATARS[key]() + '</g>' +
      '<circle cx="32" cy="32" r="29" fill="none" stroke="#e5b85b" stroke-opacity="0.85" stroke-width="1.2"/>' +
      '<path d="M32 0.6 L34.2 3 L32 5.4 L29.8 3 Z" fill="#00e5ff"/>' +
      '<path d="M32 58.6 L34.2 61 L32 63.4 L29.8 61 Z" fill="#e5b85b"/>' +
      '</svg>';
  }

  /* ---------- Modal ---------- */
  var modal, panel, listEl, titleEl, lastFocus = null, currentBranch = null;

  function track(name, params) {
    if (typeof window.hfTrackEvent === "function") { window.hfTrackEvent(name, params); return; }
    if (typeof window.gtag === "function") { window.gtag("event", name, params); }
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function build() {
    if (modal) return;
    modal = document.createElement("div");
    modal.className = "bs-overlay";
    modal.id = "branch-sales";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="bs-panel" role="dialog" aria-modal="true" aria-labelledby="bs-title" tabindex="-1">' +
        '<span class="bs-corner bs-corner-tl" aria-hidden="true"></span>' +
        '<span class="bs-corner bs-corner-tr" aria-hidden="true"></span>' +
        '<span class="bs-corner bs-corner-bl" aria-hidden="true"></span>' +
        '<span class="bs-corner bs-corner-br" aria-hidden="true"></span>' +
        '<button type="button" class="bs-close" aria-label="Tutup pilihan sales">&#10005;</button>' +
        '<p class="bs-kicker">HF AUTOBIKE // SALES CABANG</p>' +
        '<h2 class="bs-title" id="bs-title">Pilih Sales Cabang</h2>' +
        '<p class="bs-sub">Pilih salah satu tim sales untuk chat langsung via WhatsApp.</p>' +
        '<div class="bs-tabs" role="tablist" aria-label="Pilih cabang">' +
          '<button type="button" class="bs-tab" role="tab" data-bs-tab="purworejo" id="bs-tab-purworejo" aria-controls="bs-list">Cabang Purworejo</button>' +
          '<button type="button" class="bs-tab" role="tab" data-bs-tab="kebumen" id="bs-tab-kebumen" aria-controls="bs-list">Cabang Kebumen</button>' +
        '</div>' +
        '<div class="bs-list" id="bs-list" role="tabpanel"></div>' +
        '<p class="bs-main">Atau hubungi WA pusat: <a href="' + MAIN_WA + '" target="_blank" rel="noopener noreferrer">0822-2575-2556</a></p>' +
      '</div>';
    document.body.appendChild(modal);
    panel = modal.querySelector(".bs-panel");
    listEl = modal.querySelector(".bs-list");
    titleEl = modal.querySelector(".bs-title");

    modal.addEventListener("click", function (e) {
      if (e.target === modal) close();
      var c = e.target.closest ? e.target.closest(".bs-close") : null;
      if (c) close();
      var tab = e.target.closest ? e.target.closest("[data-bs-tab]") : null;
      if (tab) render(tab.getAttribute("data-bs-tab"));
    });
    listEl.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a.bs-wa") : null;
      if (!a) return;
      track("wa_click", {
        button_location: "branch_sales_modal",
        branch: a.getAttribute("data-branch"),
        sales_name: a.getAttribute("data-sales"),
        wa_number: a.getAttribute("data-number"),
        link_url: a.href
      });
    });
    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape" || e.key === "Esc") { e.preventDefault(); close(); return; }
      if (e.key === "Tab") {
        var f = panel.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  function cardHTML(s, b, label) {
    return '<article class="bs-card" data-sales="' + esc(s.name) + '">' +
        '<div class="bs-ava-wrap">' + avatarSVG(s.avatar, s.name) + '</div>' +
        '<div class="bs-info">' +
          '<p class="bs-name">' + esc(s.name) + '</p>' +
          '<p class="bs-role">Sales ' + esc(label) + '</p>' +
          '<p class="bs-num">' + esc(s.display) + '</p>' +
        '</div>' +
        '<a class="bs-wa" href="' + s.url + '" target="_blank" rel="noopener noreferrer" data-branch="' + b + '" data-sales="' + esc(s.name) + '" data-number="' + s.number + '" aria-label="Chat WA ' + esc(s.name) + ' ' + esc(s.display) + '">' +
          '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6a9.4 9.4 0 0 0 3.6 3.2c1.3.6 1.9.6 2.5.5.8-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2z"/></svg>' +
          '<span>Chat WA</span></a>' +
      '</article>';
  }

  function setAllMode(on) {
    modal.classList.toggle("bs-all", on);
    var tabs = modal.querySelector(".bs-tabs");
    var main = modal.querySelector(".bs-main");
    var sub = modal.querySelector(".bs-sub");
    if (tabs) tabs.hidden = on;
    if (main) main.hidden = on;
    if (sub) sub.textContent = on
      ? "Pilih salah satu dari 6 tim sales kami untuk chat langsung via WhatsApp."
      : "Pilih salah satu tim sales untuk chat langsung via WhatsApp.";
  }

  function renderAll() {
    currentBranch = "semua";
    setAllMode(true);
    modal.setAttribute("data-branch", "semua");
    titleEl.textContent = "Pilih Sales HF Autobike";
    listEl.removeAttribute("aria-labelledby");
    listEl.setAttribute("aria-label", "Tim sales HF Autobike Purworejo dan Kebumen");
    listEl.innerHTML = ["purworejo", "kebumen"].map(function (b) {
      var data = BRANCHES[b];
      return '<section class="bs-group" aria-labelledby="bs-group-' + b + '">' +
        '<h3 class="bs-group-title" id="bs-group-' + b + '"><span>Cabang ' + esc(data.label) + '</span></h3>' +
        '<div class="bs-group-list">' + data.sales.map(function (s) { return cardHTML(s, b, data.label); }).join("") + '</div>' +
      '</section>';
    }).join("");
  }

  function render(branch) {
    if (branch === "semua" || branch === "all") { renderAll(); return; }
    var b = BRANCHES[branch] ? branch : "purworejo";
    currentBranch = b;
    setAllMode(false);
    var data = BRANCHES[b];
    modal.setAttribute("data-branch", b);
    titleEl.textContent = "Tim Sales HF Autobike " + data.label;
    modal.querySelectorAll("[data-bs-tab]").forEach(function (t) {
      var on = t.getAttribute("data-bs-tab") === b;
      t.setAttribute("aria-selected", String(on));
      t.classList.toggle("is-active", on);
      t.tabIndex = on ? 0 : -1;
    });
    listEl.setAttribute("aria-labelledby", "bs-tab-" + b);
    listEl.removeAttribute("aria-label");
    listEl.innerHTML = data.sales.map(function (s) { return cardHTML(s, b, data.label); });
  }

  function open(branch, source, trigger) {
    build();
    lastFocus = trigger || document.activeElement;
    render(branch);
    modal.hidden = false;
    document.body.classList.add("bs-open");
    requestAnimationFrame(function () { modal.classList.add("is-open"); });
    var closeBtn = modal.querySelector(".bs-close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
    track("branch_sales_open", { branch: currentBranch, source: source || "lainnya" });
  }

  function close() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    modal.hidden = true;
    document.body.classList.remove("bs-open");
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  function sourceOf(el) {
    var s = el.getAttribute("data-branch-source");
    if (s) return s;
    if (el.closest(".branch")) return "showroom_card";
    if (el.closest("#kontak")) return "kontak";
    if (el.closest(".seo-hero")) return "seo_hero";
    if (el.closest(".seo-loc-card")) return "seo_lokasi";
    if (el.closest(".seo-cta-box")) return "seo_cta";
    var sec = el.closest("section[id]");
    return sec ? sec.id : "lainnya";
  }

  /* ---------- Sticky / floating WhatsApp button (all 6 sales) ---------- */
  function buildSticky() {
    if (document.querySelector(".wa-sticky")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wa-sticky";
    btn.setAttribute("data-branch-sales", "semua");
    btn.setAttribute("data-branch-source", "sticky_wa");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-label", "Chat WhatsApp: pilih salah satu dari 6 sales HF Autobike Purworejo & Kebumen");
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6a9.4 9.4 0 0 0 3.6 3.2c1.3.6 1.9.6 2.5.5.8-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2z"/></svg>' +
      '<span class="wa-sticky-txt"><strong>Chat WA</strong><small>Pilih Sales</small></span>';
    document.body.appendChild(btn);
  }

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-branch-sales]") : null;
    if (!t) return;
    e.preventDefault();
    open(t.getAttribute("data-branch-sales"), sourceOf(t), t);
  });

  window.hfBranchSales = { open: open, close: close };

  function init() { build(); buildSticky(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
