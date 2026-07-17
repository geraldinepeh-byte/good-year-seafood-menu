
const menuContainer = document.getElementById('menuContainer');
const categoryNav = document.getElementById('categoryNav');
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');

function slugify(text){
  return text.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
}
function renderMenu(query=''){
  const q = query.trim().toLowerCase();
  menuContainer.innerHTML = '';
  categoryNav.innerHTML = '';
  let visibleCount = 0;
  window.MENU_DATA.forEach((section, index) => {
    const filtered = section.items.filter(item => (item[0]+' '+item[1]+' '+item[2]).toLowerCase().includes(q));
    if(!filtered.length) return;
    visibleCount += filtered.length;
    const id = slugify(section.category);
    const button = document.createElement('button');
    button.textContent = `${section.emoji} ${section.category}`;
    if(categoryNav.children.length === 0) button.classList.add('active');
    button.onclick = () => {
      document.getElementById(id).scrollIntoView({behavior:'smooth'});
      document.querySelectorAll('.category-nav button').forEach(b=>b.classList.remove('active'));
      button.classList.add('active');
    };
    categoryNav.appendChild(button);

    const sectionEl = document.createElement('section');
    sectionEl.className = 'menu-category';
    sectionEl.id = id;
    sectionEl.innerHTML = `
      <div class="category-title"><span class="emoji">${section.emoji}</span><h3>${section.category}</h3></div>
      ${section.note ? `<p class="category-note">${section.note}</p>` : ''}
      <div class="menu-grid"></div>`;
    const grid = sectionEl.querySelector('.menu-grid');
    filtered.forEach(item => {
      const card = document.createElement('article');
      card.className = 'menu-card' + (item[3] ? ' with-image' : '');
      card.innerHTML = `
        ${item[3] ? `<img src="assets/${item[3]}" alt="${item[0]}">` : ''}
        <div><h4>${item[0]}</h4><p class="cn">${item[1]}</p></div>
        <div class="price">${item[2]}</div>`;
      grid.appendChild(card);
    });
    menuContainer.appendChild(sectionEl);
  });
  emptyState.hidden = visibleCount !== 0;
  categoryNav.style.display = visibleCount ? 'flex' : 'none';
}
searchInput.addEventListener('input', e => renderMenu(e.target.value));
renderMenu();
