const content = document.getElementById('content');
const pageButtons = document.querySelectorAll('.page-btn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const pages = {
  1: "<h2>Halaman 1</h2><p>Ini konten dari halaman pertama.</p>",
  2: "<h2>Halaman 2</h2><p>Ini konten dari halaman kedua.</p>",
  3: "<h2>Halaman 3</h2><p>Ini konten dari halaman ketiga.</p>",
};

let currentPage = 1;

function showPage(page) {
  content.innerHTML = pages[page];
  currentPage = page;

  // Update tombol aktif
  pageButtons.forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.page) === page) {
      btn.classList.add('active');
    }
  });

  // Atur disable jika di batas
  prevBtn.disabled = page === 1;
  nextBtn.disabled = page === Object.keys(pages).length;
}

// Inisialisasi halaman pertama
showPage(currentPage);

// Event untuk tombol angka
pageButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const page = parseInt(btn.dataset.page);
    showPage(page);
  });
});

// Event tombol prev
prevBtn.addEventListener('click', () => {
  if (currentPage > 1) {
    showPage(currentPage - 1);
  }
});

// Event tombol next
nextBtn.addEventListener('click', () => {
  if (currentPage < Object.keys(pages).length) {
    showPage(currentPage + 1);
  }
});
