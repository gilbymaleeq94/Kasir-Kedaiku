const formatRupiah = (angka) => 'Rp ' + Math.round(angka).toLocaleString('id-ID');

const DATA_PRODUK = {
  'kopi-susu-aren': {
    id: 'kopi-susu-aren',
    name: 'Kopi Susu Aren Spesial',
    category: 'Espresso Base',
    price: 22000,
    img: '../assets/card-1.png',
    desc: 'Espresso ganda premium dipadukan dengan susu sapi murni pilihan dan manis khas gula aren organik nusantara yang lembut. Diracik langsung oleh barista KedaiKu untuk kenikmatan optimal di setiap tegukan.'
  },
  'caramel-macchiato': {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'Espresso Base',
    price: 28000,
    img: '../assets/caramel.jpg',
    desc: 'Krim lembut, sirup karamel bakar dengan sentuhan vanilla madu dan shot espresso bold. Perpaduan manis gurih dan aroma karamel yang memikat di setiap seruputan.'
  },
  'hazelnut-iced-coffee': {
    id: 'hazelnut-iced-coffee',
    name: 'Hazelnut Iced Coffee',
    category: 'Espresso Base',
    price: 26000,
    img: '../assets/hazelnut-iced-coffee.jpg',
    desc: 'Perpaduan espresso ganda dengan sirup hazelnut premium, susu segar creamy, dan es kristal dingin. Memberikan sensasi nutty yang harum dan menyegarkan di setiap tegukan.'
  },
  'v60-gayo': {
    id: 'hazelnut-iced-coffee',
    name: 'Hazelnut Iced Coffee',
    category: 'Espresso Base',
    price: 26000,
    img: '../assets/hazelnut-iced-coffee.jpg',
    desc: 'Perpaduan espresso ganda dengan sirup hazelnut premium, susu segar creamy, dan es kristal dingin. Memberikan sensasi nutty yang harum dan menyegarkan di setiap tegukan.'
  },
  'choco-croissant': {
    id: 'choco-croissant',
    name: 'Choco Croissant',
    category: 'Pastry & Toast',
    price: 25000,
    img: '../assets/card-3.png',
    desc: 'Pastry renyah berlapis dengan isian dark chocolate couverture premium dan taburan almond panggang renyah. Selalu dihangatkan sebelum disajikan agar cokelatnya lumer.'
  },
  'matcha-oat-latte': {
    id: 'matcha-oat-latte',
    name: 'Matcha Oat Latte',
    category: 'Non-Coffee',
    price: 32000,
    img: '../assets/card-4.png',
    desc: 'Matcha murni Uji Jepang berkualitas tinggi dipadukan dengan susu gandum (oat milk) lembut, diseduh secara seksama dengan buih microfoam halus. Memberikan kesegaran alami.'
  },
  'toast-beef-truffle': {
    id: 'toast-beef-truffle',
    name: 'Toast Beef Truffle',
    category: 'Pastry & Toast',
    price: 35000,
    img: '../assets/card-5.png',
    desc: 'Roti brioche panggang mentega tebal dengan sliced beef asap lembut, lelehan keju mozarella & cheddar, serta sentuhan aroma minyak truffle asli. Gurih dan mengenyangkan.'
  }
};

const parameterUrl = new URLSearchParams(window.location.search);
let idProdukSaatIni = parameterUrl.get('id');

if (!idProdukSaatIni || !DATA_PRODUK[idProdukSaatIni]) {
  const namaKueri = (parameterUrl.get('name') || '').toLowerCase();
  const idCocok = Object.keys(DATA_PRODUK).find(k => DATA_PRODUK[k].name.toLowerCase().includes(namaKueri));
  idProdukSaatIni = idCocok || 'kopi-susu-aren';
}

const produk = DATA_PRODUK[idProdukSaatIni];

let jumlahPorsi = 1;
let biayaTambahanUkuran = 0;
let labelUkuran = 'Regular (350ml)';
let labelGula = 'Normal (100%)';
let biayaTambahanSusu = 0;
let labelSusu = 'Fresh Milk';

const elemenFotoUtama = document.getElementById('foto-utama');
const elemenNamaProduk = document.getElementById('nama-produk');
const elemenHargaProduk = document.getElementById('harga-produk');
const elemenKategoriProduk = document.getElementById('kategori-produk');
const elemenDeskripsiProduk = document.getElementById('deskripsi-produk');

const elemenFotoMini = document.getElementById('mini-img');
const elemenNamaMini = document.getElementById('mini-nama');
const elemenVarianMini = document.getElementById('mini-varian');
const inputJumlah = document.getElementById('input-jumlah');
const tombolKurang = document.getElementById('btn-kurang');
const tombolTambah = document.getElementById('btn-tambah');
const elemenTotalHarga = document.getElementById('total-harga');
const inputCatatan = document.getElementById('input-catatan');
const tombolTambahKeranjang = document.getElementById('btn-keranjang');
const tombolBeliLangsung = document.getElementById('btn-beli');

function hitungTotalHarga() {
  const hargaSatuan = produk.price + biayaTambahanUkuran + biayaTambahanSusu;
  const total = hargaSatuan * jumlahPorsi;

  if (elemenHargaProduk) elemenHargaProduk.textContent = formatRupiah(hargaSatuan);
  if (elemenTotalHarga) elemenTotalHarga.textContent = formatRupiah(total);

  if (elemenVarianMini) {
    const bagianVarian = [labelUkuran?.split(' ')[0], labelGula?.split(' ')[0], labelSusu?.split(' ')[0]].filter(Boolean);
    elemenVarianMini.textContent = bagianVarian.join(' • ');
  }
}

function inisialisasiHalaman() {
  document.title = `${produk.name} – KedaiKu`;

  if (elemenNamaProduk) elemenNamaProduk.textContent = produk.name;
  if (elemenKategoriProduk) elemenKategoriProduk.textContent = produk.category;
  if (elemenDeskripsiProduk) elemenDeskripsiProduk.textContent = produk.desc;

  if (elemenFotoUtama) { elemenFotoUtama.src = produk.img; elemenFotoUtama.alt = produk.name; }
  if (elemenFotoMini) { elemenFotoMini.src = produk.img; elemenFotoMini.alt = produk.name; }
  if (elemenNamaMini) elemenNamaMini.textContent = produk.name;

  const apakahPastry = produk.category === 'Pastry & Toast';
  const blokGula = document.getElementById('pilihan-gula')?.closest('.opsi-blok');
  const blokSusu = document.getElementById('pilihan-susu')?.closest('.opsi-blok');
  if (blokGula) blokGula.style.display = apakahPastry ? 'none' : 'block';
  if (blokSusu) blokSusu.style.display = apakahPastry ? 'none' : 'block';
  if (apakahPastry) {
    labelGula = '';
    labelSusu = '';
    biayaTambahanSusu = 0;
  }

  hitungTotalHarga();
}

document.querySelectorAll('#pilihan-ukuran .opsi-btn').forEach(tombol => {
  tombol.addEventListener('click', () => {
    document.querySelectorAll('#pilihan-ukuran .opsi-btn').forEach(b => b.classList.remove('is-active'));
    tombol.classList.add('is-active');
    biayaTambahanUkuran = +tombol.dataset.val;
    labelUkuran = tombol.dataset.label;
    const el = document.getElementById('teks-ukuran');
    if (el) el.textContent = labelUkuran;
    hitungTotalHarga();
  });
});

document.querySelectorAll('#pilihan-gula .opsi-btn').forEach(tombol => {
  tombol.addEventListener('click', () => {
    document.querySelectorAll('#pilihan-gula .opsi-btn').forEach(b => b.classList.remove('is-active'));
    tombol.classList.add('is-active');
    labelGula = tombol.dataset.label;
    const el = document.getElementById('teks-gula');
    if (el) el.textContent = labelGula;
    hitungTotalHarga();
  });
});

document.querySelectorAll('#pilihan-susu .opsi-btn').forEach(tombol => {
  tombol.addEventListener('click', () => {
    document.querySelectorAll('#pilihan-susu .opsi-btn').forEach(b => b.classList.remove('is-active'));
    tombol.classList.add('is-active');
    biayaTambahanSusu = +tombol.dataset.val;
    labelSusu = tombol.dataset.label;
    const el = document.getElementById('teks-susu');
    if (el) el.textContent = labelSusu;
    hitungTotalHarga();
  });
});

if (tombolKurang) {
  tombolKurang.addEventListener('click', () => {
    jumlahPorsi = Math.max(1, jumlahPorsi - 1);
    if (inputJumlah) inputJumlah.value = jumlahPorsi;
    hitungTotalHarga();
  });
}

if (tombolTambah) {
  tombolTambah.addEventListener('click', () => {
    jumlahPorsi = Math.min(99, jumlahPorsi + 1);
    if (inputJumlah) inputJumlah.value = jumlahPorsi;
    hitungTotalHarga();
  });
}

if (tombolTambahKeranjang) {
  tombolTambahKeranjang.addEventListener('click', () => {
    const catatan = inputCatatan ? inputCatatan.value.trim() : '';
    const teksCatatan = catatan ? `\n• Catatan: "${catatan}"` : '';
    const totalTeks = elemenTotalHarga ? elemenTotalHarga.textContent : '';

    const hargaSatuan = produk.price + (biayaTambahanUkuran || 0) + (biayaTambahanSusu || 0);
    const itemKeranjang = {
      id: produk.id,
      nama: produk.name,
      name: produk.name,
      harga: hargaSatuan,
      price: hargaSatuan,
      foto: produk.img,
      img: produk.img,
      jumlah: jumlahPorsi,
      qty: jumlahPorsi,
      ukuran: labelUkuran,
      size: labelUkuran,
      gula: labelGula,
      sugar: labelGula,
      susu: labelSusu,
      milk: labelSusu,
      catatan: catatan,
      note: catatan,
      dipilih: true,
      selected: true
    };

    let daftarKeranjang = [];
    try {
      const tersimpan = sessionStorage.getItem('kedaiku_cart');
      if (tersimpan) daftarKeranjang = JSON.parse(tersimpan);
      if (!Array.isArray(daftarKeranjang)) daftarKeranjang = [];
    } catch (kesalahan) {
      daftarKeranjang = [];
    }

    const indeksCocok = daftarKeranjang.findIndex(i =>
      i.id === itemKeranjang.id &&
      (i.ukuran || i.size) === (itemKeranjang.ukuran) &&
      (i.gula || i.sugar) === (itemKeranjang.gula) &&
      (i.susu || i.milk) === (itemKeranjang.susu) &&
      (i.catatan || i.note) === (itemKeranjang.catatan)
    );

    if (indeksCocok > -1) {
      daftarKeranjang[indeksCocok].jumlah = (daftarKeranjang[indeksCocok].jumlah || daftarKeranjang[indeksCocok].qty || 1) + jumlahPorsi;
      daftarKeranjang[indeksCocok].qty = daftarKeranjang[indeksCocok].jumlah;
    } else {
      daftarKeranjang.unshift(itemKeranjang);
    }
    sessionStorage.setItem('kedaiku_cart', JSON.stringify(daftarKeranjang));

    const itemCheckout = {
      id: produk.id,
      nama: produk.name,
      name: produk.name,
      harga: produk.price,
      price: produk.price,
      foto: produk.img,
      img: produk.img,
      jumlah: jumlahPorsi,
      qty: jumlahPorsi,
      ukuran: labelUkuran,
      size: labelUkuran,
      gula: labelGula,
      sugar: labelGula,
      susu: labelSusu,
      milk: labelSusu,
      catatan: catatan,
      note: catatan,
      subtotal: hargaSatuan * jumlahPorsi
    };
    sessionStorage.setItem('kedaiku_checkout_item', JSON.stringify(itemCheckout));
    alert(`Berhasil menambahkan ke keranjang KedaiKu!\n• ${jumlahPorsi}x ${produk.name}\n• Varian: ${labelUkuran}${labelGula ? ', ' + labelGula : ''}${labelSusu ? ', ' + labelSusu : ''}${teksCatatan}\n• Total: ${totalTeks}\n\nAnda dapat melanjutkan belanja atau membuka menu Keranjang.`);
  });
}

if (tombolBeliLangsung) {
  tombolBeliLangsung.addEventListener('click', () => {
    const catatan = inputCatatan ? inputCatatan.value.trim() : '';
    const hargaSatuan = produk.price + (biayaTambahanUkuran || 0) + (biayaTambahanSusu || 0);
    const itemCheckout = {
      id: produk.id,
      nama: produk.name,
      name: produk.name,
      harga: produk.price,
      price: produk.price,
      foto: produk.img,
      img: produk.img,
      jumlah: jumlahPorsi,
      qty: jumlahPorsi,
      ukuran: labelUkuran,
      size: labelUkuran,
      gula: labelGula,
      sugar: labelGula,
      susu: labelSusu,
      milk: labelSusu,
      catatan: catatan,
      note: catatan,
      subtotal: hargaSatuan * jumlahPorsi
    };
    sessionStorage.setItem('kedaiku_checkout_item', JSON.stringify(itemCheckout));
    window.location.href = '../checkout/checkout.html';
  });
}

function periksaStatusMasuk() {
  const dataPenggunaTersimpan = sessionStorage.getItem('kedaiku_user');
  const elemenMasuk = document.getElementById('header-auth');
  const elemenProfil = document.getElementById('header-profile');
  const elemenNamaPengguna = document.getElementById('header-username');
  const elemenNamaMenu = document.getElementById('menu-user-name');

  if (dataPenggunaTersimpan) {
    try {
      const pengguna = JSON.parse(dataPenggunaTersimpan);
      if (pengguna && pengguna.isLoggedIn) {
        if (elemenMasuk) elemenMasuk.style.display = 'none';
        if (elemenProfil) elemenProfil.style.display = 'inline-flex';
        const namaTampilan = pengguna.nama || pengguna.name || 'Gilby';
        if (elemenNamaPengguna) elemenNamaPengguna.textContent = namaTampilan;
        if (elemenNamaMenu) elemenNamaMenu.textContent = namaTampilan;
        return;
      }
    } catch (kesalahan) {}
  }

  if (elemenMasuk) elemenMasuk.style.display = 'flex';
  if (elemenProfil) elemenProfil.style.display = 'none';
}

const elemenProfilHeader = document.getElementById('header-profile');
if (elemenProfilHeader) {
  elemenProfilHeader.addEventListener('click', (peristiwa) => {
    if (peristiwa.target.closest('#btn-logout') || peristiwa.target.closest('a')) return;
    window.location.href = '../profile/profile.html';
  });
}

document.addEventListener('click', (peristiwa) => {
  if (elemenProfilHeader && !elemenProfilHeader.contains(peristiwa.target)) {
    elemenProfilHeader.classList.remove('is-open');
  }
});

const tombolKeluar = document.getElementById('btn-logout');
if (tombolKeluar) {
  tombolKeluar.addEventListener('click', () => {
    sessionStorage.removeItem('kedaiku_user');
    localStorage.removeItem('kedaiku_user');
    if (elemenProfilHeader) elemenProfilHeader.classList.remove('is-open');
    periksaStatusMasuk();
  });
}

inisialisasiHalaman();
periksaStatusMasuk();
