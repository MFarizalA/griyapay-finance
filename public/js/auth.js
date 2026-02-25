/**
 * GriyaPay Finance - Fetch API Logic
 * Menangani komunikasi antara Frontend (Netlify) dan Backend (Localhost).
 *
 * Ganti BASE_URL dengan URL backend Anda saat deploy.
 */

const BASE_URL = 'http://localhost:3000';

/* =======================================================
   LOGIN
   ======================================================= */
async function submitLogin(event) {
  event.preventDefault();

  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const btnLogin = document.getElementById('btnLogin');
  const alertOk  = document.getElementById('loginSuccess');
  const alertErr = document.getElementById('loginError');

  // Reset alerts
  alertOk.classList.remove('show');
  alertErr.classList.remove('show');

  // Loading state
  btnLogin.disabled    = true;
  btnLogin.textContent = 'Memproses...';

  try {
    const response = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      alertOk.classList.add('show');
      alertOk.textContent = `✅ Login berhasil! Selamat datang, ${data.user?.nama || 'Pengguna'}.`;
      // Redirect ke halaman utama setelah 1.5 detik
      setTimeout(() => { window.location.href = 'index.html'; }, 1500);
    } else {
      alertErr.textContent = `❌ ${data.message || 'Email atau password salah.'}`;
      alertErr.classList.add('show');
    }
  } catch (err) {
    alertErr.textContent = '❌ Tidak dapat terhubung ke server. Pastikan backend sedang berjalan.';
    alertErr.classList.add('show');
  } finally {
    btnLogin.disabled    = false;
    btnLogin.textContent = 'Masuk';
  }
}

/* =======================================================
   REGISTER
   ======================================================= */
async function submitRegister(event) {
  event.preventDefault();

  const namaDepan      = document.getElementById('regNamaDepan').value.trim();
  const namaBelakang   = document.getElementById('regNamaBelakang').value.trim();
  const email          = document.getElementById('regEmail').value.trim();
  const telepon        = document.getElementById('regTelepon').value.trim();
  const password       = document.getElementById('regPassword').value;
  const confirmPass    = document.getElementById('regConfirmPassword').value;
  const btnReg         = document.getElementById('btnRegister');
  const alertOk        = document.getElementById('registerSuccess');
  const alertErr       = document.getElementById('registerError');

  // Reset alerts
  alertOk.classList.remove('show');
  alertErr.classList.remove('show');

  // Validasi password match
  if (password !== confirmPass) {
    alertErr.textContent = '❌ Password dan konfirmasi password tidak cocok.';
    alertErr.classList.add('show');
    return;
  }

  // Loading state
  btnReg.disabled    = true;
  btnReg.textContent = 'Mendaftarkan...';

  try {
    const response = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama: `${namaDepan} ${namaBelakang}`,
        email,
        telepon,
        password
      })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      alertOk.textContent = '✅ Pendaftaran berhasil! Mengarahkan ke halaman login...';
      alertOk.classList.add('show');
      document.getElementById('registerForm').reset();
      setTimeout(() => { window.location.href = 'login.html'; }, 2000);
    } else {
      alertErr.textContent = `❌ ${data.message || 'Pendaftaran gagal. Email mungkin sudah terdaftar.'}`;
      alertErr.classList.add('show');
    }
  } catch (err) {
    alertErr.textContent = '❌ Tidak dapat terhubung ke server. Pastikan backend sedang berjalan.';
    alertErr.classList.add('show');
  } finally {
    btnReg.disabled    = false;
    btnReg.textContent = 'Daftar Sekarang';
  }
}

/* =======================================================
   CONTACT
   ======================================================= */
async function submitContact(event) {
  event.preventDefault();

  const nama      = document.getElementById('contactNama').value.trim();
  const email     = document.getElementById('contactEmail').value.trim();
  const telepon   = document.getElementById('contactTelepon').value.trim();
  const subject   = document.getElementById('contactSubject').value;
  const pesan     = document.getElementById('contactPesan').value.trim();
  const btnCon    = document.getElementById('btnContact');
  const alertOk   = document.getElementById('contactSuccess');
  const alertErr  = document.getElementById('contactError');

  // Reset alerts
  alertOk.classList.remove('show');
  alertErr.classList.remove('show');

  // Loading state
  btnCon.disabled    = true;
  btnCon.textContent = 'Mengirim...';

  try {
    const response = await fetch(`${BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, email, telepon, subject, pesan })
    });

    const data = await response.json();

    if (response.ok && data.success) {
      alertOk.classList.add('show');
      document.getElementById('contactForm').reset();
    } else {
      alertErr.textContent = `❌ ${data.message || 'Gagal mengirim pesan. Silakan coba lagi.'}`;
      alertErr.classList.add('show');
    }
  } catch (err) {
    alertErr.textContent = '❌ Tidak dapat terhubung ke server. Silakan hubungi kami langsung.';
    alertErr.classList.add('show');
  } finally {
    btnCon.disabled    = false;
    btnCon.textContent = 'Kirim Pesan';
  }
}
