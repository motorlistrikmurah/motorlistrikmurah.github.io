(function () {
  var MODELS = [
    {brand:"polytron",name:"POLYTRON FOX 200",otr:13600000,plans:[{dp:3000000,pay:{11:1433000,17:1028000,23:828000,29:705000,35:625000}},{dp:3250000,pay:{11:1406000,17:1009000,23:813000,29:693000,35:615000}},{dp:3500000,pay:{11:1373000,17:984000,23:792000,29:675000,35:599000}},{dp:3750000,pay:{11:1346000,17:965000,23:777000,29:663000,35:589000}}]},
    {brand:"polytron",name:"POLYTRON FOX 350",otr:17950000,plans:[{dp:3250000,pay:{11:1908000,17:1366000,23:1095000,29:928000,35:827000}},{dp:3500000,pay:{11:1881000,17:1347000,23:1080000,29:915000,35:816000}},{dp:3750000,pay:{11:1848000,17:1322000,23:1059000,29:896000,35:799000}},{dp:4000000,pay:{11:1821000,17:1303000,23:1044000,29:883000,35:788000}}]},
    {brand:"polytron",name:"POLYTRON FOX 500",otr:42400000,plans:[{dp:7750000,pay:{11:4057000,17:2849000,23:2281000,29:1905000,35:1723000}},{dp:8000000,pay:{11:4002000,17:2811000,23:2251000,29:1880000,35:1700000}},{dp:8250000,pay:{11:3947000,17:2773000,23:2220000,29:1854000,35:1677000}},{dp:8500000,pay:{11:3892000,17:2734000,23:2189000,29:1829000,35:1654000}}]},
    {brand:"alva",name:"ALVA N3 NEXT GEN",otr:18750000,plans:[{dp:2000000,pay:{11:2674000,17:1962000,23:1615000,29:1398000,35:1242000}},{dp:2500000,pay:{11:2618000,17:1924000,23:1585000,29:1372000,35:1219000}},{dp:3000000,pay:{11:2563000,17:1885000,23:1555000,29:1346000,35:1197000}},{dp:3500000,pay:{11:2507000,17:1847000,23:1524000,29:1321000,35:1175000}}]},
    {brand:"alva",name:"ALVA CERVO X (SEWA BATERAI)",otr:33150000,plans:[{dp:2000000,pay:{11:3723000,17:2590000,23:2056000,29:1732000,35:1509000}},{dp:2500000,pay:{11:3667000,17:2552000,23:2025000,29:1706000,35:1487000}},{dp:3000000,pay:{11:3612000,17:2513000,23:1995000,29:1681000,35:1465000}},{dp:3500000,pay:{11:3556000,17:2475000,23:1964000,29:1655000,35:1443000}}]},
    {brand:"alva",name:"ALVA CERVO X (BELI BATERAI)",otr:43650000,plans:[{dp:6500000,pay:{11:4457000,17:3100000,23:2449000,29:2045000,35:1782000}},{dp:7000000,pay:{11:4400000,17:3061000,23:2418000,29:2020000,35:1760000}},{dp:7500000,pay:{11:4344000,17:3022000,23:2388000,29:1994000,35:1738000}},{dp:8000000,pay:{11:4288000,17:2983000,23:2357000,29:1969000,35:1716000}}]},
    {brand:"alva",name:"ALVA CERVO Q (BELI BATERAI)",otr:49750000,plans:[{dp:7000000,pay:{11:4923000,17:3425000,23:2705000,29:2259000,35:1969000}},{dp:7500000,pay:{11:4867000,17:3386000,23:2674000,29:2234000,35:1947000}},{dp:8000000,pay:{11:4811000,17:3347000,23:2644000,29:2208000,35:1925000}},{dp:8500000,pay:{11:4754000,17:3308000,23:2613000,29:2183000,35:1902000}}]},
    {brand:"alva",name:"ALVA ONE XP (BELI BATERAI)",otr:46750000,plans:[{dp:2100000,pay:{11:4565000,17:3176000,23:2521000,29:2123000,35:1850000}},{dp:2500000,pay:{11:4520000,17:3146000,23:2496000,29:2103000,35:1833000}},{dp:3000000,pay:{11:4465000,17:3107000,23:2466000,29:2078000,35:1811000}},{dp:3500000,pay:{11:4409000,17:3069000,23:2435000,29:2052000,35:1788000}}]},
    {brand:"yadea",name:"YADEA GT 20",otr:15500000,plans:[{dp:5000000,pay:{11:1265000,17:885000,23:700000,29:595000,35:531000}},{dp:5500000,pay:{11:1211000,17:847000,23:671000,29:569000,35:508000}},{dp:6000000,pay:{11:1156000,17:810000,23:641000,29:544000,35:486000}},{dp:6500000,pay:{11:1102000,17:772000,23:611000,29:519000,35:463000}}]},
    {brand:"yadea",name:"YADEA RS 20",otr:17950000,plans:[{dp:5000000,pay:{11:1586000,17:1140000,23:917000,29:781000,35:691000}},{dp:5500000,pay:{11:1532000,17:1102000,23:887000,29:756000,35:669000}},{dp:6000000,pay:{11:1477000,17:1064000,23:858000,29:731000,35:646000}},{dp:6500000,pay:{11:1423000,17:1026000,23:828000,29:706000,35:624000}}]},
    {brand:"yadea",name:"YADEA GT-80",otr:31000000,plans:[{dp:9300000,pay:{11:2518000,17:1784000,23:1416000,29:1210000,35:1072000}},{dp:9500000,pay:{11:2485000,17:1765000,23:1400000,29:1190000,35:1060000}},{dp:9800000,pay:{11:2452000,17:1746000,23:1384000,29:1177000,35:1048000}},{dp:10100000,pay:{11:2419000,17:1727000,23:1368000,29:1164000,35:1036000}}]},
    {brand:"vinfast",name:"VINFAST EVO",otr:19845000,indent:true},
    {brand:"vinfast",name:"VINFAST FELIZ II",otr:20845000,indent:true},
    {brand:"vinfast",name:"VINFAST VIPER",otr:24445000,indent:true}
  ];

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

    if (model.indent) {
      dpWrap.hidden = true;
      tenorWrap.hidden = true;
      dpOut.textContent = "—";
      payOut.textContent = "—";
      note.hidden = false;
      wa.textContent = "Chat WA untuk Info Indent";
      wa.href = WA + "?text=" + encodeURIComponent("Halo HF Autobike, saya ingin info inden " + model.name + ".");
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
    modelSel.value = "3";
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
