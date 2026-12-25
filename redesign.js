const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const cards = [...document.querySelectorAll('.book-card')];
const navigation = document.getElementById('mainNav');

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

  document.getElementById('empty').hidden = visible !== 0;
}

searchInput.addEventListener('input', filterBooks);
categorySelect.addEventListener('change', filterBooks);
document.querySelectorAll('.small-btn[data-title]').forEach(button => {
  button.addEventListener('click', () => {
    const subject = encodeURIComponent(`Enquiry about ${button.dataset.title}`);
    window.location.href = `mailto:simotwowilly4@gmail.com?subject=${subject}`;
  });
});
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('menuToggle').addEventListener('click', () => navigation.classList.toggle('open'));
navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navigation.classList.remove('open'));
});
