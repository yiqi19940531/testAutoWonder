(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.SimpleShop = factory();
  }
})(this, function () {
  'use strict';

  var PRODUCTS = [
    { id: 'keyboard', name: '机械键盘', price: 199 },
    { id: 'mouse', name: '无线鼠标', price: 99 },
    { id: 'headset', name: '头戴耳机', price: 299 }
  ];

  function getProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) {
        return PRODUCTS[i];
      }
    }
    return null;
  }

  function createCart() {
    var items = {};

    function add(productId) {
      var product = getProduct(productId);
      if (!product) {
        throw new Error('未知商品: ' + productId);
      }
      items[productId] = (items[productId] || 0) + 1;
    }

    function clear() {
      items = {};
    }

    function totalCount() {
      var count = 0;
      for (var id in items) {
        count += items[id];
      }
      return count;
    }

    function totalPrice() {
      var total = 0;
      for (var id in items) {
        total += getProduct(id).price * items[id];
      }
      return total;
    }

    function entries() {
      var list = [];
      for (var id in items) {
        var product = getProduct(id);
        list.push({
          id: id,
          name: product.name,
          price: product.price,
          quantity: items[id]
        });
      }
      return list;
    }

    function canSubmit() {
      return totalCount() > 0;
    }

    function submit() {
      if (!canSubmit()) {
        return { ok: false, message: '购物车为空，无法提交订单' };
      }
      var total = totalPrice();
      clear();
      return { ok: true, message: '订单提交成功', total: total };
    }

    return {
      add: add,
      clear: clear,
      totalCount: totalCount,
      totalPrice: totalPrice,
      entries: entries,
      canSubmit: canSubmit,
      submit: submit
    };
  }

  return {
    PRODUCTS: PRODUCTS,
    createCart: createCart
  };
});
