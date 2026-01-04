// Ambil elemen
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

// Event klik
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

const images = [
  "3.jpg",
  "2.jpg",
  "img3.jpg"
];

let currentIndex = 0;
const heroImg = document.getElementById("hero-image");
const dotsContainer = document.getElementById("dots");

// Buat dot indicator secara dinamis
images.forEach((_, index) => {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  dot.addEventListener("click", () => goToImage(index));
  dotsContainer.appendChild(dot);
});

function updateSlider() {
  heroImg.classList.add("fade-out");

  setTimeout(() => {
    heroImg.src = images[currentIndex];
    heroImg.classList.remove("fade-out");

    // Update active dot
    const dots = document.querySelectorAll(".dot");
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }, 500);
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  updateSlider();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateSlider();
}

function goToImage(index) {
  currentIndex = index;
  updateSlider();
}

// Auto-slide
setInterval(nextImage, 5000);

// Inisialisasi awal
updateSlider();

document.getElementById('searchBtn').addEventListener('click', function () {
  const input = document.getElementById('searchInput').value.toLowerCase().trim();

  if (input.includes("hotel legendaris") || input.includes("khas parapat") || input.includes("danau toba")) {
    window.location.href = "hotel.html";
  } else {
    alert("Tidak ditemukan: " + input);
  }
});

// Tekan Enter = pencarian juga jalan
document.getElementById('searchInput').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    document.getElementById('searchBtn').click();
  }
});
