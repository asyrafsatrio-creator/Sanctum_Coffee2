document.addEventListener('alpine:init', () => {
  Alpine.data('products', () => ({
    items: [
      { id: 1, name: 'Robusta Brazil', img: '1.jpg', price: 20000 },
      { id: 2, name: 'Arabica Blend', img: '2.jpg', price: 25000 },
      { id: 3, name: 'Primo Passo', img: '3.jpg', price: 30000 },
      { id: 4, name: 'Aceh Gayo', img: '4.jpg', price: 35000 },
      { id: 5, name: 'Sumatra Mandheling', img: '5.jpg', price: 40000 },
    ],
  }));

  Alpine.store('cart', {
    items: [],
    total: 0,
    quantity: 0,

    add(newItem) {
      const cartItem = this.items.find((item) => item.id === newItem.id);

      if (!cartItem) {
        this.items.push({ ...newItem, quantity: 1, total: newItem.price });
        this.quantity++;
        this.total += newItem.price;
      } else {
        this.items = this.items.map((item) => {
          if (item.id !== newItem.id) {
            return item;
          }
          item.quantity++;
          item.total = item.price * item.quantity;
          this.quantity++;
          this.total += item.price;
          return item;
        });
      }
    },

    remove(id) {
      const cartItem = this.items.find((item) => item.id === id);
      if (!cartItem) return;

      if (cartItem.quantity > 1) {
        this.items = this.items.map((item) => {
          if (item.id !== id) {
            return item;
          }
          item.quantity--;
          item.total = item.price * item.quantity;
          this.quantity--;
          this.total -= item.price;
          return item;
        });
      } else if (cartItem.quantity === 1) {
        this.items = this.items.filter((item) => item.id !== id);
        this.quantity--;
        this.total -= cartItem.price;
      }
    },
  });
});

// Validasi Form Checkout & Request Snap Token
document.addEventListener('DOMContentLoaded', () => {
  const checkoutButton = document.querySelector('.checkout-button');
  const form = document.querySelector('#checkoutForm');

  if (!checkoutButton || !form) return;

  checkoutButton.disabled = true;

  const checkFormFields = () => {
    const inputs = form.querySelectorAll('input[type="text"], input[type="email"], input[type="number"]');
    const allFilled = Array.from(inputs).every((input) => input.value.trim().length > 0);

    if (allFilled) {
      checkoutButton.disabled = false;
      checkoutButton.classList.remove('disabled');
    } else {
      checkoutButton.disabled = true;
      checkoutButton.classList.add('disabled');
    }
  };

  form.addEventListener('keyup', checkFormFields);
  form.addEventListener('change', checkFormFields);

  checkoutButton.addEventListener('click', async function (e) {
    e.preventDefault();
    if (checkoutButton.disabled) return;

    const formData = new FormData(form);
    const params = new URLSearchParams(formData);

    try {
      const response = await fetch('php/placeOrder.php', {
        method: 'POST',
        body: params,
      });
      const token = (await response.text()).trim();
      if (token && window.snap) {
        window.snap.pay(token);
      } else {
        console.error('Token transaksi tidak diterima:', token);
      }
    } catch (err) {
      console.error('Gagal memproses pesanan:', err.message);
    }
  });
});

// Helper Format Rupiah
const rupiah = (number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(number);
};