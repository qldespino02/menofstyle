const chips = document.querySelectorAll('.filter-chip');
const cards = document.querySelectorAll('.market-grid > article');
const quickViewButtons = document.querySelectorAll('.quick-view');
const saveButtons = document.querySelectorAll('.save-item');
const modal = document.querySelector('#quickViewModal');
const modalImage = document.querySelector('#quickViewImage');
const modalName = document.querySelector('#quickViewName');
const modalPrice = document.querySelector('#quickViewPrice');
const modalSpec = document.querySelector('#quickViewSpec');
const modalScarcity = document.querySelector('#quickViewScarcity');
const closeQuickView = document.querySelector('#closeQuickView');
const authModal = document.querySelector('#authModal');
const authLogin = document.querySelector('#authLogin');
const authCancel = document.querySelector('#authCancel');
const loginPath = window.location.pathname.includes('/guest/')
  ? '../login/login.html'
  : 'login.html';

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((item) => item.classList.remove('active'));
    chip.classList.add('active');

    const filter = chip.dataset.filter;

    cards.forEach((card) => {
      const tags = card.dataset.tags || 'all';
      const show = filter === 'all' || tags.includes(filter);
      card.style.display = show ? '' : 'none';
    });
  });
});

quickViewButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    if (!card || !modal) {
      return;
    }

    const image = card.querySelector('img');
    const name = card.querySelector('h3');
    const price = card.querySelector('.price');
    const spec = card.querySelector('.spec');
    const scarcity = card.querySelector('.scarcity');

    if (modalImage) {
      modalImage.src = image ? image.src : '';
      modalImage.alt = image ? image.alt : 'Product image';
    }
    if (modalName) {
      modalName.textContent = name ? name.textContent : '';
    }
    if (modalPrice) {
      modalPrice.textContent = price ? price.textContent : '';
    }
    if (modalSpec) {
      modalSpec.textContent = spec ? spec.textContent : '';
    }
    if (modalScarcity) {
      modalScarcity.textContent = scarcity ? scarcity.textContent : '';
    }

    modal.showModal();
  });
});

if (closeQuickView && modal) {
  closeQuickView.addEventListener('click', () => {
    modal.close();
  });

  modal.addEventListener('click', (event) => {
    const box = modal.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;

    if (!inside) {
      modal.close();
    }
  });
}

saveButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (authModal) {
      authModal.showModal();
    }
  });
});

if (authModal) {
  if (authLogin) {
    authLogin.addEventListener('click', () => {
      window.location.href = loginPath;
    });
  }

  if (authCancel) {
    authCancel.addEventListener('click', () => {
      authModal.close();
    });
  }

  authModal.addEventListener('click', (event) => {
    const box = authModal.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;

    if (!inside) {
      authModal.close();
    }
  });
}
