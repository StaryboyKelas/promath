// Fungsi umum untuk berpindah halaman dan memperbarui navigasi.
function navigateTo(page) {
  const content = document.getElementById("appContent");
  const section = document.getElementById("currentSection");

  // Menampilkan halaman yang dipilih.
  if (window.renderPage) window.renderPage(page);

  // Menandai menu aktif pada sidebar.
  document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page);
  });

  const labels = {
    dashboard: "Dashboard",
    simple: "Bunga Tunggal",
    compound: "Bunga Majemuk",
    compare: "Perbandingan",
    about: "Tentang"
  };
  section.textContent = labels[page] || "Dashboard";
  document.getElementById("sidebar").classList.remove("open");
}

// Mengaktifkan semua tombol navigasi.
document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-page]");
  if (link) {
    event.preventDefault();
    navigateTo(link.dataset.page);
  }
});

// Menu hamburger untuk tampilan HP.
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("mobileMenu").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
});
