document.addEventListener('DOMContentLoaded', () => {
  const daftarMenuNavigasi = document.querySelectorAll('.sidebar .nav-item[data-view]');
  const daftarTampilanSeksi = document.querySelectorAll('.view-section');

  function gantiTampilan(namaTampilan) {
    daftarMenuNavigasi.forEach(item => {
      const cocok = item.dataset.view === namaTampilan;
      item.classList.toggle('is-active', cocok);
    });

    daftarTampilanSeksi.forEach(tampilan => {
      const idTarget = 'view-' + namaTampilan;
      tampilan.classList.toggle('is-visible', tampilan.id === idTarget);
    });

    const kontenUtama = document.querySelector('.main-content');
    if (kontenUtama) kontenUtama.scrollTop = 0;
  }

  daftarMenuNavigasi.forEach(item => {
    item.addEventListener('click', (peristiwa) => {
      peristiwa.preventDefault();
      const targetTampilan = item.dataset.view;
      if (targetTampilan) gantiTampilan(targetTampilan);
    });
  });

  window.addEventListener('keydown', (peristiwa) => {
    if ((peristiwa.metaKey || peristiwa.ctrlKey) && peristiwa.key.toLowerCase() === 'k') {
      peristiwa.preventDefault();
      const inputPencarian = document.getElementById('global-search');
      if (inputPencarian) inputPencarian.focus();
    }
  });

  const tombolSimpanKeanggotaan = document.getElementById('save-membership-btn');
  if (tombolSimpanKeanggotaan) {
    const parameterTersimpan = localStorage.getItem('kedaiku_membership_params');
    if (parameterTersimpan) {
      try {
        const p = JSON.parse(parameterTersimpan);
        if (p.silverTrans) document.getElementById('silver-trans').value = p.silverTrans;
        if (p.silverSpend) document.getElementById('silver-spend').value = p.silverSpend;
        if (p.silverDiscount) document.getElementById('silver-discount').value = p.silverDiscount;
        if (p.goldTrans) document.getElementById('gold-trans').value = p.goldTrans;
        if (p.goldSpend) document.getElementById('gold-spend').value = p.goldSpend;
        if (p.goldDiscount) document.getElementById('gold-discount').value = p.goldDiscount;
        if (p.platTrans) document.getElementById('plat-trans').value = p.platTrans;
        if (p.platSpend) document.getElementById('plat-spend').value = p.platSpend;
        if (p.platDiscount) document.getElementById('plat-discount').value = p.platDiscount;
      } catch (kesalahan) {}
    }

    tombolSimpanKeanggotaan.addEventListener('click', () => {
      const parameter = {
        silverTrans: document.getElementById('silver-trans').value,
        silverSpend: document.getElementById('silver-spend').value,
        silverDiscount: document.getElementById('silver-discount').value,
        goldTrans: document.getElementById('gold-trans').value,
        goldSpend: document.getElementById('gold-spend').value,
        goldDiscount: document.getElementById('gold-discount').value,
        platTrans: document.getElementById('plat-trans').value,
        platSpend: document.getElementById('plat-spend').value,
        platDiscount: document.getElementById('plat-discount').value,
        savedAt: new Date().toISOString()
      };
      localStorage.setItem('kedaiku_membership_params', JSON.stringify(parameter));
      tampilkanNotifikasi('Parameter Membership berhasil disimpan & diterapkan ke sistem kasir KedaiKu!');
    });
  }

  const inputCariPesanan = document.getElementById('order-search');
  if (inputCariPesanan) {
    inputCariPesanan.addEventListener('input', (peristiwa) => {
      const kataKunci = peristiwa.target.value.toLowerCase().trim();
      const daftarBaris = document.querySelectorAll('#orders-table tbody tr');
      daftarBaris.forEach(baris => {
        const teks = baris.innerText.toLowerCase();
        baris.style.display = teks.includes(kataKunci) ? '' : 'none';
      });
    });
  }

  document.querySelectorAll('.menu-admin-card input[type=checkbox]').forEach(saklar => {
    saklar.addEventListener('change', (peristiwa) => {
      const kartu = peristiwa.target.closest('.menu-admin-card');
      const judul = kartu ? kartu.querySelector('.menu-admin-card__title').innerText : 'Menu';
      const status = peristiwa.target.checked ? 'TERSEDIA' : 'HABIS (Sold Out)';
      tampilkanNotifikasi(`Status "${judul}" diubah menjadi: ${status}`);
    });
  });
});

let pengaturWaktuNotifikasi = null;
function tampilkanNotifikasi(pesan) {
  const elemenNotifikasi = document.getElementById('toast-notice');
  const teksNotifikasi = document.getElementById('toast-text');
  if (!elemenNotifikasi || !teksNotifikasi) return;

  teksNotifikasi.textContent = pesan;
  elemenNotifikasi.classList.add('is-show');

  clearTimeout(pengaturWaktuNotifikasi);
  pengaturWaktuNotifikasi = setTimeout(() => {
    elemenNotifikasi.classList.remove('is-show');
  }, 3200);
}

function bukaModal(idElemen) {
  const elemen = document.getElementById(idElemen);
  if (elemen) elemen.classList.add('is-active');
}

function tutupModal(idElemen) {
  const elemen = document.getElementById(idElemen);
  if (elemen) elemen.classList.remove('is-active');
}

function kirimMenuBaru() {
  const nama = document.getElementById('new-menu-name').value;
  const kategori = document.getElementById('new-menu-cat').value;
  const harga = +document.getElementById('new-menu-price').value;
  const deskripsi = document.getElementById('new-menu-desc').value || 'Racikan spesial dari barista KedaiKu.';

  const kontainer = document.getElementById('menu-container');
  if (kontainer && nama && harga) {
    const kartu = document.createElement('div');
    kartu.className = 'menu-admin-card';
    kartu.innerHTML = `
      <img class="menu-admin-card__img" src="../assets/hero.png" alt="${nama}">
      <div class="menu-admin-card__body">
        <span class="menu-admin-card__category">${kategori}</span>
        <h4 class="menu-admin-card__title">${nama}</h4>
        <p style="font-size:12px;color:var(--muted);">${deskripsi}</p>
        <div class="menu-admin-card__price-row">
          <div>
            <span style="font-size:10px;color:var(--muted);display:block;">HARGA DASAR</span>
            <span class="menu-admin-card__price">Rp ${harga.toLocaleString('id-ID')}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:11px;font-weight:600;">Tersedia</span>
            <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
          </div>
        </div>
      </div>
    `;
    kontainer.prepend(kartu);
    tutupModal('modal-add-menu');
    tampilkanNotifikasi(`Menu baru "${nama}" berhasil ditambahkan ke katalog!`);
    document.getElementById('form-add-menu').reset();
  }
}

window.openModal = bukaModal;
window.closeModal = tutupModal;
window.submitMenu = kirimMenuBaru;
window.showToast = tampilkanNotifikasi;
window.bukaModal = bukaModal;
window.tutupModal = tutupModal;
window.kirimMenuBaru = kirimMenuBaru;
window.tampilkanNotifikasi = tampilkanNotifikasi;
