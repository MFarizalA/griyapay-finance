/**
 * GriyaPay Finance - Kalkulator KPR
 * Logika client-side murni (Vanilla JS), tanpa request ke server.
 *
 * Rumus: M = P * r * (1+r)^n / ((1+r)^n - 1)
 *   M = Cicilan bulanan
 *   P = Pokok pinjaman (Harga Properti - Uang Muka)
 *   r = Suku bunga bulanan (bunga tahunan / 12 / 100)
 *   n = Jumlah bulan (tenor tahun * 12)
 */

function hitungKPR() {
  const hargaInput      = document.getElementById('hargaProperti');
  const dpInput         = document.getElementById('downPayment');
  const bungaInput      = document.getElementById('sukuBunga');
  const tenorInput      = document.getElementById('tenor');
  const resultBox       = document.getElementById('calcResult');

  // Ambil nilai input
  const harga  = parseFloat(hargaInput.value);
  const dp     = parseFloat(dpInput.value);
  const bunga  = parseFloat(bungaInput.value);
  const tenor  = parseInt(tenorInput.value);

  // Validasi input
  if (!harga || harga <= 0) {
    showCalcError(hargaInput, 'Masukkan harga properti yang valid.');
    return;
  }
  if (isNaN(dp) || dp < 0 || dp >= 100) {
    showCalcError(dpInput, 'DP harus antara 0–99%.');
    return;
  }
  if (!bunga || bunga <= 0) {
    showCalcError(bungaInput, 'Masukkan suku bunga yang valid.');
    return;
  }

  // Kalkulasi
  const jumlahDP      = harga * (dp / 100);
  const pokok         = harga - jumlahDP;
  const bungaBulanan  = bunga / 12 / 100;
  const jumlahBulan   = tenor * 12;

  let cicilan;
  if (bungaBulanan === 0) {
    cicilan = pokok / jumlahBulan;
  } else {
    const faktor = Math.pow(1 + bungaBulanan, jumlahBulan);
    cicilan = pokok * (bungaBulanan * faktor) / (faktor - 1);
  }

  const totalPembayaran = cicilan * jumlahBulan;

  // Tampilkan hasil
  document.getElementById('resultCicilan').textContent  = formatRupiah(cicilan);
  document.getElementById('resultHarga').textContent    = formatRupiah(harga);
  document.getElementById('resultDP').textContent       = formatRupiah(jumlahDP);
  document.getElementById('resultPinjaman').textContent = formatRupiah(pokok);
  document.getElementById('resultTotal').textContent    = formatRupiah(totalPembayaran);

  resultBox.classList.add('show');
  resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Format angka ke format Rupiah Indonesia
 * @param {number} angka
 * @returns {string}
 */
function formatRupiah(angka) {
  return 'Rp ' + Math.round(angka).toLocaleString('id-ID');
}

/**
 * Tampilkan highlight error pada input
 * @param {HTMLElement} input
 * @param {string} pesan
 */
function showCalcError(input, pesan) {
  input.style.borderColor = '#dc3545';
  input.focus();
  alert(pesan);
  setTimeout(() => { input.style.borderColor = ''; }, 2000);
}

// Reset border saat user mulai mengetik ulang
['hargaProperti', 'downPayment', 'sukuBunga'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('input', () => {
      el.style.borderColor = '';
    });
  }
});
