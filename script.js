// Portofolio Zahra Mozalifah | JavaScript

// 1. Filter proyek berdasarkan jenis
const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project");
const filterStatus = document.getElementById("filterStatus");

function terapkanFilter(jenis) {
  let jumlah = 0;
  projects.forEach((p) => {
    const cocok = jenis === "semua" || p.dataset.category === jenis;
    p.hidden = !cocok;
    if (cocok) jumlah++;
  });
  const nama = jenis === "semua" ? "semua jenis" : "jenis " + jenis;
  filterStatus.textContent = `Menampilkan ${jumlah} proyek ${nama}.`;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-pressed", "true");
    terapkanFilter(btn.dataset.filter);
  });
});
terapkanFilter("semua");

// 2. Menu untuk layar kecil
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const buka = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(buka));
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

// 3. Tandai menu sesuai bagian yang sedang dilihat
const sections = document.querySelectorAll("main section[id]");
const menuLinks = document.querySelectorAll(".nav-links a");

const pengamat = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        menuLinks.forEach((link) =>
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => pengamat.observe(s));

// 4. Salin alamat email
const toast = document.getElementById("toast");
function tampilToast(pesan) {
  toast.textContent = pesan;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("copyEmail").addEventListener("click", async () => {
  const email = "zahramozalifah039@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    tampilToast("Alamat email disalin");
  } catch (err) {
    tampilToast("Gagal menyalin, salin manual: " + email);
  }
});

// 5. Lihat sertifikat
const certDialog = document.getElementById("certDialog");
const certImg = document.getElementById("certImg");
const certTitle = document.getElementById("certTitle");
const certMissing = document.getElementById("certMissing");

document.querySelectorAll(".cert-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    certTitle.textContent = btn.dataset.judul;
    certImg.alt = btn.dataset.judul;
    certImg.hidden = false;
    certMissing.hidden = true;
    certImg.src = btn.dataset.src;
    certDialog.showModal();
  });
});

certImg.addEventListener("error", () => {
  certImg.hidden = true;
  certMissing.hidden = false;
});

document.getElementById("certClose").addEventListener("click", () => certDialog.close());
certDialog.addEventListener("click", (e) => {
  if (e.target === certDialog) certDialog.close();
});

// 6. Tautan proyek: kalau link belum diisi, tampilkan pemberitahuan
document.querySelectorAll(".project-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    if (link.getAttribute("href") === "#") {
      e.preventDefault();
      tampilToast("Link proyek ini belum ditambahkan");
    }
  });
});

// 7. Tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();