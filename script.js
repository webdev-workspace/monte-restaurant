const menuItems = {
  starters: [
    {name:'Тартар из говядины',description:'Вырезка, каперсы, крем из желтка, бриошь',price:'890 ₽',image:'menu/starters/beef-tartare'},
    {name:'Буррата и томаты',description:'Сезонные томаты, базилик, масло первого отжима',price:'760 ₽',image:'menu/starters/burrata-tomatoes'},
    {name:'Паштет из птицы',description:'Яблочный чатни, фундук, хлеб из нашей пекарни',price:'620 ₽',image:'menu/starters/poultry-pate'}
  ],
  mains: [
    {name:'Утиная грудка',description:'Пюре из пастернака, вишнёвый соус, тимьян',price:'1 480 ₽',image:'menu/mains/duck-breast'},
    {name:'Томлёная говядина',description:'Картофельный крем, демиглас, зелёное масло',price:'1 690 ₽',image:'menu/mains/braised-beef',fallbackExtension:'png'},
    {name:'Паппарделле с грибами',description:'Домашняя паста, лесные грибы, пармезан',price:'1 120 ₽',image:'menu/mains/mushroom-pappardelle'}
  ],
  desserts: [
    {name:'Тарт татен',description:'Карамелизированное яблоко, ванильный крем',price:'590 ₽',image:'menu/desserts/tarte-tatin'},
    {name:'Шоколадный крем',description:'Тёмный шоколад, морская соль, фундук',price:'640 ₽',image:'menu/desserts/chocolate-cream'},
    {name:'Медовик MONTE',description:'Лёгкий крем, липовый мёд, сезонные ягоды',price:'570 ₽',image:'menu/desserts/honey-cake'}
  ],
  drinks: [
    {name:'Домашний лимонад',description:'Лимон, бузина, свежая мята · 300 мл',price:'390 ₽',image:'menu/drinks/homemade-lemonade'},
    {name:'Эспрессо-тоник',description:'Двойной эспрессо, тоник, апельсин · 250 мл',price:'420 ₽',image:'menu/drinks/espresso-tonic'},
    {name:'Чайная коллекция',description:'Ассам, сенча или травяной сбор · 500 мл',price:'490 ₽',image:'menu/drinks/tea-collection'}
  ]
};

const menuGrid = document.querySelector('#menu-grid');
const menuTabs = Array.from(document.querySelectorAll('.menu-tab'));

function renderMenu(category) {
  if (!menuGrid || !menuItems[category]) return false;

  menuGrid.innerHTML = menuItems[category].map(dish => {
    const imageBase = `assets/images/${dish.image}`;
    const fallbackExtension = dish.fallbackExtension || 'jpg';
    const avifSrcset = [480, 900, 1200].map(width => `${imageBase}-${width}.avif ${width}w`).join(', ');
    const fallbackSrcset = [480, 900, 1200].map(width => `${imageBase}-${width}.${fallbackExtension} ${width}w`).join(', ');
    return `
      <article class="dish-card">
        <picture>
          <source type="image/avif" srcset="${avifSrcset}" sizes="(max-width: 700px) 86vw, (max-width: 1000px) 42vw, 23vw">
          <img src="${imageBase}-1200.${fallbackExtension}"
            srcset="${fallbackSrcset}"
            sizes="(max-width: 700px) 86vw, (max-width: 1000px) 42vw, 23vw"
            alt="${dish.name}" loading="lazy" decoding="async">
        </picture>
        <div class="dish-info"><h3>${dish.name}</h3><span class="dish-price">${dish.price}</span><p>${dish.description}</p></div>
      </article>`;
  }).join('');

  return true;
}

function selectMenuTab(tab, moveFocus = false) {
  if (!tab) return;
  menuTabs.forEach(item => {
    const selected = item === tab;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  renderMenu(tab.dataset.category);
  if (menuGrid && tab.id) menuGrid.setAttribute('aria-labelledby', tab.id);
  if (moveFocus) tab.focus();
}

menuTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectMenuTab(tab));
  tab.addEventListener('keydown', event => {
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % menuTabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + menuTabs.length) % menuTabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = menuTabs.length - 1;
    else return;

    event.preventDefault();
    selectMenuTab(menuTabs[nextIndex], true);
  });
});

if (menuTabs.length) selectMenuTab(menuTabs.find(tab => tab.getAttribute('aria-selected') === 'true') || menuTabs[0]);

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

function closeMobileNav() {
  if (!menuToggle || !mainNav) return;
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Открыть меню');
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
    mainNav.classList.toggle('open', !isOpen);
  });

  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobileNav));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMobileNav();
      menuToggle.focus();
    }
  });
}

const dateInput = document.querySelector('input[name="date"]');
if (dateInput) {
  const now = new Date();
  const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;
}

const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

const bookingForm = document.querySelector('#booking-form');
const formSuccess = document.querySelector('#form-success');
if (bookingForm) {
  const phoneInput = bookingForm.elements.namedItem('phone');
  const confirmationButton = bookingForm.querySelector('.submit-button');

  function showDemoConfirmation(event) {
    event.preventDefault();
    if (formSuccess) formSuccess.hidden = true;

    if (phoneInput && typeof phoneInput.setCustomValidity === 'function') {
      const value = phoneInput.value.trim();
      const digits = value.replace(/\D/g, '');
      const allowedCharacters = /^[+\d\s()-]+$/.test(value);
      const validRussianLength = digits.length === 10 || (digits.length === 11 && /^[78]/.test(digits));
      phoneInput.setCustomValidity(allowedCharacters && validRussianLength ? '' : 'Введите корректный номер: 10 цифр или российский номер с кодом 7/8.');
    }

    const valid = typeof bookingForm.reportValidity === 'function'
      ? bookingForm.reportValidity()
      : bookingForm.checkValidity();
    if (!valid) return;

    if (formSuccess) {
      formSuccess.hidden = false;
      if (typeof formSuccess.scrollIntoView === 'function') {
        formSuccess.scrollIntoView({behavior: 'smooth', block: 'nearest'});
      }
    }
  }

  bookingForm.addEventListener('submit', showDemoConfirmation);
  if (confirmationButton) confirmationButton.addEventListener('click', showDemoConfirmation);
  bookingForm.addEventListener('keydown', event => {
    const target = event.target;
    if (event.key === 'Enter' && target?.tagName === 'INPUT' && target.type !== 'date') {
      event.preventDefault();
      showDemoConfirmation(event);
    }
  });

  if (phoneInput && typeof phoneInput.addEventListener === 'function') {
    phoneInput.addEventListener('input', () => phoneInput.setCustomValidity(''));
  }
  bookingForm.addEventListener('input', () => {
    if (formSuccess) formSuccess.hidden = true;
  });
}

const revealElements = document.querySelectorAll('.reveal');
if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }), {threshold: 0.12});
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('is-visible'));
}
