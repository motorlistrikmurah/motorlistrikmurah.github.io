/* Kabar Terkini Motor Listrik & BBM — data berita untuk seksi #berita di beranda.
   Cara memperbarui mingguan: ubah HF_BERITA_DIPERBARUI dan daftar HF_BERITA di bawah
   (urutkan dari yang terbaru). Pastikan setiap url masih terbuka (HTTP 200).
   Jika isu kenaikan BBM masih berupa wacana/rencana, tulis jelas "wacana" pada judul/ringkasan. */
(function () {
  var HF_BERITA_DIPERBARUI = "29 Des 2026";
  var HF_BERITA = [
    {
      tag: "BBM 2027",
      title: "Pemerintah belum memutuskan penyesuaian harga BBM subsidi 2027",
      summary: "Menko Perekonomian Airlangga Hartarto menyatakan belum ada keputusan soal penyesuaian harga BBM bersubsidi pada awal 2027. Jadi, wacana kenaikan masih sebatas pembahasan dan belum diputuskan.",
      media: "ANTARA News",
      date: "28 Des 2026",
      url: "https://www.antaranews.com/berita/5939717/menko-airlangga-penyesuaian-harga-bbm-subsidi-2027-belum-diputuskan"
    },
    {
      tag: "BBM 2027",
      title: "Ada usul harga BBM subsidi naik bertahap di 2027",
      summary: "Seorang anggota Dewan Energi Nasional mengusulkan kenaikan harga Pertalite secara bertahap sekitar Rp1.000–Rp2.000 per liter pada 2027. Ini masih berupa usulan, bukan keputusan pemerintah.",
      media: "CNBC Indonesia",
      date: "28 Des 2026",
      url: "https://www.cnbcindonesia.com/news/20261228083512-4-797581/ada-usul-harga-bbm-subsidi-naik-bertahap-rp1000-per-liter-di-2027"
    },
    {
      tag: "BBM 2027",
      title: "Jika BBM subsidi naik pada 2027, beban pengeluaran masyarakat bisa bertambah",
      summary: "Kompas merangkum penjelasan sejumlah menteri soal kemungkinan penyesuaian harga BBM subsidi. Pakar ekonomi UGM menilai jika kenaikan terjadi, dampaknya terasa pada pengeluaran harian dan harga kebutuhan pokok.",
      media: "Kompas.com",
      date: "27 Des 2026",
      url: "https://www.kompas.com/tren/read/2026/12/27/120000465/dampak-jika-bbm-subsidi-naik-pada-2027-kelompok-menengah-bawah-terancam"
    },
    {
      tag: "Pasar Motor Listrik",
      title: "Penjualan motor listrik masih tertahan, produsen bidik pertumbuhan 2027",
      summary: "Menurut AISMOLI, penjualan motor listrik Januari–Agustus 2026 baru sekitar 18.900 unit. Pelaku industri berharap permintaan pulih pada 2027, antara lain dari rencana elektrifikasi ojol dan logistik.",
      media: "Kontan",
      date: "10 Des 2026",
      url: "https://industri.kontan.co.id/news/penjualan-motor-listrik-tertekan-produsen-bidik-pertumbuhan-pada-2027"
    },
    {
      tag: "Insentif Motor Listrik",
      title: "Aismoli optimistis insentif motor listrik kembali pada 2027",
      summary: "Ketua Umum Aismoli menyebut dana insentif motor listrik 2027 sudah disiapkan, tetapi pelaksanaannya masih menunggu peraturan pelaksana dari pemerintah.",
      media: "Kompas.com",
      date: "3 Des 2026",
      url: "https://otomotif.kompas.com/read/2026/12/03/201100215/aismoli-optimistis-insentif-motor-listrik-kembali-pada-2027"
    }
  ];

  var track = document.getElementById("news-track");
  if (!track) return;
  var upd = document.getElementById("news-updated");
  if (upd) upd.textContent = "Diperbarui: " + HF_BERITA_DIPERBARUI;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  track.innerHTML = HF_BERITA.map(function (n, i) {
    return '<article class="hud news-card">' +
      '<div class="news-meta"><span class="news-tag">' + esc(n.tag) + '</span><span class="news-no">' + String(i + 1).padStart(2, "0") + '</span></div>' +
      '<h3>' + esc(n.title) + '</h3>' +
      '<p class="news-summary">' + esc(n.summary) + '</p>' +
      '<p class="news-source"><span>' + esc(n.media) + '</span> · <time>' + esc(n.date) + '</time></p>' +
      '<a class="btn btn-cyan news-link" href="' + esc(n.url) + '" target="_blank" rel="noopener" data-news-title="' + esc(n.title) + '" data-news-media="' + esc(n.media) + '">Baca selengkapnya <span aria-hidden="true">↗</span></a>' +
      '</article>';
  }).join("");

  track.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a.news-link") : null;
    if (!a || typeof gtag !== "function") return;
    gtag("event", "news_click", {
      news_title: a.getAttribute("data-news-title") || "",
      news_media: a.getAttribute("data-news-media") || "",
      link_url: a.href
    });
  });

  window.HFBerita = HF_BERITA;
})();
