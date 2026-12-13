/* E-Belajar Informatika - Fase E
   1. Tombol mode gelap/terang (beranda & templat)
   2. Kartu materi, pencarian, dan saringan (beranda)
   3. Navigasi antar-materi (templat & materi interaktif) */
(function () {
  "use strict";

  var materi = typeof DAFTAR_MATERI !== "undefined" ? DAFTAR_MATERI : [];
  var NAMA_ELEMEN = { BK: "Berpikir Komputasional", LD: "Literasi Digital" };

  function buat(tag, kelas, teks) {
    var el = document.createElement(tag);
    if (kelas) el.className = kelas;
    if (teks) el.textContent = teks;
    return el;
  }

  /* ---------- 1. Tema ---------- */
  var tombolTema = document.querySelector("[data-tombol-tema]");
  if (tombolTema) {
    var akar = document.documentElement;
    var gelap = function () {
      var t = akar.getAttribute("data-theme");
      return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    };
    var tulis = function () { tombolTema.textContent = gelap() ? "Mode terang" : "Mode gelap"; };
    try {
      var simpan = localStorage.getItem("ebelajar.tema");
      if (simpan) akar.setAttribute("data-theme", simpan);
    } catch (e) {}
    tulis();
    tombolTema.addEventListener("click", function () {
      var baru = gelap() ? "light" : "dark";
      akar.setAttribute("data-theme", baru);
      try { localStorage.setItem("ebelajar.tema", baru); } catch (e) {}
      tulis();
    });
  }

  /* ---------- 2. Beranda ---------- */
  var wadahKartu = document.getElementById("daftar-materi");
  if (wadahKartu) {
    var cari = document.getElementById("cari");
    var saring = document.getElementById("saring");
    var kosong = document.getElementById("kosong");
    var elemenAktif = "";

    var kartu = materi.map(function (m, i) {
      var a = buat("a", "kartu");
      a.href = "./materi/" + m.file;
      a.dataset.elemen = m.elemen;
      var meta = buat("div", "meta");
      meta.append(buat("span", "", "Pertemuan " + (i + 1)), buat("span", "label", NAMA_ELEMEN[m.elemen] || m.elemen));
      a.append(meta, buat("h3", "", m.judul), buat("p", "", m.ringkasan), buat("span", "buka", "Buka materi →"));
      wadahKartu.appendChild(a);
      return a;
    });

    var tampilkan = function () {
      var kata = cari.value.trim().toLowerCase();
      var jumlah = 0;
      kartu.forEach(function (a) {
        var cocok = (!elemenAktif || a.dataset.elemen === elemenAktif) &&
                    a.textContent.toLowerCase().indexOf(kata) >= 0;
        a.hidden = !cocok;
        if (cocok) jumlah++;
      });
      kosong.hidden = jumlah > 0;
    };

    var elemenAda = materi.map(function (m) { return m.elemen; })
      .filter(function (e, i, semua) { return semua.indexOf(e) === i; });
    [""].concat(elemenAda).forEach(function (kode) {
      var b = buat("button", "", kode ? (NAMA_ELEMEN[kode] || kode) : "Semua");
      b.type = "button";
      b.setAttribute("aria-pressed", String(kode === ""));
      b.addEventListener("click", function () {
        elemenAktif = kode;
        saring.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        tampilkan();
      });
      saring.appendChild(b);
    });
    cari.addEventListener("input", tampilkan);
  }

  /* ---------- 3. Navigasi antar-materi ---------- */
  var diFolderMateri = /\/materi\/[^\/]*$/.test(location.pathname);
  if (!diFolderMateri) return;

  var namaFile = decodeURIComponent(location.pathname.split("/").pop());
  var posisi = materi.findIndex(function (m) { return m.file === namaFile; });
  var sebelum = posisi > 0 ? materi[posisi - 1] : null;
  var sesudah = materi[posisi + 1] || null;   // templat (posisi -1) menuju materi pertama

  function tautan(m, label, kelas) {
    var a = buat("a", kelas);
    a.href = "./" + m.file;
    a.append(buat("small", "", label), document.createTextNode(m.judul));
    return a;
  }
  function isiNav(nav) {
    nav.textContent = "";
    if (sebelum) nav.appendChild(tautan(sebelum, "← Materi sebelumnya", "balik"));
    if (sesudah) nav.appendChild(tautan(sesudah, "Materi berikutnya →", "lanjut"));
  }

  // a) Halaman yang memakai templat: cukup isi tempat yang sudah disediakan
  var tempat = document.querySelector("[data-nav-materi]");
  if (tempat) { isiNav(tempat); return; }

  // b) Materi interaktif: sisipkan tombol di dalam Shadow DOM agar
  //    gaya asli materi tidak terganggu. Warnanya mengikuti tema materi.
  var gaya =
    ":host{display:block;font-size:16px;line-height:1.45}" +
    ".baris{display:flex;flex-wrap:wrap;gap:10px;max-width:940px;margin:0 auto;padding:10px 14px}" +
    "a{text-decoration:none;font-weight:700;color:var(--navy,#1F4E79);background:var(--surface,#fff);" +
      "border:1px solid var(--line,#D1DBE6);border-radius:10px;padding:10px 14px}" +
    "a:focus-visible{outline:3px solid #E8702A;outline-offset:2px}" +
    "a small{display:block;font-weight:400;color:var(--muted,#53616F)}" +
    ".bawah a{flex:1 1 220px}.bawah a.lanjut{text-align:right}" +
    "@media print{:host{display:none}}";

  function wadahBayangan(isi) {
    var host = document.createElement("div");
    var bayang = host.attachShadow({ mode: "open" });
    bayang.append(buat("style", "", gaya), isi);
    return host;
  }
  function tombolBeranda() {
    var a = buat("a", "", "← Kembali ke Beranda");
    a.href = "../index.html";
    return a;
  }

  var atas = buat("nav", "baris");
  atas.setAttribute("aria-label", "Kembali ke beranda");
  atas.appendChild(tombolBeranda());
  document.body.prepend(wadahBayangan(atas));

  var bawah = buat("nav", "baris bawah");
  bawah.setAttribute("aria-label", "Navigasi antar-materi");
  isiNav(bawah);
  bawah.appendChild(tombolBeranda());
  document.body.appendChild(wadahBayangan(bawah));
})();
