// Theme toggle
const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  toggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const galleryImages = document.querySelectorAll('.gallery-img');

galleryImages.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'block';
    lightboxImg.src = img.src;
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// Rating interaktif
const starContainer = document.getElementById('starRating');
starContainer.innerHTML = '';
for (let i = 1; i <= 5; i++) {
  const span = document.createElement('span');
  span.innerHTML = '★';
  span.dataset.value = i;
  starContainer.appendChild(span);
}

starContainer.addEventListener('click', (e) => {
  if (e.target.tagName === 'SPAN') {
    const value = +e.target.dataset.value;
    [...starContainer.children].forEach((star, index) => {
      star.style.color = index < value ? '#f4c542' : '#ccc';
    });
    alert(`Kamu memberi rating: ${value} bintang`);
  }
});
