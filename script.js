// Sidebar toggle with localStorage persist
const toggleBtn = document.getElementById('toggle-btn');
const sidebar = document.getElementById('sidebar');

function setCollapsed(state){
  if(state) sidebar.classList.add('collapsed');
  else sidebar.classList.remove('collapsed');
  localStorage.setItem('sidebarCollapsed', state ? '1' : '0');
}

toggleBtn.addEventListener('click', () => {
  const collapsed = sidebar.classList.toggle('collapsed');
  setCollapsed(collapsed);
});

// restore state
setCollapsed(localStorage.getItem('sidebarCollapsed') === '1');

// simple search filter for project cards
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  const cards = document.querySelectorAll('.project');
  cards.forEach(card => {
    const text = (card.innerText || '').toLowerCase();
    card.style.display = text.includes(q) ? '' : 'none';
  });
});
