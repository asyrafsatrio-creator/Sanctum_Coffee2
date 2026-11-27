// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector('.navbar-nav');
document.querySelector('#hamburger-menu').onclick = (e) => {
  navbarNav.classList.toggle('active');
  e.preventDefault();
};

// Toggle class active untuk search form
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');
document.querySelector('#search-button').onclick = (e) => {
  searchForm.classList.toggle('active');
  searchBox.focus();
  e.preventDefault();
};

// Toggle class active untuk shopping cart
const shoppingCart = document.querySelector('.shopping-cart');
document.querySelector('#shopping-cart-button').onclick = (e) => {
  shoppingCart.classList.toggle('active');
  e.preventDefault();
};

// Klik di luar elemen untuk menutup panel
const hm = document.querySelector('#hamburger-menu');
const sb = document.querySelector('#search-button');
const sc = document.querySelector('#shopping-cart-button');

document.addEventListener('click', function (e) {
  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }
  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove('active');
  }
  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove('active');
  }
});

// Modal Box Detail Produk
const itemDetailModal = document.querySelector('#item-detail-modal');
const modalImg = document.querySelector('#modal-img');
const modalTitle = document.querySelector('#modal-title');
const modalPrice = document.querySelector('#modal-price');
const modalAddCart = document.querySelector('#modal-add-cart');

window.openModal = function (item) {
  modalImg.src = `img/products/${item.img}`;
  modalImg.alt = item.name;
  modalTitle.textContent = item.name;
  modalPrice.textContent = typeof rupiah === 'function' ? rupiah(item.price) : item.price;

  modalAddCart.onclick = (e) => {
    e.preventDefault();
    if (window.Alpine && Alpine.store('cart')) {
      Alpine.store('cart').add(item);
    }
    itemDetailModal.classList.remove('active');
  };

  itemDetailModal.classList.add('active');
};

document.querySelector('.modal .close-icon').onclick = (e) => {
  itemDetailModal.classList.remove('active');
  e.preventDefault();
};

window.onclick = (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.classList.remove('active');
  }
};