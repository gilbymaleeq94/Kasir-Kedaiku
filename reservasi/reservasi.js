const stateReservasi = {
  tanggal: 'Hari Ini, 20 Nov 2026',
  waktu: '16:30 WIB',
  mejaId: 'M-02',
  mejaNama: 'Meja 02',
  area: 'Indoor AC',
  kapasitas: 'Maks. 4 Orang',
  fasilitas: 'Sofa Nyaman, Colokan'
};

const elemenRingkasanTanggal = document.getElementById('sum-tanggal');
const elemenRingkasanWaktu = document.getElementById('sum-waktu');
const elemenRingkasanMeja = document.getElementById('sum-meja');
const elemenRingkasanKapasitas = document.getElementById('sum-kapasitas');
const elemenRingkasanFasilitas = document.getElementById('sum-fasilitas');
const inputNamaPemesan = document.getElementById('pemesan-nama');
const inputTeleponPemesan = document.getElementById('pemesan-telp');
const inputCatatanPemesan = document.getElementById('pemesan-catatan');
const elemenErrorNama = document.getElementById('error-nama');
const elemenErrorTelp = document.getElementById('error-telp');

if (inputNamaPemesan) {
  inputNamaPemesan.addEventListener('input', () => {
    inputNamaPemesan.classList.remove('input-error');
    if (elemenErrorNama) elemenErrorNama.textContent = '';
  });
}

if (inputTeleponPemesan) {
  inputTeleponPemesan.addEventListener('input', () => {
    inputTeleponPemesan.classList.remove('input-error');
    if (elemenErrorTelp) elemenErrorTelp.textContent = '';
  });
}

const daftarPilihanTanggal = document.querySelectorAll('.tgl-item');
const inputTanggalLain = document.getElementById('input-tgl-lain');

daftarPilihanTanggal.forEach(elemenTanggal => {
  elemenTanggal.addEventListener('click', () => {
    daftarPilihanTanggal.forEach(i => i.classList.remove('is-active'));
    elemenTanggal.classList.add('is-active');

    const labelTanggal = elemenTanggal.dataset.label || '20 Nov';
    stateReservasi.tanggal = `${labelTanggal} 2026`;
    if (elemenRingkasanTanggal) elemenRingkasanTanggal.textContent = stateReservasi.tanggal;
    if (inputTanggalLain) inputTanggalLain.value = '';
  });
});

if (inputTanggalLain) {
  inputTanggalLain.addEventListener('change', () => {
    const nilai = inputTanggalLain.value;
    if (!nilai) return;
    daftarPilihanTanggal.forEach(i => i.classList.remove('is-active'));

    const objekTanggal = new Date(nilai);
    const opsiFormat = { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' };
    const tanggalTersusun = objekTanggal.toLocaleDateString('id-ID', opsiFormat);

    stateReservasi.tanggal = tanggalTersusun;
    if (elemenRingkasanTanggal) elemenRingkasanTanggal.textContent = stateReservasi.tanggal;
  });
}

const daftarPilihanWaktu = document.querySelectorAll('.waktu-item:not(:disabled)');
daftarPilihanWaktu.forEach(tombolWaktu => {
  tombolWaktu.addEventListener('click', () => {
    document.querySelectorAll('.waktu-item').forEach(b => b.classList.remove('is-active'));
    tombolWaktu.classList.add('is-active');

    const waktuDipilih = tombolWaktu.dataset.time || '16:30 WIB';
    stateReservasi.waktu = waktuDipilih;
    if (elemenRingkasanWaktu) elemenRingkasanWaktu.textContent = waktuDipilih;
  });
});

const daftarTabArea = document.querySelectorAll('.tab-area');
const daftarKartuMeja = document.querySelectorAll('.meja-item');

daftarTabArea.forEach(tab => {
  tab.addEventListener('click', () => {
    daftarTabArea.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');

    const filterArea = tab.dataset.area || 'all';
    daftarKartuMeja.forEach(kartu => {
      const areaKartu = kartu.dataset.area;
      if (filterArea === 'all' || areaKartu === filterArea) {
        kartu.style.display = 'flex';
      } else {
        kartu.style.display = 'none';
      }
    });
  });
});

daftarKartuMeja.forEach(kartu => {
  kartu.addEventListener('click', () => {
    if (kartu.classList.contains('is-booked')) {
      return;
    }

    daftarKartuMeja.forEach(c => {
      if (c.classList.contains('is-selected')) {
        c.classList.remove('is-selected');
        const lencana = c.querySelector('.badge-status');
        if (lencana) {
          lencana.className = 'badge-status status-tersedia';
          lencana.textContent = 'Tersedia';
        }
      }
    });

    kartu.classList.add('is-selected');
    const lencanaStatus = kartu.querySelector('.badge-status');
    if (lencanaStatus) {
      lencanaStatus.className = 'badge-status status-terpilih';
      lencanaStatus.textContent = 'Terpilih';
    }

    stateReservasi.mejaId = kartu.dataset.id || 'M-01';
    stateReservasi.mejaNama = kartu.dataset.nama || 'Meja';
    stateReservasi.area = kartu.dataset.areaLabel || 'Indoor AC';
    stateReservasi.kapasitas = `Maks. ${kartu.dataset.kursi} Orang`;
    stateReservasi.fasilitas = kartu.dataset.fasilitas || '-';

    if (elemenRingkasanMeja) elemenRingkasanMeja.textContent = `${stateReservasi.mejaNama} (${stateReservasi.area})`;
    if (elemenRingkasanKapasitas) elemenRingkasanKapasitas.textContent = stateReservasi.kapasitas;
    if (elemenRingkasanFasilitas) elemenRingkasanFasilitas.textContent = stateReservasi.fasilitas;
  });
});

const layarFormReservasi = document.getElementById('layar-form');
const layarBayarDp = document.getElementById('layar-dp');
const layarBayarKode = document.getElementById('layar-bayar-kode');
const layarSuksesReservasi = document.getElementById('layar-sukses');

const tombolKirimReservasi = document.getElementById('btn-submit-reservasi');
const tombolKembaliDp = document.getElementById('btn-kembali-dp');
const tombolBatalDp = document.getElementById('btn-batal-dp');
const tombolLanjutBayar = document.getElementById('btn-lanjut-bayar');
const tombolKembaliMetode = document.getElementById('btn-kembali-metode');
const tombolUbahMetode = document.getElementById('btn-ubah-metode');
const tombolBayarDp = document.getElementById('btn-bayar-dp');
const tombolTutupSukses = document.getElementById('btn-tutup-sukses');

const elemenDpDetailMeja = document.getElementById('dp-detail-meja');
const elemenDpDetailWaktu = document.getElementById('dp-detail-waktu');
const elemenDpDetailNama = document.getElementById('dp-detail-nama');
const elemenDpDetailTelp = document.getElementById('dp-detail-telp');

const elemenKodeModal = document.getElementById('modal-kode');
const elemenDetailWaktuModal = document.getElementById('modal-detail-waktu');
const elemenDetailMejaModal = document.getElementById('modal-detail-meja');
const elemenDetailNamaModal = document.getElementById('modal-detail-nama');
const elemenDetailTelpModal = document.getElementById('modal-detail-telp');
const elemenModalDetailDp = document.getElementById('modal-detail-dp');

const daftarTabMetodeDp = document.querySelectorAll('.tab-dp-metode');
const kontenMetodeDp = {
  qris: document.getElementById('konten-dp-qris'),
  bca: document.getElementById('konten-dp-bca'),
  ewallet: document.getElementById('konten-dp-ewallet')
};
const tombolSalinVaDp = document.getElementById('btn-salin-va-dp');
const tombolSalinEwalletDp = document.getElementById('btn-salin-ewallet-dp');

let kodeMetodeDpTerpilih = 'qris';
let namaMetodeDpTerpilih = 'QRIS Instan';

daftarTabMetodeDp.forEach(tab => {
  tab.addEventListener('click', () => {
    daftarTabMetodeDp.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');

    const metode = tab.dataset.metode || 'qris';
    kodeMetodeDpTerpilih = metode;
    if (metode === 'qris') {
      namaMetodeDpTerpilih = 'QRIS Instan';
    } else if (metode === 'bca') {
      namaMetodeDpTerpilih = 'BCA Virtual Account';
    } else if (metode === 'ewallet') {
      namaMetodeDpTerpilih = 'E-Wallet';
    }
  });
});

function salinTeksKePapanKlip(teks, tombolTarget) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(teks).catch(() => {});
  } else {
    const areaTeksSementara = document.createElement('textarea');
    areaTeksSementara.value = teks;
    document.body.appendChild(areaTeksSementara);
    areaTeksSementara.select();
    document.execCommand('copy');
    document.body.removeChild(areaTeksSementara);
  }

  if (tombolTarget) {
    const teksAsli = tombolTarget.textContent;
    tombolTarget.textContent = 'Tersalin';
    setTimeout(() => {
      tombolTarget.textContent = teksAsli;
    }, 1800);
  }
}

if (tombolSalinVaDp) {
  tombolSalinVaDp.addEventListener('click', () => {
    salinTeksKePapanKlip('8801982177321099', tombolSalinVaDp);
  });
}

if (tombolSalinEwalletDp) {
  tombolSalinEwalletDp.addEventListener('click', () => {
    salinTeksKePapanKlip('081234567890', tombolSalinEwalletDp);
  });
}

function tampilkanLayarForm() {
  if (layarFormReservasi) layarFormReservasi.style.display = 'block';
  if (layarBayarDp) layarBayarDp.style.display = 'none';
  if (layarBayarKode) layarBayarKode.style.display = 'none';
  if (layarSuksesReservasi) layarSuksesReservasi.style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function tampilkanLayarDp() {
  const nama = inputNamaPemesan ? inputNamaPemesan.value.trim() : 'Tamu';
  const telepon = inputTeleponPemesan ? inputTeleponPemesan.value.trim() : '';

  if (!nama) {
    if (inputNamaPemesan) {
      inputNamaPemesan.classList.add('input-error');
      inputNamaPemesan.focus();
    }
    if (elemenErrorNama) elemenErrorNama.textContent = 'Harap masukkan nama pemesan.';
    return;
  }

  if (!telepon) {
    if (inputTeleponPemesan) {
      inputTeleponPemesan.classList.add('input-error');
      inputTeleponPemesan.focus();
    }
    if (elemenErrorTelp) elemenErrorTelp.textContent = 'Harap masukkan nomor WhatsApp / telepon.';
    return;
  }

  if (elemenDpDetailMeja) elemenDpDetailMeja.textContent = `${stateReservasi.mejaNama} (${stateReservasi.area})`;
  if (elemenDpDetailWaktu) elemenDpDetailWaktu.textContent = `${stateReservasi.tanggal} • ${stateReservasi.waktu}`;
  if (elemenDpDetailNama) elemenDpDetailNama.textContent = nama;
  if (elemenDpDetailTelp) elemenDpDetailTelp.textContent = telepon;

  if (layarFormReservasi) layarFormReservasi.style.display = 'none';
  if (layarBayarDp) layarBayarDp.style.display = 'block';
  if (layarBayarKode) layarBayarKode.style.display = 'none';
  if (layarSuksesReservasi) layarSuksesReservasi.style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function tampilkanLayarBayarKode() {
  if (kontenMetodeDp.qris) kontenMetodeDp.qris.style.display = kodeMetodeDpTerpilih === 'qris' ? 'block' : 'none';
  if (kontenMetodeDp.bca) kontenMetodeDp.bca.style.display = kodeMetodeDpTerpilih === 'bca' ? 'block' : 'none';
  if (kontenMetodeDp.ewallet) kontenMetodeDp.ewallet.style.display = kodeMetodeDpTerpilih === 'ewallet' ? 'block' : 'none';

  if (layarFormReservasi) layarFormReservasi.style.display = 'none';
  if (layarBayarDp) layarBayarDp.style.display = 'none';
  if (layarBayarKode) layarBayarKode.style.display = 'block';
  if (layarSuksesReservasi) layarSuksesReservasi.style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function tampilkanLayarSukses(kode, nama, telepon) {
  if (elemenKodeModal) elemenKodeModal.textContent = kode;
  if (elemenDetailWaktuModal) elemenDetailWaktuModal.textContent = `${stateReservasi.tanggal} • ${stateReservasi.waktu}`;
  if (elemenDetailMejaModal) elemenDetailMejaModal.textContent = `${stateReservasi.mejaNama} (${stateReservasi.area})`;
  if (elemenDetailNamaModal) elemenDetailNamaModal.textContent = nama;
  if (elemenDetailTelpModal) elemenDetailTelpModal.textContent = telepon;
  if (elemenModalDetailDp) elemenModalDetailDp.textContent = `Lunas (Rp 50.000 via ${namaMetodeDpTerpilih})`;

  if (layarFormReservasi) layarFormReservasi.style.display = 'none';
  if (layarBayarDp) layarBayarDp.style.display = 'none';
  if (layarBayarKode) layarBayarKode.style.display = 'none';
  if (layarSuksesReservasi) layarSuksesReservasi.style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

if (tombolKirimReservasi) {
  tombolKirimReservasi.addEventListener('click', tampilkanLayarDp);
}

if (tombolKembaliDp) {
  tombolKembaliDp.addEventListener('click', tampilkanLayarForm);
}

if (tombolBatalDp) {
  tombolBatalDp.addEventListener('click', tampilkanLayarForm);
}

if (tombolLanjutBayar) {
  tombolLanjutBayar.addEventListener('click', tampilkanLayarBayarKode);
}

if (tombolKembaliMetode) {
  tombolKembaliMetode.addEventListener('click', tampilkanLayarDp);
}

if (tombolUbahMetode) {
  tombolUbahMetode.addEventListener('click', tampilkanLayarDp);
}

if (tombolTutupSukses) {
  tombolTutupSukses.addEventListener('click', tampilkanLayarForm);
}

if (tombolBayarDp) {
  tombolBayarDp.addEventListener('click', () => {
    const nama = inputNamaPemesan ? inputNamaPemesan.value.trim() : 'Tamu';
    const telepon = inputTeleponPemesan ? inputTeleponPemesan.value.trim() : '';

    tombolBayarDp.disabled = true;
    tombolBayarDp.textContent = 'Memverifikasi Pembayaran...';

    setTimeout(() => {
      tombolBayarDp.disabled = false;
      tombolBayarDp.textContent = 'Selesai';

      const angkaAcak = Math.floor(1000 + Math.random() * 9000);
      const kodeReservasi = `KDK-RES-${angkaAcak}`;

      const dataReservasi = {
        kode: kodeReservasi,
        nama: nama,
        telp: telepon,
        catatan: inputCatatanPemesan ? inputCatatanPemesan.value.trim() : '',
        tanggal: stateReservasi.tanggal,
        waktu: stateReservasi.waktu,
        meja: `${stateReservasi.mejaNama} (${stateReservasi.area})`,
        biayaBooking: 100000,
        dp: 50000,
        sisaBayar: 50000,
        statusDp: 'Lunas',
        metodeDp: namaMetodeDpTerpilih,
        dibuatPada: new Date().toISOString()
      };

      localStorage.setItem('kedaiku_reservasi', JSON.stringify(dataReservasi));

      tampilkanLayarSukses(kodeReservasi, nama, telepon);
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

        if (inputNamaPemesan && (pengguna.nama || pengguna.name)) inputNamaPemesan.value = pengguna.nama || pengguna.name;
        if (inputTeleponPemesan && (pengguna.telepon || pengguna.phone)) inputTeleponPemesan.value = pengguna.telepon || pengguna.phone;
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

periksaStatusMasuk();
