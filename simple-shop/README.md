# SimpleShop

最小单页商城：商品展示、购物车、提交订单。仅使用 HTML / CSS / 原生 JavaScript，测试使用 Node.js 原生 `node --test`，无任何第三方依赖。

## 运行

直接用桌面浏览器打开 `index.html` 即可（双击打开或通过静态服务器访问均可）。

可选：使用任意静态服务器，例如：

```
node -e "require('http').createServer((q,r)=>require('fs').createReadStream('index.html').pipe(r)).listen(8080)"
```

## 功能

- 展示三个固定商品：机械键盘 ￥199、无线鼠标 ￥99、头戴耳机 ￥299
- 每个商品有“加入购物车”按钮，点击后购物车总数量增加
- 实时计算购物车总金额
- 支持“清空购物车”
- 空购物车不可提交订单（提交按钮禁用）
- 非空购物车提交后显示“订单提交成功”，并自动清空购物车

## 测试

需要 Node.js（建议 v18 及以上，使用原生测试能力）。

```
npm test
```

底层执行 `node --test test/shop.test.js`，购物车计算逻辑位于与 DOM 解耦的 `js/shop.js`。

## 目录结构

```
simple-shop/
├─ index.html
├─ css/style.css
├─ js/app.js        # DOM 绑定与交互
├─ js/shop.js       # 商品与购物车纯逻辑（可在 Node 中测试）
├─ test/shop.test.js
├─ package.json     # 无第三方依赖
└─ README.md
```
