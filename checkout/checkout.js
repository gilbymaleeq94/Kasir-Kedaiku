const formatRupiah = (angka) => 'Rp ' + Math.round(angka).toLocaleString('id-ID');

let statePesanan = {
  nama: 'Kopi Susu Aren Spesial',
  foto: '../assets/card-1.png',
  varian: 'Large (16 oz), Normal Sugar, Susu Gandum (Oat Milk)',
  catatan: '',
  jumlah: 1,
  subtotal: 22000,
  biayaLayanan: 1000,
  kodePromo: 'KEDAIHEMAT',
  diskonPersen: 0.3,
  metode: 'QRIS Instant',
  opsiPenyajian: 'Dine-in (Meja 02)'
};

let daftarPesananCheckout = [];

try {
  const itemTersimpan = sessionStorage.getItem('kedaiku_checkout_item');
  if (itemTersimpan) {
    const dataItem = JSON.parse(itemTersimpan);
    if (dataItem.nama || dataItem.name) statePesanan.nama = dataItem.nama || dataItem.name;
    if (dataItem.foto || dataItem.img) statePesanan.foto = dataItem.foto || dataItem.img;
    if (dataItem.jumlah || dataItem.qty) statePesanan.jumlah = dataItem.jumlah || dataItem.qty;
    if (dataItem.subtotal) statePesanan.subtotal = dataItem.subtotal;
    if (dataItem.catatan || dataItem.note) statePesanan.catatan = dataItem.catatan || dataItem.note;
    if (typeof dataItem.diskonPersen === 'number') statePesanan.diskonPersen = dataItem.diskonPersen;
    if (typeof dataItem.kodePromo === 'string') statePesanan.kodePromo = dataItem.kodePromo;

    if (Array.isArray(dataItem.items) && dataItem.items.length > 0) {
      daftarPesananCheckout = dataItem.items;
    }

    const opsiVarian = [
      dataItem.ukuran || dataItem.size,
      dataItem.gula || dataItem.sugar,
      dataItem.susu || dataItem.milk
    ].filter(Boolean);

    if (opsiVarian.length > 0) statePesanan.varian = opsiVarian.join(', ');
  }
} catch (kesalahan) {}

function rapikanPathFoto(path) {
  if (!path) return '../assets/card-1.png';
  if (path === 'caramel.jpg') return '../assets/caramel.jpg';
  if (path.startsWith('assets/')) return '../' + path;
  return path;
}

function tampilkanProdukCheckout() {
  const kontainerDaftar = document.getElementById('checkout-items-list');

  if (kontainerDaftar && daftarPesananCheckout.length > 1) {
    kontainerDaftar.innerHTML = daftarPesananCheckout.map(item => {
      const namaProduk = item.nama || item.name;
      const fotoProduk = rapikanPathFoto(item.foto || item.img);
      const jumlahItem = item.jumlah || item.qty || 1;
      const hargaSatuan = item.harga || item.price || 0;
      const teksVarian = [
        item.ukuran || item.size,
        item.gula || item.sugar,
        item.susu || item.milk
      ].filter(Boolean).join(' • ');
      const catatanItem = item.catatan || item.note;

      return `
        <div class="produk-card">
          <img src="${fotoProduk}" alt="${namaProduk}" class="produk-thumb">
          <div class="produk-info">
            <h3 class="produk-nama">${namaProduk}</h3>
            ${teksVarian ? `<p class="produk-varian">Varian: ${teksVarian}</p>` : ''}
            ${catatanItem ? `<div class="produk-catatan" style="display:inline-block;">Catatan: ${catatanItem}</div>` : ''}
            <div class="produk-harga-row">
              <span class="produk-qty">${jumlahItem}x Porsi</span>
              <strong class="produk-total">${formatRupiah(hargaSatuan * jumlahItem)}</strong>
            </div>
          </div>
        </div>
      `;
    }).join('');
  } else {
    const elemenNama = document.getElementById('checkout-name');
    const elemenFoto = document.getElementById('checkout-img');
    const elemenVarian = document.getElementById('checkout-varian');
    const elemenCatatan = document.getElementById('checkout-catatan');
    const elemenJumlah = document.getElementById('checkout-qty');
    const elemenSubtotal = document.getElementById('checkout-subtotal');

    if (elemenNama) elemenNama.textContent = statePesanan.nama;
    if (elemenFoto && statePesanan.foto) elemenFoto.src = rapikanPathFoto(statePesanan.foto);
    if (elemenVarian) elemenVarian.textContent = 'Varian: ' + statePesanan.varian;
    if (elemenCatatan) {
      elemenCatatan.textContent = statePesanan.catatan ? 'Catatan: ' + statePesanan.catatan : '';
      elemenCatatan.style.display = statePesanan.catatan ? 'inline-block' : 'none';
    }
    if (elemenJumlah) elemenJumlah.textContent = `${statePesanan.jumlah}x Porsi`;
    if (elemenSubtotal) elemenSubtotal.textContent = formatRupiah(statePesanan.subtotal);
  }

  const elemenJumlahRingkasan = document.getElementById('ringkasan-item-count');
  const elemenSubtotalRingkasan = document.getElementById('ringkasan-subtotal');
  if (elemenJumlahRingkasan) elemenJumlahRingkasan.textContent = statePesanan.jumlah;
  if (elemenSubtotalRingkasan) elemenSubtotalRingkasan.textContent = formatRupiah(statePesanan.subtotal);

  hitungTotalTagihan();
}

function hitungTotalTagihan() {
  const elemenBarisDiskon = document.getElementById('baris-diskon');
  const elemenNilaiDiskon = document.getElementById('nilai-diskon');
  const elemenTotalRingkasan = document.getElementById('ringkasan-total');
  const elemenLabelTombolBayar = document.getElementById('label-btn-bayar');

  const diskon = (statePesanan.kodePromo && statePesanan.diskonPersen > 0)
    ? Math.round(statePesanan.subtotal * statePesanan.diskonPersen)
    : 0;

  const totalAkhir = Math.max(0, statePesanan.subtotal + statePesanan.biayaLayanan - diskon);
  const totalTersusun = formatRupiah(totalAkhir);

  if (elemenBarisDiskon) elemenBarisDiskon.style.display = diskon > 0 ? 'flex' : 'none';
  if (elemenNilaiDiskon) elemenNilaiDiskon.textContent = '- ' + formatRupiah(diskon);
  if (elemenTotalRingkasan) elemenTotalRingkasan.textContent = totalTersusun;
  if (elemenLabelTombolBayar) elemenLabelTombolBayar.textContent = `Bayar Sekarang • ${totalTersusun}`;
}

const DAFTAR_PROMO = { KEDAIHEMAT: 0.3, KOPIBARU: 0.2 };
const tombolPakaiKupon = document.getElementById('btn-pakai-kupon');
const inputKodeKupon = document.getElementById('input-kupon');

if (tombolPakaiKupon && inputKodeKupon) {
  tombolPakaiKupon.addEventListener('click', () => {
    const kode = inputKodeKupon.value.trim().toUpperCase();
    if (DAFTAR_PROMO[kode]) {
      statePesanan.kodePromo = kode;
      statePesanan.diskonPersen = DAFTAR_PROMO[kode];
      hitungTotalTagihan();
      alert(`Kupon ${kode} berhasil diterapkan! Diskon ${DAFTAR_PROMO[kode] * 100}% didapatkan.`);
    } else if (kode === '') {
      statePesanan.kodePromo = '';
      statePesanan.diskonPersen = 0;
      hitungTotalTagihan();
      alert('Kupon dihapus.');
    } else {
      alert(`Kode kupon "${kode}" tidak valid.`);
    }
  });
}

const daftarOpsiPenyajian = document.querySelectorAll('.opsi-item');
const kotakNomorMeja = document.getElementById('box-nomor-meja');
const inputNomorMeja = document.getElementById('input-nomor-meja');

daftarOpsiPenyajian.forEach(elemenOpsi => {
  elemenOpsi.addEventListener('click', () => {
    daftarOpsiPenyajian.forEach(i => i.classList.remove('is-selected'));
    elemenOpsi.classList.add('is-selected');

    const opsi = elemenOpsi.dataset.opsi;
    if (opsi === 'dine-in') {
      if (kotakNomorMeja) kotakNomorMeja.style.display = 'flex';
      const nomorMeja = inputNomorMeja ? inputNomorMeja.value.trim() : 'Meja 02';
      statePesanan.opsiPenyajian = `Dine-in (${nomorMeja || 'Makan di Tempat'})`;
    } else {
      if (kotakNomorMeja) kotakNomorMeja.style.display = 'none';
      statePesanan.opsiPenyajian = 'Takeaway (Bawa Pulang)';
    }
  });
});

if (inputNomorMeja) {
  inputNomorMeja.addEventListener('input', () => {
    const nilai = inputNomorMeja.value.trim();
    statePesanan.opsiPenyajian = `Dine-in (${nilai || 'Meja 02'})`;
  });
}

const PEMETAAN_METODE = {
  qris: ['instruksi-qris', 'QRIS Instant'],
  bca: ['instruksi-bca', 'BCA Virtual Account'],
  dana: ['instruksi-dana', 'DANA (E-Wallet)'],
  bank: ['instruksi-bank', 'Mandiri / BRI / BNI Virtual Account'],
  card: ['instruksi-card', 'Kartu Debit / Kredit']
};

const daftarPilihanMetode = document.querySelectorAll('.metode-item');
daftarPilihanMetode.forEach(elemenMetode => {
  elemenMetode.addEventListener('click', () => {
    daftarPilihanMetode.forEach(m => m.classList.remove('is-selected'));
    elemenMetode.classList.add('is-selected');

    Object.values(PEMETAAN_METODE).forEach(([idElemen]) => {
      const el = document.getElementById(idElemen);
      if (el) el.style.display = 'none';
    });

    const konfigurasi = PEMETAAN_METODE[elemenMetode.dataset.method];
    if (konfigurasi) {
      const el = document.getElementById(konfigurasi[0]);
      if (el) el.style.display = 'block';
      statePesanan.metode = konfigurasi[1];
    }
  });
});

function salinNomorVirtualAccount(teks) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(teks);
    alert(`Nomor Virtual Account [${teks}] berhasil disalin ke clipboard!`);
  } else {
    alert(`Nomor Virtual Account: ${teks}`);
  }
}
window.copyVA = salinNomorVirtualAccount;
window.salinNomorVirtualAccount = salinNomorVirtualAccount;

const tombolBayar = document.getElementById('btn-bayar');
if (tombolBayar) {
  tombolBayar.addEventListener('click', () => {
    tombolBayar.disabled = true;
    tombolBayar.style.opacity = '0.7';
    tombolBayar.innerHTML = 'Memproses Pembayaran...';

    const elemenTotal = document.getElementById('ringkasan-total');
    const totalTeks = elemenTotal ? elemenTotal.textContent : 'Rp 16.400';

    const pesananTerakhir = {
      nama: statePesanan.nama,
      name: statePesanan.nama,
      jumlah: statePesanan.jumlah,
      qty: statePesanan.jumlah,
      varian: statePesanan.varian,
      opsi: statePesanan.opsiPenyajian,
      opsiPenyajian: statePesanan.opsiPenyajian,
      metode: statePesanan.metode,
      metodePembayaran: statePesanan.metode,
      total: totalTeks,
      totalTagihan: totalTeks,
      nomorAntrean: '#A-24'
    };

    try {
      sessionStorage.setItem('kedaiku_last_order', JSON.stringify(pesananTerakhir));
      sessionStorage.removeItem('kedaiku_cart');
      sessionStorage.removeItem('kedaiku_checkout_item');
      sessionStorage.removeItem('kedaiku_checkout_cart');
    } catch (kesalahan) {}

    setTimeout(() => {
      window.location.href = '../pesanan-berhasil/pesanan-berhasil.html';
    }, 600);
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
    window.location.href = '../beranda/beranda.html';
  });
}

tampilkanProdukCheckout();
periksaStatusMasuk();
