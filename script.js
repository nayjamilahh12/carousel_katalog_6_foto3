
const slides = document.querySelectorAll(".slide");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const current = document.getElementById("current");
const dotsContainer = document.getElementById("dots");

let index = 0;

// Membuat indikator titik
slides.forEach((slide, i) => {
  const dot = document.createElement("button");

  dot.classList.add("dot");
  dot.setAttribute("aria-label", `Foto ${i + 1}`);

  dot.addEventListener("click", () => {
    showSlide(i);
  });

  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Menampilkan foto
function showSlide(i) {
  index = (i + slides.length) % slides.length;

  slides.forEach((slide, n) => {
    slide.classList.toggle("active", n === index);
    dots[n].classList.toggle("active", n === index);
  });

  current.textContent = String(index + 1).padStart(2, "0");
}

// Tombol sebelumnya
prev.addEventListener("click", () => {
  showSlide(index - 1);
});

// Tombol berikutnya
next.addEventListener("click", () => {
  showSlide(index + 1);
});

// Geser foto menggunakan jari
let startX = 0;

const carousel = document.querySelector(".slides");

carousel.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
}, { passive: true });

carousel.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;
  const distance = endX - startX;

  if (Math.abs(distance) > 50) {
    if (distance < 0) {
      showSlide(index + 1);
    } else {
      showSlide(index - 1);
    }
  }
});

// Foto pertama
showSlide(0);
