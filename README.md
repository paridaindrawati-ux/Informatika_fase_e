# E-Belajar Informatika - Fase E

SMA Negeri 2 Tanjung Raja. Penyusun: Herman Jaya & Parida Indrawati.

## Struktur

    index.html                  Beranda
    materi/                     Satu file HTML per topik
      topik-1.html              Templat materi baru
    assets/css/style.css        Gaya beranda dan templat
    assets/js/daftar-materi.js  Daftar materi (ubah di sini)
    assets/js/script.js         Logika situs
    assets/images/              Gambar pendukung

## Cara hosting di GitHub Pages

1. Buat repository baru (Public), misalnya `informatika-fase-e`.
2. Pilih **Add file > Upload files**, lalu seret **isi** folder ini
   (index.html, materi, assets, README.md). `index.html` harus berada di
   halaman utama repository, bukan di dalam folder lain.
3. Klik **Commit changes**.
4. Buka **Settings > Pages**. Pada *Source* pilih **Deploy from a branch**,
   branch **main**, folder **/ (root)**, lalu **Save**.
5. Tunggu beberapa menit. Alamat situs: `https://NAMAPENGGUNA.github.io/informatika-fase-e/`

## Cara menambah materi

1. Simpan file HTML ke folder `materi/`. Hindari spasi pada nama file.
2. Jika file dibuat dari `topik-1.html`: salin, ganti nama, lalu isi.
   Navigasinya sudah terpasang.
3. Jika file HTML buatan sendiri: tempel dua baris ini tepat sebelum `</body>`:

       <script src="../assets/js/daftar-materi.js"></script>
       <script src="../assets/js/script.js"></script>

4. Buka `assets/js/daftar-materi.js`, salin satu blok `{ ... }`, ganti
   `file`, `elemen`, `judul`, `ringkasan`, dan pisahkan antarblok dengan koma.

GitHub membedakan huruf besar dan kecil: nama di `file` harus sama persis.
