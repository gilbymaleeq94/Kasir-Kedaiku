let penggunaSaatIni = {
  nama: 'Gilby',
  name: 'Gilby',
  email: 'abcdefg@gmail.com',
  telepon: '+62 812-3456-7890',
  phone: '+62 812-3456-7890',
  isLoggedIn: true
};

try {
  const tersimpan = sessionStorage.getItem('kedaiku_user') || localStorage.getItem('kedaiku_user');
  if (tersimpan) {
    const dataTerurai = JSON.parse(tersimpan);
    if (dataTerurai.nama || dataTerurai.name) {
      penggunaSaatIni.nama = dataTerurai.nama || dataTerurai.name;
      penggunaSaatIni.name = penggunaSaatIni.nama;
    }
    if (dataTerurai.email) penggunaSaatIni.email = dataTerurai.email;
    if (dataTerurai.telepon || dataTerurai.phone) {
      penggunaSaatIni.telepon = dataTerurai.telepon || dataTerurai.phone;
      penggunaSaatIni.phone = penggunaSaatIni.telepon;
    }
  }
} catch (kesalahan) {}

const elemenNamaHeader = document.getElementById('header-username');
const elemenTeksNamaProfil = document.getElementById('profile-name-text');
const elemenTeksEmailProfil = document.getElementById('profile-email-text');

function tampilkanDataPengguna() {
  if (elemenNamaHeader) elemenNamaHeader.textContent = penggunaSaatIni.nama;
  if (elemenTeksNamaProfil) elemenTeksNamaProfil.textContent = penggunaSaatIni.nama;
  if (elemenTeksEmailProfil) elemenTeksEmailProfil.textContent = penggunaSaatIni.email;
}

const elemenNotifikasi = document.getElementById('toast-message');
let pengaturWaktuNotifikasi = null;

function tampilkanNotifikasi(pesan) {
  if (!elemenNotifikasi) return;
  elemenNotifikasi.textContent = pesan;
  elemenNotifikasi.classList.add('is-show');
  clearTimeout(pengaturWaktuNotifikasi);
  pengaturWaktuNotifikasi = setTimeout(() => {
    elemenNotifikasi.classList.remove('is-show');
  }, 2800);
}

const modalUbahProfil = document.getElementById('edit-modal-backdrop');
const tombolBukaUbah = document.getElementById('btn-open-edit');
const tombolTutupUbah = document.getElementById('btn-close-edit');
const tombolBatalUbah = document.getElementById('btn-cancel-edit');
const formulirUbahProfil = document.getElementById('form-edit-profil');
const inputUbahNama = document.getElementById('input-edit-name');
const inputUbahEmail = document.getElementById('input-edit-email');
const inputUbahTelepon = document.getElementById('input-edit-phone');

function bukaModalUbah() {
  if (!modalUbahProfil) return;
  if (inputUbahNama) inputUbahNama.value = penggunaSaatIni.nama;
  if (inputUbahEmail) inputUbahEmail.value = penggunaSaatIni.email;
  if (inputUbahTelepon) inputUbahTelepon.value = penggunaSaatIni.telepon;
  modalUbahProfil.style.display = 'flex';
}

function tutupModalUbah() {
  if (!modalUbahProfil) return;
  modalUbahProfil.style.display = 'none';
}

if (tombolBukaUbah) tombolBukaUbah.addEventListener('click', bukaModalUbah);
if (tombolTutupUbah) tombolTutupUbah.addEventListener('click', tutupModalUbah);
if (tombolBatalUbah) tombolBatalUbah.addEventListener('click', tutupModalUbah);

if (modalUbahProfil) {
  modalUbahProfil.addEventListener('click', (peristiwa) => {
    if (peristiwa.target === modalUbahProfil) tutupModalUbah();
  });
}

if (formulirUbahProfil) {
  formulirUbahProfil.addEventListener('submit', (peristiwa) => {
    peristiwa.preventDefault();
    penggunaSaatIni.nama = inputUbahNama.value.trim() || 'Gilby';
    penggunaSaatIni.name = penggunaSaatIni.nama;
    penggunaSaatIni.email = inputUbahEmail.value.trim() || 'abcdefg@gmail.com';
    penggunaSaatIni.telepon = inputUbahTelepon.value.trim() || '+62 812-3456-7890';
    penggunaSaatIni.phone = penggunaSaatIni.telepon;

    const dataPenggunaBaru = JSON.stringify({
      nama: penggunaSaatIni.nama,
      name: penggunaSaatIni.nama,
      email: penggunaSaatIni.email,
      telepon: penggunaSaatIni.telepon,
      phone: penggunaSaatIni.telepon,
      isLoggedIn: true
    });
    sessionStorage.setItem('kedaiku_user', dataPenggunaBaru);
    localStorage.setItem('kedaiku_user', dataPenggunaBaru);

    tampilkanDataPengguna();
    tutupModalUbah();
    tampilkanNotifikasi('Profil Anda berhasil diperbarui!');
  });
}

function gunakanVoucher(kode) {
  tampilkanNotifikasi(`Voucher [${kode}] berhasil digunakan!`);
}
window.handleUseVoucher = gunakanVoucher;
window.gunakanVoucher = gunakanVoucher;

const pengalihNotifPesanan = document.getElementById('toggle-notif-order');
const pengalihNotifPromo = document.getElementById('toggle-notif-promo');

if (pengalihNotifPesanan) {
  pengalihNotifPesanan.addEventListener('change', () => {
    const status = pengalihNotifPesanan.checked ? 'diaktifkan' : 'dinonaktifkan';
    tampilkanNotifikasi(`Pemberitahuan Pesanan Siap ${status}.`);
  });
}

if (pengalihNotifPromo) {
  pengalihNotifPromo.addEventListener('change', () => {
    const status = pengalihNotifPromo.checked ? 'diaktifkan' : 'dinonaktifkan';
    tampilkanNotifikasi(`Pemberitahuan Menu Musiman ${status}.`);
  });
}

document.querySelectorAll('.menu-list .menu-item').forEach(tautan => {
  tautan.addEventListener('click', function(peristiwa) {
    document.querySelectorAll('.menu-list .menu-item').forEach(i => i.classList.remove('is-active'));
    this.classList.add('is-active');

    const idTujuan = this.getAttribute('href');
    if (idTujuan && idTujuan.startsWith('#') && idTujuan.length > 1) {
      const elemenTujuan = document.querySelector(idTujuan);
      if (elemenTujuan) {
        peristiwa.preventDefault();
        elemenTujuan.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

const tombolKeluarBilahSisi = document.getElementById('btn-logout-sidebar');
if (tombolKeluarBilahSisi) {
  tombolKeluarBilahSisi.addEventListener('click', () => {
    sessionStorage.removeItem('kedaiku_user');
    localStorage.removeItem('kedaiku_user');
    window.location.href = '../beranda/beranda.html';
  });
}

const tombolUbahAvatar = document.getElementById('btn-change-avatar');
if (tombolUbahAvatar) {
  tombolUbahAvatar.addEventListener('click', () => {
    tampilkanNotifikasi('Foto profil menggunakan aset resmi Gilby (../assets/profile.jpg)');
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

tampilkanDataPengguna();
periksaStatusMasuk();
