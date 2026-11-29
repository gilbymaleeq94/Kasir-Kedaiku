function inisialisasiPesanan() {
  const elemenNomorAntrean = document.getElementById('tiket-nomor-antrean');
  const elemenSlotWaktu = document.getElementById('tiket-slot-waktu');
  const elemenIdTransaksi = document.getElementById('tiket-trx-id');
  const elemenWaktuTahapan = document.getElementById('step-time-diterima');
  const elemenNamaMenu = document.getElementById('rincian-menu-nama');
  const elemenOpsi = document.getElementById('rincian-opsi');
  const elemenMetode = document.getElementById('rincian-metode');
  const elemenTotal = document.getElementById('rincian-total');
  const elemenTahapAntrean = document.querySelector('.step-antrean-ref');

  let dataPesanan = null;
  try {
    const teksMentah = sessionStorage.getItem('kedaiku_last_order');
    if (teksMentah) dataPesanan = JSON.parse(teksMentah);
  } catch (kesalahan) {}

  const waktuSekarang = new Date();
  const tambahNol = (angka) => String(angka).padStart(2, '0');
  const teksWaktu = `${tambahNol(waktuSekarang.getHours())}:${tambahNol(waktuSekarang.getMinutes())} WIB`;

  const waktuMulai = new Date(waktuSekarang.getTime() + 15 * 60000);
  const waktuSelesai = new Date(waktuSekarang.getTime() + 30 * 60000);
  const teksRentangSlot = `Slot: ${tambahNol(waktuMulai.getHours())}:${tambahNol(waktuMulai.getMinutes())} - ${tambahNol(waktuSelesai.getHours())}:${tambahNol(waktuSelesai.getMinutes())} WIB`;

  if (elemenSlotWaktu) elemenSlotWaktu.textContent = teksRentangSlot;
  if (elemenWaktuTahapan) elemenWaktuTahapan.textContent = `${teksWaktu} • Diverifikasi kasir otomatis`;

  const nomorAntrean = (dataPesanan && (dataPesanan.nomorAntrean || dataPesanan.antrean)) || '#A-24';
  const idTransaksi = (dataPesanan && (dataPesanan.idTransaksi || dataPesanan.trxId)) || 'KDK-TRX-2410-0924';
  const namaProduk = dataPesanan ? (dataPesanan.nama || dataPesanan.name || 'Kopi Susu Aren Spesial') : 'Kopi Susu Aren Spesial';
  const jumlahPorsi = dataPesanan ? (dataPesanan.jumlah || dataPesanan.qty || 1) : 1;
  const namaMenuLengkap = `${namaProduk} (${jumlahPorsi}x)`;
  const opsiPenyajian = (dataPesanan && (dataPesanan.opsi || dataPesanan.opsiPenyajian)) || 'Dine-in (Meja 02)';
  const metodePembayaran = (dataPesanan && (dataPesanan.metode || dataPesanan.metodePembayaran)) ? `${dataPesanan.metode || dataPesanan.metodePembayaran} (Lunas)` : 'QRIS Instant (Lunas)';
  const totalTagihan = (dataPesanan && (dataPesanan.total || dataPesanan.totalTagihan)) || 'Rp 16.400';

  if (elemenNomorAntrean) elemenNomorAntrean.textContent = nomorAntrean;
  if (elemenIdTransaksi) elemenIdTransaksi.textContent = idTransaksi;
  if (elemenTahapAntrean) elemenTahapAntrean.textContent = nomorAntrean;
  if (elemenNamaMenu) elemenNamaMenu.textContent = namaMenuLengkap;
  if (elemenOpsi) elemenOpsi.textContent = opsiPenyajian;
  if (elemenMetode) elemenMetode.textContent = metodePembayaran;
  if (elemenTotal) elemenTotal.textContent = totalTagihan;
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

document.addEventListener('DOMContentLoaded', () => {
  inisialisasiPesanan();
  periksaStatusMasuk();
});
