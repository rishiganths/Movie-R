const searchInput = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.movie-card')];
const filters = [...document.querySelectorAll('.filter')];
const emptyState = document.getElementById('emptyState');
const resultCount = document.getElementById('resultCount');

let activeGenre = 'All';

function updateMovies() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach(card => {
    const title = card.dataset.title.toLowerCase();
    const genre = card.dataset.genre;
    const matchesSearch = title.includes(query);
    const matchesGenre = activeGenre === 'All' || genre === activeGenre;
    const show = matchesSearch && matchesGenre;
    card.hidden = !show;
    if (show) visible++;
  });

  resultCount.textContent = `${String(visible).padStart(2, '0')} FILMS`;
  emptyState.hidden = visible !== 0;
}

searchInput.addEventListener('input', updateMovies);

filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    activeGenre = button.dataset.genre;
    updateMovies();
  });
});

document.querySelectorAll('.trailer-btn').forEach(button => {
  button.addEventListener('click', () => {
    window.open(button.dataset.trailer, '_blank', 'noopener,noreferrer');
  });
});

updateMovies();
