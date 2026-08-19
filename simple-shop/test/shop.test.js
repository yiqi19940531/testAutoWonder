'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const shop = require('../js/shop.js');

test('空购物车总数量为 0', () => {
  const cart = shop.createCart();
  assert.equal(cart.totalCount(), 0);
});

test('空购物车总金额为 0', () => {
  const cart = shop.createCart();
  assert.equal(cart.totalPrice(), 0);
});

test('加入机械键盘后总金额为 199', () => {
  const cart = shop.createCart();
  cart.add('keyboard');
  assert.equal(cart.totalPrice(), 199);
  assert.equal(cart.totalCount(), 1);
});

test('加入机械键盘和无线鼠标后总金额为 298', () => {
  const cart = shop.createCart();
  cart.add('keyboard');
  cart.add('mouse');
  assert.equal(cart.totalPrice(), 298);
  assert.equal(cart.totalCount(), 2);
});

test('清空购物车后数量和金额恢复为 0', () => {
  const cart = shop.createCart();
  cart.add('keyboard');
  cart.add('headset');
  cart.clear();
  assert.equal(cart.totalCount(), 0);
  assert.equal(cart.totalPrice(), 0);
});

test('空购物车不可提交订单', () => {
  const cart = shop.createCart();
  assert.equal(cart.canSubmit(), false);
  const result = cart.submit();
  assert.equal(result.ok, false);
});

test('非空购物车可提交订单，提交后显示订单提交成功并清空购物车', () => {
  const cart = shop.createCart();
  cart.add('headset');
  const result = cart.submit();
  assert.equal(result.ok, true);
  assert.equal(result.message, '订单提交成功');
  assert.equal(cart.totalCount(), 0);
  assert.equal(cart.totalPrice(), 0);
});
