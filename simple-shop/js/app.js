(function () {
  'use strict';

  var shop = window.SimpleShop;
  var cart = shop.createCart();

  var productList = document.getElementById('product-list');
  var cartCount = document.getElementById('cart-count');
  var cartTotal = document.getElementById('cart-total');
  var cartEntries = document.getElementById('cart-entries');
  var clearBtn = document.getElementById('clear-cart');
  var submitBtn = document.getElementById('submit-order');
  var message = document.getElementById('order-message');

  function renderProducts() {
    shop.PRODUCTS.forEach(function (product) {
      var card = document.createElement('div');
      card.className = 'product-card';

      var name = document.createElement('h3');
      name.textContent = product.name;

      var price = document.createElement('p');
      price.className = 'price';
      price.textContent = '￥' + product.price;

      var btn = document.createElement('button');
      btn.textContent = '加入购物车';
      btn.addEventListener('click', function () {
        cart.add(product.id);
        renderCart();
      });

      card.appendChild(name);
      card.appendChild(price);
      card.appendChild(btn);
      productList.appendChild(card);
    });
  }

  function renderCart() {
    cartCount.textContent = String(cart.totalCount());
    cartTotal.textContent = String(cart.totalPrice());

    cartEntries.replaceChildren();
    var entries = cart.entries();
    if (entries.length === 0) {
      var empty = document.createElement('li');
      empty.textContent = '购物车为空';
      cartEntries.appendChild(empty);
    } else {
      entries.forEach(function (entry) {
        var li = document.createElement('li');
        li.textContent =
          entry.name + ' ￥' + entry.price + ' × ' + entry.quantity;
        cartEntries.appendChild(li);
      });
    }
    submitBtn.disabled = !cart.canSubmit();
  }

  clearBtn.addEventListener('click', function () {
    cart.clear();
    renderCart();
  });

  submitBtn.addEventListener('click', function () {
    var result = cart.submit();
    message.textContent = result.message;
    message.className = result.ok ? 'success' : 'error';
    renderCart();
  });

  renderProducts();
  renderCart();
})();
