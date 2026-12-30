import type { CategoryHubPagesPartial } from './types'

export const idCategoryHubPages: CategoryHubPagesPartial = {
  'ai-tools': {
    seo: {
      title: 'Alat Gambar AI Gratis di Perangkat – Tanpa Unggah | NanoImage',
      description:
        'Hapus latar belakang AI, penghapus objek, pemulihan foto lama, dan potong cerdas — semua berjalan langsung di browser Anda. Foto tidak pernah meninggalkan perangkat.',
      h1: 'Alat Gambar AI Langsung di Browser',
      hero:
        'Alat gambar AI yang tetap tidak mengunggah foto Anda. Model diunduh ke browser sekali saja, lalu semua pemrosesan berjalan lokal di perangkat Anda via WebGPU atau WASM.',
    },
    introMarkdown: `## Alat Gambar AI Lokal Tanpa Unggah ke Server

Sebagian besar situs AI mengunggah foto Anda ke server mereka, sedangkan [alat AI NanoImage](/tools/ai-tools) menjalankan model langsung di browser Anda memakai WebGPU atau WASM sehingga foto pribadi tetap aman di perangkat.

- [Penghapus Latar Belakang AI](/background-remover): Pisahkan subjek dari latar belakang dan unduh PNG transparan secara instan.
- [Penghapus Objek](/object-remover): Sapukan kuas pada orang atau benda yang mengganggu untuk merekonstruksi latar.
- [Pulihkan Foto Lama](/photo-restore): Tajamkan foto pudar dan beri warna pada foto hitam-putih keluarga.
- [Potong Gambar](/crop-image): Potong otomatis ke rasio yang diinginkan.`,
    scenarios: [
      { question: 'Butuh PNG transparan?', toolSlug: 'background-remover' },
      { question: 'Ingin menghapus objek atau watermark?', toolSlug: 'object-remover' },
      { question: 'Ingin memulihkan atau mewarnai foto lama?', toolSlug: 'photo-restore' },
      { question: 'Butuh potong gambar atau blur?', toolSlug: 'crop-image' },
      { question: 'Butuh gambar yang lebih besar dan tajam?', toolSlug: 'upscale-image' },
    ],
    faqs: [
      { q: 'Apakah alat AI ini benar-benar gratis?', a: 'Ya, gratis tanpa pendaftaran dan tanpa watermark karena pemrosesan berjalan di perangkat Anda sendiri.' },
      { q: 'Apakah alat AI mengunggah gambar saya?', a: 'Tidak. Bobot model hanya diunduh sekali dan disimpan di cache browser; foto Anda tidak pernah dikirim ke server.' },
      { q: 'Mengapa pemakaian pertama butuh waktu lebih lama?', a: 'Penggunaan pertama mengunduh file model AI (sekitar 168 MB untuk RMBG-1.4) ke cache browser agar pemakaian selanjutnya instan.' },
      { q: 'Browser apa yang paling cepat?', a: 'Chrome dan Edge menggunakan WebGPU untuk kecepatan maksimal, sedangkan Firefox dan Safari memakai WASM.' },
    ],
    howItWorks: [
      'Pilih alat AI — pada pemakaian pertama, bobot model disimpan di cache browser.',
      'Masukkan gambar Anda — semua inferensi berjalan lokal dengan WebGPU atau WASM.',
      'Pratinjau dan unduh hasil resolusi penuh, gratis dan tanpa watermark.',
    ],
  },
  'optimize-images': {
    seo: {
      title: 'Optimalkan Gambar Online – Kompres, Ubah Ukuran & Perbesar',
      description:
        'Optimalkan gambar online secara gratis. Kompres, ubah ukuran, kompres massal, dan perbesar file JPG, PNG, WebP, dan GIF langsung di browser tanpa unggah.',
      h1: 'Optimalkan Gambar Online',
      hero:
        'Jadikan gambar lebih ringan, tajam, dan mudah dibagikan. Gunakan alat browser gratis untuk mengompres, mengubah ukuran, atau memperbesar gambar tanpa mengunggah file.',
    },
    introMarkdown: `## Optimalkan gambar online agar situs lebih cepat dan lolos batas unggahan

File gambar yang terlalu besar memperlambat situs web, memenuhi lampiran email, dan gagal diunggah ke formulir resmi. Kategori [alat optimasi gambar](/tools/optimize-images) NanoImage membantu Anda memproses semuanya di browser.

- [Kompres Gambar Online](/compress-image): Perkecil ukuran file dengan cepat, atau pilih target tepat seperti [100KB](/compress-image-to-100kb), [200KB](/compress-image-to-200kb), [500KB](/compress-image-to-500kb), atau [1MB](/compress-image-to-1mb).
- [Ubah Ukuran Gambar](/resize-image): Atur lebar dan tinggi dalam piksel atau persentase.
- [Kompres Massal](/batch-compress): Proses puluhan foto sekaligus dan unduh dalam satu ZIP.
- [Perbesar Gambar](/upscale-image): Perjelas gambar beresolusi rendah hingga 2x–4x.`,
    scenarios: [
      { question: 'Butuh ukuran file lebih kecil?', toolSlug: 'compress-image' },
      { question: 'Harus pas di bawah batas 100KB?', toolSlug: 'compress-image-to-100kb' },
      { question: 'Harus pas di bawah batas 200KB?', toolSlug: 'compress-image-to-200kb' },
      { question: 'Perlu dimensi piksel baru?', toolSlug: 'resize-image' },
      { question: 'Perlu memproses banyak file sekaligus?', toolSlug: 'batch-compress' },
      { question: 'Butuh gambar yang lebih besar?', toolSlug: 'upscale-image' },
    ],
    faqs: [
      { q: 'Apakah alat optimasi NanoImage gratis?', a: 'Ya, semua alat kompres, ubah ukuran, kompres massal, dan perbesar gratis tanpa daftar akun.' },
      { q: 'Sebaiknya kompres atau ubah ukuran dulu?', a: 'Ubah ukuran dulu jika dimensi terlalu besar untuk platform, lalu kompres agar ukuran file pas.' },
      { q: 'Apakah kompresi menurunkan kualitas gambar?', a: 'Pada kualitas 80–92 untuk JPG/WebP, foto tetap terlihat hampir identik dengan ukuran jauh lebih kecil.' },
      { q: 'Apakah file saya diunggah ke server?', a: 'Tidak, semua optimasi dilakukan secara lokal di browser Anda.' },
    ],
    howItWorks: [
      'Unggah atau seret gambar di browser — tidak perlu akun.',
      'Pilih pengaturan kompresi, ubah ukuran, massal, atau perbesar lalu lihat pratinjau.',
      'Unduh langsung hasilnya atau lanjutkan ke konversi maupun hapus EXIF.',
    ],
  },
  'edit-images': {
    seo: {
      title: 'Edit Gambar Online – Potong, Putar, Balik & Tingkatkan Kualitas',
      description:
        'Edit gambar online gratis. Potong, putar, balik, tambah teks, ubah latar belakang, tingkatkan foto, dan buat pasfoto langsung di browser tanpa watermark.',
      h1: 'Edit Gambar Online',
      hero:
        'Lakukan pengeditan gambar cepat tanpa instal aplikasi. Potong, putar, balik, tambah teks, ganti latar belakang, dan perbaiki warna secara lokal di browser.',
    },
    introMarkdown: `## Edit gambar online tanpa menginstal perangkat lunak

Untuk tugas pengeditan harian, Anda tidak butuh editor foto yang berat. Semua alat [edit gambar online](/tools/edit-images) NanoImage—mulai dari [Potong Gambar](/crop-image), [Putar](/rotate-image), [Balik](/flip-image), [Tambah Teks](/add-text), [Ubah Latar](/change-background), [Tingkatkan Kualitas](/enhance-image), [Ubah Warna](/change-color), hingga [Foto Paspor / Pasfoto](/passport-photo)—berjalan instan di browser.`,
    scenarios: [
      { question: 'Perlu memangkas atau mengubah rasio aspek?', toolSlug: 'crop-image' },
      { question: 'Foto miring atau terbalik?', toolSlug: 'rotate-image' },
      { question: 'Butuh efek cermin?', toolSlug: 'flip-image' },
      { question: 'Perlu menambah tulisan atau label?', toolSlug: 'add-text' },
      { question: 'Butuh latar belakang polos yang rapi?', toolSlug: 'change-background' },
      { question: 'Perlu perbaikan kecerahan cepat?', toolSlug: 'enhance-image' },
      { question: 'Butuh pasfoto, paspor, atau visa?', toolSlug: 'passport-photo' },
    ],
    faqs: [
      { q: 'Apakah saya harus menginstal software?', a: 'Tidak. Semua alat berjalan di browser web pada desktop maupun ponsel.' },
      { q: 'Apa bedanya potong (crop) dan ubah ukuran (resize)?', a: 'Potong membuang bagian tepi gambar untuk mengubah bingkai, sedangkan ubah ukuran mengubah dimensi seluruh gambar.' },
      { q: 'Apakah ada watermark pada hasil unduhan?', a: 'Tidak pernah. NanoImage mengekspor hasil bersih tanpa watermark.' },
    ],
    howItWorks: [
      'Buka alat edit yang Anda butuhkan — potong, putar, balik, atau tambah teks.',
      'Unggah gambar dan sesuaikan pengaturan langsung di browser.',
      'Unduh file hasil edit, lalu ubah ukuran atau kompres bila diperlukan.',
    ],
  },
  'convert-formats': {
    seo: {
      title: 'Konversi Format Gambar Online – JPG, PNG, WebP, PDF',
      description:
        'Konversi format gambar online gratis. Ubah file JPG, PNG, WebP, GIF, HEIC, AVIF, dan PDF di browser tanpa daftar dengan unduhan instan.',
      h1: 'Konversi Format Gambar Online',
      hero:
        'Ubah gambar ke format yang Anda perlukan. Konversi JPG, PNG, WebP, HEIC, AVIF, dan PDF langsung di browser Anda.',
    },
    introMarkdown: `## Konversi format gambar untuk web, dokumen, dan berbagi

Setiap kebutuhan membutuhkan format berbeda: JPG untuk foto umum, PNG untuk transparansi, [WebP](/convert-to-webp) untuk kecepatan web, dan [Gambar ke PDF](/image-to-pdf) untuk dokumen resmi. Tersedia pula [HEIC ke JPG](/heic-to-jpg) dan [AVIF ke PNG](/avif-to-png) lokal.`,
    scenarios: [
      { question: 'Belum yakin konverter mana yang dipakai?', toolSlug: 'convert-image' },
      { question: 'Butuh file web WebP yang lebih kecil?', toolSlug: 'convert-to-webp' },
      { question: 'Perlu menggabungkan gambar menjadi PDF?', toolSlug: 'image-to-pdf' },
      { question: 'File masih terlalu besar setelah dikonversi?', toolSlug: 'compress-image' },
    ],
    faqs: [
      { q: 'JPG vs PNG vs WebP — mana yang harus dipakai?', a: 'JPG untuk foto, PNG untuk transparansi dan grafis tajam, dan WebP untuk file web lebih ringan.' },
      { q: 'Bisakah mengubah banyak gambar ke PDF sekaligus?', a: 'Ya, Gambar ke PDF menggabungkan hingga 20 gambar menjadi satu PDF dengan kontrol margin dan halaman.' },
      { q: 'Apakah konversi diproses secara lokal?', a: 'Ya, file diproses langsung di browser Anda tanpa dikirim ke server.' },
    ],
    howItWorks: [
      'Pilih alat konversi — Konverter Gambar, ke WebP, atau ke PDF.',
      'Unggah file dan pilih format output serta kualitas.',
      'Unduh file hasil konversi satuan atau sebagai arsip ZIP.',
    ],
  },
  'create-more': {
    seo: {
      title: 'Buat Gambar Online – GIF, Meme, Kolase & Grid Foto',
      description:
        'Buat gambar online gratis. Buat GIF animasi, meme, kolase foto, grid foto, dan grid melukis di browser Anda tanpa daftar dan tanpa watermark.',
      h1: 'Buat Gambar Online',
      hero:
        'Ubah foto Anda menjadi visual siap bagikan. Buat GIF, meme, kolase, grid foto, dan grid melukis dengan alat browser gratis.',
    },
    introMarkdown: `## Buat GIF, meme, kolase, dan grid siap bagikan

Kategori [buat gambar online](/tools/create-more) menyediakan [Pembuat GIF](/gif-maker), [Tambah Teks ke Gambar](/add-text), [Pembuat Kolase](/image-collage), serta [Pembuat Grid Melukis](/grid-maker) langsung di browser Anda.`,
    scenarios: [
      { question: 'Butuh GIF animasi?', toolSlug: 'gif-maker' },
      { question: 'Perlu teks bergaya meme?', toolSlug: 'add-text' },
      { question: 'Ingin menggabungkan beberapa foto?', toolSlug: 'image-collage' },
      { question: 'Butuh tata letak grid yang rapi?', toolSlug: 'image-collage' },
      { question: 'Butuh grid referensi untuk menggambar?', toolSlug: 'grid-maker' },
    ],
    faqs: [
      { q: 'Apakah hasil unduhan diberi watermark?', a: 'Tidak. NanoImage tidak pernah menambahkan watermark ke gambar atau GIF Anda.' },
      { q: 'Apa bedanya kolase dan grid foto?', a: 'Kolase menawarkan tata letak bebas dengan stiker & bingkai, sedangkan grid foto fokus pada kotak-kotak yang rata.' },
    ],
    howItWorks: [
      'Buka Pembuat GIF, Generator Meme, Kolase, atau Grid.',
      'Unggah gambar atau atur tata letak langsung di browser.',
      'Unduh hasil kreasi Anda tanpa watermark.',
    ],
  },
  'privacy-protection': {
    seo: {
      title: 'Lindungi Privasi Gambar Online – Hapus EXIF, Blur & Watermark',
      description:
        'Lindungi detail sensitif sebelum membagikan gambar. Hapus metadata EXIF, buramkan wajah, pikselasi area pribadi, dan tambah watermark di browser.',
      h1: 'Privasi & Perlindungan Gambar',
      hero:
        'Amankan informasi sensitif sebelum mengunggah foto. Hapus metadata, buramkan area pribadi, pikselasi pelat nomor atau wajah, dan tambah watermark di browser.',
    },
    introMarkdown: `## Lindungi gambar Anda sebelum dibagikan secara online

Foto sering menyimpan lokasi GPS, detail kamera, dan informasi sensitif yang terlihat di layar. Gunakan alat [privasi gambar](/tools/privacy-protection) untuk [menghapus data EXIF](/remove-exif), [memburamkan gambar](/blur-image), [mempikselasi area rahasia](/pixelate-image), dan [menambah watermark](/add-watermark).`,
    scenarios: [
      { question: 'Perlu menghapus metadata GPS tersembunyi?', toolSlug: 'remove-exif' },
      { question: 'Perlu menyembunyikan wajah atau pelat nomor?', toolSlug: 'blur-image' },
      { question: 'Perlu sensor blok piksel yang tegas?', toolSlug: 'pixelate-image' },
      { question: 'Perlu melindungi hak cipta foto?', toolSlug: 'add-watermark' },
    ],
    faqs: [
      { q: 'Apa itu data EXIF?', a: 'EXIF adalah metadata tertanam pada foto seperti setelan kamera, tanggal, waktu, dan koordinat GPS.' },
      { q: 'Blur vs pikselasi — mana yang lebih baik?', a: 'Blur tampak alami untuk wajah; pikselasi lebih tegas untuk menyensor teks, KTP, dan angka.' },
      { q: 'Apakah memburamkan gambar otomatis menghapus EXIF?', a: 'Tidak. Hapus metadata secara terpisah menggunakan alat Hapus EXIF.' },
    ],
    howItWorks: [
      'Pilih alat Buramkan, Pikselasi, Hapus EXIF, atau Tambah Watermark.',
      'Sensor detail sensitif atau bersihkan metadata secara lokal.',
      'Unduh gambar yang sudah aman untuk dibagikan.',
    ],
  },
  'video-tools': {
    seo: {
      title: 'Alat video untuk membuat GIF berukuran kecil',
      description:
        'Pilih durasi, lebar, dan laju bingkai untuk klip reaksi atau rekaman layar. Kompres GIF jika ukurannya melebihi batas unggahan.',
      h1: 'Alat video untuk membuat GIF berukuran kecil',
      hero:
        'Untuk GIF reaksi, pertahankan momen saat ekspresi berubah. Untuk tutorial, tunjukkan klik dan hasilnya. Potong jeda sebelum menurunkan kualitas.',
    },
    introMarkdown: `## Pilih pengaturan sesuai gerakan

Buka [Video ke GIF](/video-to-gif) dan pilih cuplikan hingga 15 detik. Untuk obrolan, coba 2 detik, lebar 320 piksel, dan 10 fps. Jika gerakan tampak meloncat saat diulang, pilih akhir yang mirip dengan bingkai pertama.

Untuk teks menu, coba lebar 480 piksel dan 5 fps. Untuk gerakan tangan yang cepat, coba 15 fps. Pada kecepatan normal, klip 3 detik dengan 5, 10, atau 15 fps menghasilkan 15, 30, atau 45 bingkai. Semakin banyak bingkai, biasanya semakin besar berkasnya.

Sudah punya GIF? Gunakan [Kompres GIF](/gif-compressor) untuk memperkecil dimensi atau mengurangi jumlah warna. Periksa teks kecil dan gradasi sebelum menyimpan.`,
    scenarios: [
      { question: 'Ingin membuat GIF dari video?', toolSlug: 'video-to-gif' },
      { question: 'Ukuran GIF terlalu besar?', toolSlug: 'gif-compressor' },
      { question: 'Butuh emoji atau stiker Discord?', toolSlug: 'compress-gif-for-discord' },
    ],
    faqs: [
      { q: 'Apakah menambah lebar bisa memperjelas teks yang buram?', a: 'Lebar yang lebih besar bisa mempertahankan detail rekaman yang tajam. Jika sumbernya buram, perbesar area yang diinginkan lalu rekam ulang.' },
      { q: 'Mana yang perlu dikurangi lebih dulu, lebar atau fps?', a: 'Untuk teks, turunkan fps terlebih dahulu. Untuk gerakan cepat, coba kurangi lebar.' },
      { q: 'Bisakah ukuran berkas dihitung dari jumlah bingkai?', a: 'Isi gambar juga berpengaruh. Latar diam biasanya lebih mudah dikompres daripada kerumunan yang bergerak. Periksa ukuran hasil ekspor.' },
    ],
    howItWorks: [
      'Pilih video dan tandai awal serta akhir gerakan.',
      'Atur lebar dan fps, lalu lihat dua putaran.',
      'Unduh GIF dan kompres jika melebihi batas unggahan.',
    ],
  },
}
