// Kumpulan fungsi matematika agar rumus terpisah dari tampilan website.

// Menghitung bunga tunggal.
// P = modal awal, r = suku bunga desimal per tahun, t = waktu dalam tahun.
function calculateSimpleInterest(P, r, t) {
  const interest = P * r * t;
  return { interest, total: P + interest };
}

// Menghitung bunga majemuk berdasarkan frekuensi penggabungan bunga.
 // P = modal awal, r = suku bunga tahunan desimal,
 // t = waktu dalam tahun, n = frekuensi penggabungan per tahun.
function calculateCompoundInterest(P, r, t, n = 1) {
  const total = P * Math.pow(1 + r / n, n * t);
  return { interest: total - P, total };
}

// Mengubah angka menjadi format Rupiah.
function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}

// Membatasi input agar hanya angka positif yang diproses.
function readPositiveNumber(id, fallback = 0) {
  const value = Number(document.getElementById(id)?.value);
  return Number.isFinite(value) && value >= 0 ? value : fallback;
}
