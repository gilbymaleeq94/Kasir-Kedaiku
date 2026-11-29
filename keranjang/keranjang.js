const DAFTAR_ITEM_BAWAAN = [
  {
    id: 'kopi-susu-aren',
    nama: 'Kopi Susu Aren Spesial',
    name: 'Kopi Susu Aren Spesial',
    harga: 28000,
    price: 28000,
    foto: '../assets/card-1.png',
    img: '../assets/card-1.png',
    jumlah: 1,
    qty: 1,
    ukuran: 'Large (500ml)',
    size: 'Large (500ml)',
    gula: 'Normal Sugar',
    sugar: 'Normal Sugar',
    susu: 'Fresh Milk',
    milk: 'Fresh Milk',
    catatan: 'Less ice',
    note: 'Less ice',
    dipilih: true,
    selected: true
  },
  {
    id: 'hazelnut-iced-coffee',
    nama: 'Hazelnut Iced Coffee',
    name: 'Hazelnut Iced Coffee',
    harga: 26000,
    price: 26000,
    foto: '../assets/hazelnut-iced-coffee.jpg',
    img: '../assets/hazelnut-iced-coffee.jpg',
    jumlah: 1,
    qty: 1,
    ukuran: 'Regular (350ml)',
    size: 'Regular (350ml)',
    gula: 'Normal Sugar',
    sugar: 'Normal Sugar',
    susu: 'Fresh Milk',
    milk: 'Fresh Milk',
    catatan: '',
    note: '',
    dipilih: true,
    selected: true
  }
];

let daftarKeranjang = [];
try {
  const tersimpan = sessionStorage.getItem('kedaiku_cart');
  if (tersimpan) {
    const dataTerurai = JSON.parse(tersimpan);
    if (Array.isArray(dataTerurai) && dataTerurai.length > 0) {
      daftarKeranjang = dataTerurai;
    } else if (Array.isArray(dataTerurai) && dataTerurai.length === 0) {
      daftarKeranjang = [];
    } else {
      daftarKeranjang = DAFTAR_ITEM_BAWAAN.slice();
    }
  } else {
    daftarKeranjang = DAFTAR_ITEM_BAWAAN.slice();
  }
} catch (kesalahan) {
  daftarKeranjang = DAFTAR_ITEM_BAWAAN.slice();
}

let kuponAktif = 'KEDAIHEMAT';
let persenDiskonKupon = 0.3;
const BIAYA_LAYANAN = 1000;

function formatRupiah(angka) {
  return 'Rp ' + Math.round(angka).toLocaleString('id-ID');
}

function simpanKeranjang() {
  try {
    sessionStorage.setItem('kedaiku_cart', JSON.stringify(daftarKeranjang));
  } catch (kesalahan) {}
}

const kontainerDaftar = document.getElementById('daftar-keranjang');
const kotakDaftar = document.getElementById('box-daftar-item');
const kotakKosong = document.getElementById('keranjang-kosong');
const lencanaTotalItem = document.getElementById('badge-total-item');
const centangPilihSemua = document.getElementById('pilih-semua');
const labelPilihSemua = document.getElementById('label-pilih-semua');
const tombolHapusTerpilih = document.getElementById('btn-hapus-terpilih');

const labelRingkasanJumlah = document.getElementById('label-ringkasan-qty');
const elemenSubtotalRingkasan = document.getElementById('ringkasan-subtotal');
const elemenBarisDiskon = document.getElementById('baris-diskon');
const elemenDiskonRingkasan = document.getElementById('ringkasan-diskon');
const elemenLayananRingkasan = document.getElementById('ringkasan-layanan');
const elemenTotalRingkasan = document.getElementById('ringkasan-total');
const tombolCheckout = document.getElementById('btn-checkout');

const inputKodeKupon = document.getElementById('input-kupon');
const tombolTerapkanKupon = document.getElementById('btn-terapkan-kupon');
const elemenPesanKupon = document.getElementById('kupon-pesan');

function tampilkanKeranjang() {
  if (!kontainerDaftar) return;

  if (daftarKeranjang.length === 0) {
    if (kotakDaftar) kotakDaftar.style.display = 'none';
    if (kotakKosong) kotakKosong.style.display = 'block';
    if (lencanaTotalItem) lencanaTotalItem.textContent = '0 Menu';
    perbaruiRingkasanBelanja();
    return;
  }

  if (kotakDaftar) kotakDaftar.style.display = 'block';
  if (kotakKosong) kotakKosong.style.display = 'none';
  if (lencanaTotalItem) lencanaTotalItem.textContent = `${daftarKeranjang.length} Menu`;

  kontainerDaftar.innerHTML = '';

  daftarKeranjang.forEach((item, indeks) => {
    const elemenItem = document.createElement('div');
    const apakahDipilih = item.dipilih !== false && item.selected !== false;
    elemenItem.className = 'keranjang-item' + (apakahDipilih ? '' : ' is-dimmed');

    const namaProduk = item.nama || item.name;
    const fotoMentah = item.foto || item.img || '../assets/card-1.png';
    const fotoProduk = fotoMentah === 'caramel.jpg' ? '../assets/caramel.jpg' : (fotoMentah.startsWith('assets/') ? '../' + fotoMentah : fotoMentah);
    const hargaSatuan = item.harga || item.price || 0;
    const jumlahItem = item.jumlah || item.qty || 1;
    const catatanItem = item.catatan || item.note;

    const teksVarian = [
      item.ukuran || item.size,
      item.gula || item.sugar,
      item.susu || item.milk
    ].filter(Boolean).join(' • ') || 'Varian Standar';

    const subtotal = hargaSatuan * jumlahItem;

    elemenItem.innerHTML = `
      <div class="item-pilih">
        <input type="checkbox" data-index="${indeks}" ${apakahDipilih ? 'checked' : ''} aria-label="Pilih ${namaProduk}">
      </div>
      <div class="item-gambar-box">
        <img src="${fotoProduk}" alt="${namaProduk}">
      </div>
      <div class="item-detail">
        <div class="item-top">
          <h3 class="item-nama">${namaProduk}</h3>
          <button type="button" class="item-hapus-btn" data-index="${indeks}" title="Hapus item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
        <div class="item-varian">${teksVarian}</div>
        ${catatanItem ? `
          <div class="item-catatan-box">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            <span>"${catatanItem}"</span>
          </div>
        ` : ''}
        <div class="item-bawah">
          <div class="item-harga-box">
            <span class="item-harga-satuan">${formatRupiah(hargaSatuan)} / cup</span>
            <strong class="item-subtotal">${formatRupiah(subtotal)}</strong>
          </div>
          <div class="item-stepper">
            <button type="button" class="stepper-btn btn-minus" data-index="${indeks}" aria-label="Kurangi kuantitas">−</button>
            <input type="text" class="stepper-input" value="${jumlahItem}" readonly>
            <button type="button" class="stepper-btn btn-plus" data-index="${indeks}" aria-label="Tambah kuantitas">+</button>
          </div>
        </div>
      </div>
    `;

    kontainerDaftar.appendChild(elemenItem);
  });

  pasangPeristiwaItem();
  perbaruiRingkasanBelanja();
}

function pasangPeristiwaItem() {
  const daftarKotakCentang = kontainerDaftar.querySelectorAll('.item-pilih input[type="checkbox"]');
  daftarKotakCentang.forEach(kotakCentang => {
    kotakCentang.addEventListener('change', (peristiwa) => {
      const indeks = parseInt(peristiwa.target.dataset.index, 10);
      daftarKeranjang[indeks].dipilih = peristiwa.target.checked;
      daftarKeranjang[indeks].selected = peristiwa.target.checked;
      simpanKeranjang();
      tampilkanKeranjang();
    });
  });

  const daftarTombolKurang = kontainerDaftar.querySelectorAll('.btn-minus');
  daftarTombolKurang.forEach(tombol => {
    tombol.addEventListener('click', (peristiwa) => {
      const indeks = parseInt(peristiwa.currentTarget.dataset.index, 10);
      const jumlahSekarang = daftarKeranjang[indeks].jumlah || daftarKeranjang[indeks].qty || 1;
      if (jumlahSekarang > 1) {
        daftarKeranjang[indeks].jumlah = jumlahSekarang - 1;
        daftarKeranjang[indeks].qty = daftarKeranjang[indeks].jumlah;
        simpanKeranjang();
        tampilkanKeranjang();
      } else {
        daftarKeranjang.splice(indeks, 1);
        simpanKeranjang();
        tampilkanKeranjang();
      }
    });
  });

  const daftarTombolTambah = kontainerDaftar.querySelectorAll('.btn-plus');
  daftarTombolTambah.forEach(tombol => {
    tombol.addEventListener('click', (peristiwa) => {
      const indeks = parseInt(peristiwa.currentTarget.dataset.index, 10);
      const jumlahSekarang = daftarKeranjang[indeks].jumlah || daftarKeranjang[indeks].qty || 1;
      daftarKeranjang[indeks].jumlah = jumlahSekarang + 1;
      daftarKeranjang[indeks].qty = daftarKeranjang[indeks].jumlah;
      simpanKeranjang();
      tampilkanKeranjang();
    });
  });

  const daftarTombolHapus = kontainerDaftar.querySelectorAll('.item-hapus-btn');
  daftarTombolHapus.forEach(tombol => {
    tombol.addEventListener('click', (peristiwa) => {
      const indeks = parseInt(peristiwa.currentTarget.dataset.index, 10);
      daftarKeranjang.splice(indeks, 1);
      simpanKeranjang();
      tampilkanKeranjang();
    });
  });
}

function perbaruiRingkasanBelanja() {
  const itemTerpilih = daftarKeranjang.filter(item => item.dipilih !== false && item.selected !== false);
  const totalItemTerpilih = itemTerpilih.length;

  if (centangPilihSemua) {
    centangPilihSemua.checked = daftarKeranjang.length > 0 && totalItemTerpilih === daftarKeranjang.length;
  }
  if (labelPilihSemua) {
    labelPilihSemua.textContent = `Pilih Semua (${totalItemTerpilih})`;
  }

  let subtotal = 0;
  let totalKuantitas = 0;
  itemTerpilih.forEach(item => {
    const hargaSatuan = item.harga || item.price || 0;
    const kuantitas = item.jumlah || item.qty || 1;
    subtotal += hargaSatuan * kuantitas;
    totalKuantitas += kuantitas;
  });

  let diskon = 0;
  if (kuponAktif && persenDiskonKupon > 0 && subtotal > 0) {
    diskon = Math.round(subtotal * persenDiskonKupon);
  }

  const biayaLayanan = totalItemTerpilih > 0 ? BIAYA_LAYANAN : 0;
  const totalAkhir = Math.max(0, subtotal - diskon + biayaLayanan);

  if (labelRingkasanJumlah) {
    labelRingkasanJumlah.textContent = `Total Harga (${totalKuantitas} menu)`;
  }
  if (elemenSubtotalRingkasan) {
    elemenSubtotalRingkasan.textContent = formatRupiah(subtotal);
  }
  if (elemenDiskonRingkasan) {
    elemenDiskonRingkasan.textContent = '- ' + formatRupiah(diskon);
  }
  if (elemenBarisDiskon) {
    elemenBarisDiskon.style.display = diskon > 0 ? 'flex' : 'none';
  }
  if (elemenLayananRingkasan) {
    elemenLayananRingkasan.textContent = formatRupiah(biayaLayanan);
  }
  if (elemenTotalRingkasan) {
    elemenTotalRingkasan.textContent = formatRupiah(totalAkhir);
  }

  if (tombolCheckout) {
    tombolCheckout.disabled = totalItemTerpilih === 0;
    if (totalItemTerpilih === 0) {
      tombolCheckout.textContent = 'Pilih Menu untuk Checkout';
    } else {
      tombolCheckout.innerHTML = `Lanjut ke Pembayaran (${totalItemTerpilih}) <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
    }
  }
}

if (centangPilihSemua) {
  centangPilihSemua.addEventListener('change', (peristiwa) => {
    const statusCentang = peristiwa.target.checked;
    daftarKeranjang.forEach(item => {
      item.dipilih = statusCentang;
      item.selected = statusCentang;
    });
    simpanKeranjang();
    tampilkanKeranjang();
  });
}

if (tombolHapusTerpilih) {
  tombolHapusTerpilih.addEventListener('click', () => {
    daftarKeranjang = daftarKeranjang.filter(item => item.dipilih === false || item.selected === false);
    simpanKeranjang();
    tampilkanKeranjang();
  });
}

if (tombolTerapkanKupon && inputKodeKupon) {
  tombolTerapkanKupon.addEventListener('click', () => {
    const kode = inputKodeKupon.value.trim().toUpperCase();
    if (kode === 'KEDAIHEMAT') {
      kuponAktif = 'KEDAIHEMAT';
      persenDiskonKupon = 0.3;
      if (elemenPesanKupon) {
        elemenPesanKupon.className = 'kupon-pesan';
        elemenPesanKupon.textContent = 'Kupon KEDAIHEMAT aktif (Diskon 30%)';
      }
    } else if (kode === 'KOPIBARU') {
      kuponAktif = 'KOPIBARU';
      persenDiskonKupon = 0.2;
      if (elemenPesanKupon) {
        elemenPesanKupon.className = 'kupon-pesan';
        elemenPesanKupon.textContent = 'Kupon KOPIBARU aktif (Diskon 20%)';
      }
    } else if (kode === '') {
      kuponAktif = '';
      persenDiskonKupon = 0;
      if (elemenPesanKupon) {
        elemenPesanKupon.className = 'kupon-pesan';
        elemenPesanKupon.textContent = 'Kupon dinonaktifkan';
      }
    } else {
      kuponAktif = '';
      persenDiskonKupon = 0;
      if (elemenPesanKupon) {
        elemenPesanKupon.className = 'kupon-pesan is-error';
        elemenPesanKupon.textContent = 'Kode kupon tidak valid atau telah kedaluwarsa';
      }
    }
    perbaruiRingkasanBelanja();
  });
}

if (tombolCheckout) {
  tombolCheckout.addEventListener('click', () => {
    const itemTerpilih = daftarKeranjang.filter(item => item.dipilih !== false && item.selected !== false);
    if (itemTerpilih.length === 0) return;

    const itemUtama = itemTerpilih[0];
    const totalKuantitasTerpilih = itemTerpilih.reduce((total, item) => total + (item.jumlah || item.qty || 1), 0);
    const totalSubtotalTerpilih = itemTerpilih.reduce((total, item) => total + ((item.harga || item.price || 0) * (item.jumlah || item.qty || 1)), 0);

    const namaUtama = itemUtama.nama || itemUtama.name;
    const namaCheckout = itemTerpilih.length > 1 ? `${namaUtama} + ${itemTerpilih.length - 1} Menu` : namaUtama;

    const dataCheckout = {
      id: itemUtama.id,
      nama: namaCheckout,
      name: namaCheckout,
      harga: itemUtama.harga || itemUtama.price,
      price: itemUtama.harga || itemUtama.price,
      foto: itemUtama.foto || itemUtama.img,
      img: itemUtama.foto || itemUtama.img,
      jumlah: totalKuantitasTerpilih,
      qty: totalKuantitasTerpilih,
      ukuran: itemUtama.ukuran || itemUtama.size,
      size: itemUtama.ukuran || itemUtama.size,
      gula: itemUtama.gula || itemUtama.sugar,
      sugar: itemUtama.gula || itemUtama.sugar,
      susu: itemUtama.susu || itemUtama.milk,
      milk: itemUtama.susu || itemUtama.milk,
      catatan: itemUtama.catatan || itemUtama.note,
      note: itemUtama.catatan || itemUtama.note,
      subtotal: totalSubtotalTerpilih,
      kodePromo: kuponAktif,
      diskonPersen: persenDiskonKupon,
      items: itemTerpilih
    };

    sessionStorage.setItem('kedaiku_checkout_item', JSON.stringify(dataCheckout));
    sessionStorage.setItem('kedaiku_checkout_cart', JSON.stringify(itemTerpilih));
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
    elemenProfilHeader.classList.toggle('is-open');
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
    window.location.reload();
  });
}

tampilkanKeranjang();
periksaStatusMasuk();
