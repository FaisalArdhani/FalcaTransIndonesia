// ==========================================================
// Falcha Trans Indonesia — script.js
// ==========================================================

// Satu nomor WhatsApp untuk semua mobil (format internasional, tanpa + dan spasi).
// GANTI dengan nomor asli klien.
const WA_NUMBER = "6289669326628";

// Data armada. Ganti foto dan harga dengan data asli dari klien.
const cars = [
  {
    name: "Toyota Avanza",
    category: "MPV",
    transmission: "Manual",
    seats: "7 Kursi",
    fuel: "Bensin",
    price: "Rp 350rb",
    image:
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Honda Brio",
    category: "City Car",
    transmission: "Matic",
    seats: "5 Kursi",
    fuel: "Bensin",
    price: "Rp 300rb",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Toyota Innova",
    category: "MPV",
    transmission: "Matic",
    seats: "7 Kursi",
    fuel: "Bensin",
    price: "Rp 550rb",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Honda HR-V",
    category: "SUV",
    transmission: "Matic",
    seats: "5 Kursi",
    fuel: "Bensin",
    price: "Rp 500rb",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Toyota Fortuner",
    category: "SUV",
    transmission: "Matic",
    seats: "7 Kursi",
    fuel: "Diesel",
    price: "Rp 750rb",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Suzuki Ertiga",
    category: "MPV",
    transmission: "Manual",
    seats: "7 Kursi",
    fuel: "Bensin",
    price: "Rp 320rb",
    image:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=85",
  },
];

const navbar = document.querySelector("#navbar");
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector("#menu-nav");
const carGrid = document.querySelector("#car-grid");
const filterList = document.querySelector("#car-filter");
const backToTop = document.querySelector("#back-to-top");
const contactWa = document.querySelector("#contact-wa");

// Gambar cadangan kalau foto mobil gagal dimuat (SVG abu-abu sederhana)
const FALLBACK_IMG =
  "data:image/svg+xml," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='900' height='600'><rect width='100%' height='100%' fill='#EAF5F5'/><text x='50%' y='50%' fill='#5E6F73' font-family='Arial' font-size='28' text-anchor='middle'>Foto belum tersedia</text></svg>",
  );

function waLink(text) {
  const base = `https://wa.me/${WA_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

function observeReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.12 },
  );
  elements.forEach((el) => {
    if (!el.classList.contains("visible")) observer.observe(el);
  });
}

function createCarCard(car) {
  const card = document.createElement("article");
  card.className = "car-card reveal";

  const message = `Halo Falcha Trans, saya tertarik menyewa mobil ${car.name}. Saya ingin menanyakan ketersediaan unit.`;

  card.innerHTML = `
    <div class="car-image">
      <img src="${car.image}" alt="${car.name}" loading="lazy">
      <span class="car-tag">${car.category}</span>
    </div>
    <div class="car-body">
      <div class="car-title-row">
        <h3>${car.name}</h3>
        <p class="car-price"><strong>${car.price}</strong><span>/ hari</span></p>
      </div>
      <ul class="spec-list">
        <li>Transmisi<strong>${car.transmission}</strong></li>
        <li>Kapasitas<strong>${car.seats}</strong></li>
        <li>Bahan bakar<strong>${car.fuel}</strong></li>
      </ul>
      <a class="whatsapp-card" href="${waLink(message)}" target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>
    </div>`;

  const img = card.querySelector("img");
  img.addEventListener(
    "error",
    () => {
      img.src = FALLBACK_IMG;
    },
    { once: true },
  );

  return card;
}

function renderCars(category = "Semua") {
  carGrid.replaceChildren();
  cars
    .filter((car) => category === "Semua" || car.category === category)
    .forEach((car) => carGrid.append(createCarCard(car)));
  observeReveal();
}

function closeMenu() {
  menu.classList.remove("active");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");
  hamburger.setAttribute("aria-label", "Buka menu");
}

function updatePage() {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  backToTop.classList.toggle("visible", window.scrollY > 500);

  let activeId = "beranda";
  document.querySelectorAll("main section[id]").forEach((section) => {
    if (section.getBoundingClientRect().top <= 140) activeId = section.id;
  });
  menu
    .querySelectorAll("a")
    .forEach((link) =>
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${activeId}`,
      ),
    );
}

// Menu mobile
hamburger.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("active");
  hamburger.classList.toggle("active", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
  hamburger.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Filter katalog
filterList.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-button");
  if (!button) return;
  filterList.querySelectorAll(".filter-button").forEach((item) => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  renderCars(button.dataset.category);
});

backToTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);
window.addEventListener("scroll", updatePage, { passive: true });

// Tombol WhatsApp di bagian kontak ikut memakai WA_NUMBER
contactWa.href = waLink("Halo Falcha Trans, saya ingin menyewa mobil.");

renderCars();
updatePage();
observeReveal();