(function () {
  /* Sakelar utama tampilan harga di beranda.
     Ubah ke true untuk menampilkan lagi harga katalog, pricelist, dan simulator.
     Halaman merek dan kota bersifat statis: pulihkan isinya dari riwayat Git bila diperlukan. */
  var SHOW_PRICES = false;
  window.SHOW_PRICES = SHOW_PRICES;
  var MODELS = [
    {brand:"polytron",name:"POLYTRON FOX 200",otr:13600000,plans:[{dp:3000000,pay:{11:1433000,17:1028000,23:828000,29:705000,35:625000}},{dp:3250000,pay:{11:1406000,17:1009000,23:813000,29:693000,35:615000}},{dp:3500000,pay:{11:1373000,17:984000,23:792000,29:675000,35:599000}},{dp:3750000,pay:{11:1346000,17:965000,23:777000,29:663000,35:589000}}]},
    {brand:"polytron",name:"POLYTRON FOX 500",otr:42400000,plans:[{dp:7750000,pay:{11:4057000,17:2849000,23:2281000,29:1905000,35:1723000}},{dp:8000000,pay:{11:4002000,17:2811000,23:2251000,29:1880000,35:1700000}},{dp:8250000,pay:{11:3947000,17:2773000,23:2220000,29:1854000,35:1677000}},{dp:8500000,pay:{11:3892000,17:2734000,23:2189000,29:1829000,35:1654000}}]},
    {brand:"alva",name:"ALVA N3 NEXT GEN",otr:18750000,plans:[{dp:2000000,pay:{11:2674000,17:1962000,23:1615000,29:1398000,35:1242000}},{dp:2500000,pay:{11:2618000,17:1924000,23:1585000,29:1372000,35:1219000}},{dp:3000000,pay:{11:2563000,17:1885000,23:1555000,29:1346000,35:1197000}},{dp:3500000,pay:{11:2507000,17:1847000,23:1524000,29:1321000,35:1175000}}]},
    {brand:"alva",name:"ALVA CERVO X (SEWA BATERAI)",otr:33150000,plans:[{dp:2000000,pay:{11:3723000,17:2590000,23:2056000,29:1732000,35:1509000}},{dp:2500000,pay:{11:3667000,17:2552000,23:2025000,29:1706000,35:1487000}},{dp:3000000,pay:{11:3612000,17:2513000,23:1995000,29:1681000,35:1465000}},{dp:3500000,pay:{11:3556000,17:2475000,23:1964000,29:1655000,35:1443000}}]},
    {brand:"alva",name:"ALVA CERVO X (BELI BATERAI)",otr:43650000,plans:[{dp:6500000,pay:{11:4457000,17:3100000,23:2449000,29:2045000,35:1782000}},{dp:7000000,pay:{11:4400000,17:3061000,23:2418000,29:2020000,35:1760000}},{dp:7500000,pay:{11:4344000,17:3022000,23:2388000,29:1994000,35:1738000}},{dp:8000000,pay:{11:4288000,17:2983000,23:2357000,29:1969000,35:1716000}}]},
    {brand:"alva",name:"ALVA CERVO Q (BELI BATERAI)",otr:49750000,plans:[{dp:7000000,pay:{11:4923000,17:3425000,23:2705000,29:2259000,35:1969000}},{dp:7500000,pay:{11:4867000,17:3386000,23:2674000,29:2234000,35:1947000}},{dp:8000000,pay:{11:4811000,17:3347000,23:2644000,29:2208000,35:1925000}},{dp:8500000,pay:{11:4754000,17:3308000,23:2613000,29:2183000,35:1902000}}]},
    {brand:"alva",name:"ALVA ONE XP (BELI BATERAI)",otr:46750000,plans:[{dp:2100000,pay:{11:4565000,17:3176000,23:2521000,29:2123000,35:1850000}},{dp:2500000,pay:{11:4520000,17:3146000,23:2496000,29:2103000,35:1833000}},{dp:3000000,pay:{11:4465000,17:3107000,23:2466000,29:2078000,35:1811000}},{dp:3500000,pay:{11:4409000,17:3069000,23:2435000,29:2052000,35:1788000}}]},
    {brand:"yadea",name:"YADEA GT 20",otr:15500000,plans:[{dp:5000000,pay:{11:1265000,17:885000,23:700000,29:595000,35:531000}},{dp:5500000,pay:{11:1211000,17:847000,23:671000,29:569000,35:508000}},{dp:6000000,pay:{11:1156000,17:810000,23:641000,29:544000,35:486000}},{dp:6500000,pay:{11:1102000,17:772000,23:611000,29:519000,35:463000}}]},
    {brand:"yadea",name:"YADEA RS 20",otr:17950000,plans:[{dp:5000000,pay:{11:1586000,17:1140000,23:917000,29:781000,35:691000}},{dp:5500000,pay:{11:1532000,17:1102000,23:887000,29:756000,35:669000}},{dp:6000000,pay:{11:1477000,17:1064000,23:858000,29:731000,35:646000}},{dp:6500000,pay:{11:1423000,17:1026000,23:828000,29:706000,35:624000}}]},
    {brand:"yadea",name:"YADEA GT-80",otr:31000000,plans:[{dp:9300000,pay:{11:2518000,17:1784000,23:1416000,29:1210000,35:1072000}},{dp:9500000,pay:{11:2485000,17:1765000,23:1400000,29:1190000,35:1060000}},{dp:9800000,pay:{11:2452000,17:1746000,23:1384000,29:1177000,35:1048000}},{dp:10100000,pay:{11:2419000,17:1727000,23:1368000,29:1164000,35:1036000}}]},
    {brand:"vinfast",name:"VINFAST EVO",otr:19845000},
    {brand:"vinfast",name:"VINFAST FELIZ II",otr:20845000},
    {brand:"vinfast",name:"VINFAST VIPER",otr:24445000}
  ];

  if (!SHOW_PRICES) {
    return;
  }

  var priceSection = document.getElementById("pricelist");
  if (priceSection && priceSection.querySelector(".price-contact")) {
    var priceWrap = priceSection.querySelector(".wrap");
    priceWrap.innerHTML = "<p class=\"eyebrow\">OTR PURWOREJO &amp; KEBUMEN</p>\n<h2 id=\"pricelist-title\">Pricelist &amp; Simulasi</h2>\n<p class=\"section-lead\">Harga OTR Purworejo &amp; Kebumen. Promo ALVA N3 memakai DP Nol.</p>\n<div class=\"hud sim\" id=\"simulasi\">\n<p class=\"mod-k\">SIMULASI KREDIT HUD</p>\n<div class=\"sim-controls\">\n<label>Model\n<select id=\"sim-model\"></select>\n</label>\n<label id=\"sim-dp-wrap\">DP Bayar\n<select id=\"sim-dp\"></select>\n</label>\n<label id=\"sim-tenor-wrap\">Tenor\n<select id=\"sim-tenor\">\n<option value=\"11\">11x</option>\n<option value=\"17\">17x</option>\n<option value=\"23\">23x</option>\n<option value=\"29\">29x</option>\n<option value=\"35\" selected>35x</option>\n</select>\n</label>\n</div>\n<div class=\"sim-readout\" aria-live=\"polite\">\n<div><span>OTR</span><strong id=\"sim-otr\">—</strong></div>\n<div><span>DP Bayar</span><strong id=\"sim-dp-out\">—</strong></div>\n<div><span>Angsuran/bulan</span><strong id=\"sim-pay\">—</strong></div>\n</div>\n<p class=\"sim-note\" id=\"sim-note\" hidden>VinFast tersedia di HF Autobike. Untuk info pembayaran VinFast, hubungi tim sales kami lewat WhatsApp.</p>\n<a class=\"btn btn-cyan\" id=\"sim-wa\" href=\"https://wa.me/6282225752556\">Tanya Simulasi Ini via WA</a>\n</div>\n<div class=\"tabs\" role=\"tablist\" aria-label=\"Filter merek\">\n<button type=\"button\" class=\"tab is-on\" role=\"tab\" aria-selected=\"true\" data-filter=\"semua\">Semua</button>\n<button type=\"button\" class=\"tab\" role=\"tab\" aria-selected=\"false\" data-filter=\"alva\">ALVA</button>\n<button type=\"button\" class=\"tab\" role=\"tab\" aria-selected=\"false\" data-filter=\"yadea\">Yadea</button>\n<button type=\"button\" class=\"tab\" role=\"tab\" aria-selected=\"false\" data-filter=\"vinfast\">VinFast</button>\n<button type=\"button\" class=\"tab\" role=\"tab\" aria-selected=\"false\" data-filter=\"polytron\">Polytron</button>\n</div>\n<div class=\"hud table-scroll\">\n<table class=\"price-table\">\n<caption>Pricelist kredit Purworejo &amp; Kebumen</caption>\n<thead>\n<tr>\n<th scope=\"col\">Model</th>\n<th scope=\"col\">OTR</th>\n<th scope=\"col\">DP Bayar</th>\n<th scope=\"col\">11x</th>\n<th scope=\"col\">17x</th>\n<th scope=\"col\">23x</th>\n<th scope=\"col\">29x</th>\n<th scope=\"col\">35x</th>\n</tr>\n</thead>\n<tbody id=\"price-body\"></tbody>\n</table>\n</div>";
    var tenors = [11, 17, 23, 29, 35];
    function formatRp(n) { return "Rp " + Number(n).toLocaleString("id-ID"); }
    var html = "";
    MODELS.forEach(function (model) {
      if (!model.plans) {
        html += '<tr data-brand="' + model.brand + '"><th scope="row">' + model.name + '</th><td class="otr">' + formatRp(model.otr) + '</td><td colspan="6">Tersedia di HF Autobike · Info pembayaran hubungi sales</td></tr>';
        return;
      }
      model.plans.forEach(function (plan, i) {
        html += '<tr data-brand="' + model.brand + '">';
        if (i === 0) {
          html += '<th scope="rowgroup" rowspan="' + model.plans.length + '">' + model.name + '</th><td rowspan="' + model.plans.length + '" class="otr">' + formatRp(model.otr) + '</td>';
        }
        html += '<td>' + formatRp(plan.dp) + '</td>';
        tenors.forEach(function (t) { html += '<td>' + formatRp(plan.pay[t]) + '</td>'; });
        html += '</tr>';
      });
    });
    document.getElementById("price-body").innerHTML = html;
    document.querySelectorAll('.menu a[href="#pricelist"]').forEach(function (a) { a.textContent = "Pricelist/Simulasi"; });
    [["sim-model", "model"], ["sim-tenor", "tenor"], ["sim-dp", "dp"]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (!el) return;
      el.addEventListener("change", function () {
        if (typeof window.hfTrackEvent !== "function") return;
        var ms = document.getElementById("sim-model");
        var ts = document.getElementById("sim-tenor");
        var chosen = MODELS[Number(ms.value)];
        window.hfTrackEvent("simulator_interact", {
          control: pair[1],
          model_name: chosen ? chosen.name : "",
          brand: chosen ? chosen.brand : "",
          tenor: ts && ts.selectedIndex >= 0 ? ts.options[ts.selectedIndex].textContent : ""
        });
      });
    });
  }

  var WA = "https://wa.me/6282225752556";
  var modelSel = document.getElementById("sim-model");
  var dpSel = document.getElementById("sim-dp");
  var tenorSel = document.getElementById("sim-tenor");
  var dpWrap = document.getElementById("sim-dp-wrap");
  var tenorWrap = document.getElementById("sim-tenor-wrap");
  var otrOut = document.getElementById("sim-otr");
  var dpOut = document.getElementById("sim-dp-out");
  var payOut = document.getElementById("sim-pay");
  var note = document.getElementById("sim-note");
  var wa = document.getElementById("sim-wa");

  function rp(n) {
    return "Rp " + Number(n).toLocaleString("id-ID");
  }

  function currentModel() {
    return MODELS[Number(modelSel.value)];
  }

  function fillDp(model) {
    dpSel.innerHTML = "";
    if (!model.plans) return;
    model.plans.forEach(function (plan, index) {
      var opt = document.createElement("option");
      opt.value = String(index);
      opt.textContent = rp(plan.dp);
      dpSel.appendChild(opt);
    });
  }

  function render() {
    var model = currentModel();
    if (!model) return;
    otrOut.textContent = rp(model.otr);

    if (model.brand === "vinfast") {
      dpWrap.hidden = true;
      tenorWrap.hidden = true;
      dpOut.textContent = "—";
      payOut.textContent = "—";
      note.hidden = false;
      wa.textContent = "Tanya VinFast via WA";
      wa.href = WA + "?text=" + encodeURIComponent("Halo HF Autobike, saya ingin bertanya tentang " + model.name + ".");
      return;
    }

    dpWrap.hidden = false;
    tenorWrap.hidden = false;
    note.hidden = true;
    var plan = model.plans[Number(dpSel.value)] || model.plans[0];
    var tenor = Number(tenorSel.value);
    var pay = plan.pay[tenor];
    dpOut.textContent = rp(plan.dp);
    payOut.textContent = rp(pay);
    wa.textContent = "Tanya Simulasi Ini via WA";
    wa.href = WA + "?text=" + encodeURIComponent(
      "Halo HF Autobike, saya ingin simulasi " + model.name +
      ", DP " + rp(plan.dp) + ", tenor " + tenor + "x, angsuran " + rp(pay) + "/bulan."
    );
  }

  if (modelSel && dpSel && tenorSel) {
    MODELS.forEach(function (model, index) {
      var opt = document.createElement("option");
      opt.value = String(index);
      opt.textContent = model.name;
      modelSel.appendChild(opt);
    });
    modelSel.value = "2";
    fillDp(currentModel());
    modelSel.addEventListener("change", function () {
      fillDp(currentModel());
      render();
    });
    dpSel.addEventListener("change", render);
    tenorSel.addEventListener("change", render);
    render();
  }

  var tabs = document.querySelectorAll(".tab");
  var rows = document.querySelectorAll("#price-body tr");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var filter = tab.getAttribute("data-filter");
      tabs.forEach(function (other) {
        var on = other === tab;
        other.classList.toggle("is-on", on);
        other.setAttribute("aria-selected", String(on));
      });
      rows.forEach(function (row) {
        row.hidden = filter !== "semua" && row.getAttribute("data-brand") !== filter;
      });
    });
  });
})();
