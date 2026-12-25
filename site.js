const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const cards = [...document.querySelectorAll('.book-card')];

function filterBooks() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  let visible = 0;

  cards.forEach(card => {
    const matchesText = (card.dataset.search + ' ' + card.innerText).toLowerCase().includes(term);
    const matchesCategory = category === 'all' || card.dataset.category === category;
    const show = matchesText && matchesCategory;
    card.style.display = show ? 'flex' : 'none';
    if (show) visible++;
  });

  document.getElementById('empty').style.display = visible ? 'none' : 'block';
}

searchInput.addEventListener('input', filterBooks);
categorySelect.addEventListener('change', filterBooks);
document.getElementById('year').textContent = new Date().getFullYear();
