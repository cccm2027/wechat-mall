/**
 * 微商城前台 SPA（移动端 H5）
 * 路由基于 hash：#/home #/category #/messages #/cart #/mine #/detail/:id
 */
(function () {
  const { esc, fmtPrice, toast, catName } = MALL;
  const app = document.getElementById('app');

  const products = () => MALL_DATA.products;
  const productById = id => products().find(p => p.id === id);

  /* ---------------- 购物车状态 ---------------- */
  const getCart = () => MALL.state.cart;
  const saveCart = c => { MALL.state.cart = c; };

  function addToCart(id, qty = 1) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (item) item.qty += qty;
    else cart.push({ id, qty, checked: true });
    saveCart(cart);
  }

  /* ---------------- 路由 ---------------- */
  function route() {
    const h = location.hash.replace(/^#/, '') || '/home';
    const parts = h.split('/').filter(Boolean);
    const root = parts[0] || 'home';
    if (root === 'detail') { renderDetail(parts[1]); document.querySelector('.tabbar')?.remove(); return; }
    else if (root === 'orders') renderOrders();
    else if (root === 'points') renderPoints();
    else if (root === 'coupons') renderCoupons();
    else if (root === 'redpackets') renderRedPackets();
    else if (['home', 'category', 'messages', 'cart', 'mine'].includes(root)) views[root]();
    else views.home();
    bindTabbar(root);
  }

  /* ---------------- 公共片段 ---------------- */
  function productCard(p) {
    return `
      <div class="product-card" data-action="go" data-hash="#/detail/${p.id}">
        <img src="${p.images[0]}" alt="${esc(p.name)}">
        <div class="info">
          <div class="name"><span class="tag">${p.tag}</span>${esc(p.name)}</div>
          <div class="price-row">
            <span class="price">${fmtPrice(p.price)}</span>
            <span class="origin">${fmtPrice(p.originalPrice)}</span>
            <span class="sales">已售 ${p.sales}</span>
          </div>
        </div>
      </div>`;
  }

  function emptyCartHtml() {
    return `<div class="cart-empty">购物车还是空的，快去逛逛吧～</div>`;
  }

  /* ---------------- 页面视图 ---------------- */
  const views = {
    home() {
      const keyword = views._kw || '';
      const kw = keyword.trim().toLowerCase();
      const match = p => !kw || p.name.toLowerCase().includes(kw) || p.intro.toLowerCase().includes(kw);
      const news = products().filter(p => p.tag === '上新' && match(p));
      const hot = products().filter(p => p.tag === '热销' && match(p));
      const banners = MALL_DATA.banners;

      app.innerHTML = `
        <div class="topbar">
          <div class="search-box">
            <span class="icon">🔍</span>
            <input id="kw" type="text" placeholder="请输入搜索关键字" value="${esc(keyword)}">
            ${keyword ? '<button class="search-clear" data-action="clear-kw">✕</button>' : ''}
            <button class="search-btn" data-action="search">搜索</button>
          </div>
        </div>
        <div class="swiper" id="swiper">
          ${banners.map((b, i) => `
            <div class="slide ${i === 0 ? 'active' : ''}" style="background:${b.theme}">
              <h3>${esc(b.title)}</h3><p>${esc(b.subtitle)}</p>
            </div>`).join('')}
          <div class="dots">${banners.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
        </div>
        <div class="quick-grid">
          ${MALL_DATA.categories.map(c => `
            <div class="item" data-action="go" data-hash="#/category">
              <div class="emoji">${c.image.includes('cat-phone') ? '📱' : c.image.includes('cat-home') ? '❄️' : c.image.includes('cat-wear') ? '👕' : c.image.includes('cat-beauty') ? '✨' : c.image.includes('cat-food') ? '☕' : '🛏️'}</div>
              <div class="label">${esc(c.name)}</div>
            </div>`).join('')}
        </div>
        <div class="section">
          <div class="section-head"><h2>每周上新</h2><span class="more">更多</span></div>
          <div class="product-grid">${news.map(productCard).join('') || '<p>暂无商品</p>'}</div>
        </div>
        <div class="section">
          <div class="section-head"><h2>热销推荐</h2><span class="more">更多</span></div>
          <div class="product-grid">${hot.map(productCard).join('') || '<p>暂无商品</p>'}</div>
        </div>`;

      // 轮播自动播放
      const sw = document.getElementById('swiper');
      let idx = 0;
      const slides = sw.querySelectorAll('.slide');
      const dots = sw.querySelectorAll('.dots i');
      clearInterval(sw._t);
      sw._t = setInterval(() => {
        slides[idx].classList.remove('active'); dots[idx].classList.remove('on');
        idx = (idx + 1) % slides.length;
        slides[idx].classList.add('active'); dots[idx].classList.add('on');
      }, 3000);

      const input = document.getElementById('kw');
      input.addEventListener('input', () => { views._kw = input.value; });
      document.querySelector('[data-action="search"]').addEventListener('click', () => {
        views._kw = input.value; route();
      });
    },

    category() {
      const cats = MALL_DATA.categories;
      app.innerHTML = `
        <div class="category-wrap">
          <div class="cat-menu" id="catMenu">
            ${cats.map((c, i) => `<div class="item ${i === 0 ? 'on' : ''}" data-action="cat" data-id="${c.id}">${esc(c.name)}</div>`).join('')}
          </div>
          <div class="cat-list" id="catList">
            ${cats.map(c => {
              const list = products().filter(p => p.categoryId === c.id);
              return `
              <div class="cat-group" id="cat-${c.id}">
                <h3>${esc(c.name)}</h3>
                <div class="goods">${list.map(productCard).join('') || '<p>暂无商品</p>'}</div>
              </div>`;
            }).join('')}
          </div>
        </div>`;

      document.querySelectorAll('#catMenu .item').forEach(el => {
        el.addEventListener('click', () => {
          document.querySelectorAll('#catMenu .item').forEach(x => x.classList.remove('on'));
          el.classList.add('on');
          const target = document.getElementById('cat-' + el.dataset.id);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    },

    messages() {
      app.innerHTML = `
        <div class="topbar"><div class="search-box"><span class="icon">💬</span><span style="font-weight:600;color:#fff">消息</span></div></div>
        <div class="msg-list">
          ${MALL_DATA.messages.map(m => `
            <div class="msg-item">
              <div class="msg-avatar">${m.avatar}</div>
              <div class="msg-main">
                <div class="msg-top"><span class="name">${esc(m.name)}</span><span class="time">${esc(m.time)}</span></div>
                <div class="msg-content">${esc(m.content)}</div>
                <div class="msg-tag">${esc(m.type)}</div>
              </div>
            </div>`).join('')}
        </div>`;
    },

    cart() {
      const cart = getCart();
      const list = cart.map(i => ({ item: i, p: productById(i.id) })).filter(x => x.p);
      const checked = list.filter(x => x.item.checked);
      const total = checked.reduce((s, x) => s + x.p.price * x.item.qty, 0);
      const count = checked.reduce((s, x) => s + x.item.qty, 0);

      app.innerHTML = `
        <div class="topbar"><div class="search-box"><span class="icon">🛒</span><span style="font-weight:600;color:#fff">购物车</span></div></div>
        ${list.length === 0 ? emptyCartHtml() : `
        <div class="cart-list">
          ${list.map(({ item, p }) => `
            <div class="cart-item">
              <input type="checkbox" class="cart-check" ${item.checked ? 'checked' : ''} data-action="check" data-id="${p.id}">
              <img src="${p.images[0]}" alt="${esc(p.name)}">
              <div class="cart-info">
                <div class="name">${esc(p.name)}</div>
                <div class="price">${fmtPrice(p.price)}</div>
                <div class="cart-op">
                  <div class="qty">
                    <button data-action="minus" data-id="${p.id}">-</button>
                    <span>${item.qty}</span>
                    <button data-action="plus" data-id="${p.id}">+</button>
                  </div>
                  <button class="cart-del" data-action="del" data-id="${p.id}">删除</button>
                </div>
              </div>
            </div>`).join('')}
        </div>
        <div class="cart-footer">
          <div class="total">合计：<span class="num">${fmtPrice(total)}</span></div>
          <button class="settle-btn" data-action="checkout">结算(${count})</button>
        </div>`}`;
    },

    mine() {
      const user = MALL.state.user;
      const orders = MALL_DATA.orders;
      const statuses = ['待付款', '待收货', '待评价', '退货/售后'];
      app.innerHTML = `
        <div class="mine-head">
          <div class="mine-avatar">${user ? '🙂' : '👤'}</div>
          <div class="who">
            <div class="nick">${user ? esc(user.name) : '未登录'}</div>
            <div class="sub">${user ? '欢迎回来，祝您购物愉快' : '登录后查看订单与优惠'}</div>
          </div>
          ${user
            ? '<button class="logout-btn" data-action="logout">退出</button>'
            : '<button class="login-btn" data-action="login">登录</button>'}
        </div>
        <div class="order-status">
          <h3>我的订单</h3>
          <div class="status-grid">
            ${statuses.map(s => `
              <div class="item" data-action="go" data-hash="#/orders?status=${encodeURIComponent(s)}">
                <div class="icon">📦</div><div class="label">${s}</div>
              </div>`).join('')}
          </div>
        </div>
        <div class="mine-menu">
          <div class="row" data-action="go" data-hash="#/orders"><span>全部订单</span><span class="arrow">›</span></div>
          <div class="row" data-action="go" data-hash="#/points"><span>我的积分</span><span class="arrow">›</span></div>
          <div class="row" data-action="go" data-hash="#/coupons"><span>我的优惠券</span><span class="arrow">›</span></div>
          <div class="row" data-action="go" data-hash="#/redpackets"><span>我的红包</span><span class="arrow">›</span></div>
        </div>`;
    }
  };

  /* ---------------- 子页面 ---------------- */
  function renderOrders() {
    const params = new URLSearchParams(location.hash.split('?')[1] || '');
    const status = params.get('status');
    let list = MALL_DATA.orders;
    if (status) list = list.filter(o => o.status === status);
    app.innerHTML = `
      <div class="topbar"><div class="search-box"><span class="icon">📦</span><span style="font-weight:600;color:#fff">${status || '全部订单'}</span></div></div>
      <div class="sub-list">
        ${list.map(o => `
          <div class="sub-row">
            <div style="display:flex;gap:10px">
              <img src="${o.cover}" style="width:60px;height:60px;border-radius:8px" alt="">
              <div>
                <div class="name" style="font-size:13px">${esc(o.productName)}</div>
                <div class="muted">单号 ${o.id}</div>
                <div class="muted">×${o.count}</div>
              </div>
            </div>
            <div style="text-align:right">
              <div class="sub-amount">${fmtPrice(o.amount)}</div>
              <div class="muted">${o.status}</div>
            </div>
          </div>`).join('') || '<div class="cart-empty">暂无相关订单</div>'}
      </div>`;
  }

  function renderPoints() {
    app.innerHTML = `
      <div class="topbar"><div class="search-box"><span class="icon">⭐</span><span style="font-weight:600;color:#fff">我的积分</span></div></div>
      <div class="sub-list">
        ${MALL_DATA.points.map(p => `
          <div class="sub-row">
            <div><div>${p.remark}</div><div class="muted">${p.date}</div></div>
            <div class="sub-amount">+${p.change}</div>
          </div>`).join('')}
      </div>`;
  }

  function renderCoupons() {
    app.innerHTML = `
      <div class="topbar"><div class="search-box"><span class="icon">🎟️</span><span style="font-weight:600;color:#fff">我的优惠券</span></div></div>
      <div class="sub-list">
        ${MALL_DATA.coupons.map(c => `
          <div class="sub-row">
            <div><div>${c.title}</div><div class="muted">${c.condition} · ${c.expire}</div></div>
            <div class="sub-amount">${c.status}</div>
          </div>`).join('')}
      </div>`;
  }

  function renderRedPackets() {
    app.innerHTML = `
      <div class="topbar"><div class="search-box"><span class="icon">🧧</span><span style="font-weight:600;color:#fff">我的红包</span></div></div>
      <div class="sub-list">
        ${MALL_DATA.redPackets.map(r => `
          <div class="sub-row">
            <div><div>${r.title}</div><div class="muted">有效期至 ${r.expire}</div></div>
            <div class="sub-amount">¥${r.amount} · ${r.status}</div>
          </div>`).join('')}
      </div>`;
  }

  /* ---------------- 详情页 ---------------- */
  function renderDetail(id) {
    const p = productById(id);
    if (!p) { location.hash = '#/home'; return; }
    app.innerHTML = `
      <div class="detail-gallery"><img src="${p.images[0]}" alt="${esc(p.name)}"></div>
      <div class="detail-body">
        <div class="detail-price"><small>¥</small>${p.price}</div>
        <div class="detail-name">${esc(p.name)}</div>
        <div class="detail-meta">
          运费：${p.freight === 0 ? '免运费' : fmtPrice(p.freight) + ' 起'}　库存：${p.stock} 件<br>
          规格：${esc(p.spec)}　评分：${p.rating} 分
        </div>
      </div>
      <div class="detail-section">
        <h4>商品介绍</h4>
        <p>${esc(p.intro)}</p>
      </div>
      <div class="detail-section">
        <h4>规格参数</h4>
        <p>分类：${catName(p.categoryId)}<br>规格：${esc(p.spec)}<br>商品编号：${p.id}</p>
      </div>
      <div class="detail-bar">
        <div class="side" data-action="service"><span class="icon">💬</span><span>客服</span></div>
        <div class="side" data-action="go" data-hash="#/cart"><span class="icon">🛒</span><span>购物车</span></div>
        <button class="btn cart" data-action="add-cart" data-id="${p.id}">加入购物车</button>
        <button class="btn" data-action="buy-now" data-id="${p.id}">立即购买</button>
      </div>`;
  }

  /* ---------------- 底部导航 ---------------- */
  function bindTabbar(root) {
    document.querySelector('.tabbar')?.remove();
    const tabs = [
      ['home', '🏠', '首页'], ['category', '🗂️', '分类'], ['messages', '💬', '消息'],
      ['cart', '🛒', '购物车'], ['mine', '👤', '我的']
    ];
    const bar = document.createElement('div');
    bar.className = 'tabbar';
    bar.innerHTML = tabs.map(([k, icon, label]) =>
      `<div class="tab ${root === k ? 'on' : ''}" data-action="go" data-hash="#/${k}">
        <div class="icon">${icon}</div><div class="label">${label}</div></div>`).join('');
    document.body.appendChild(bar);
  }

  /* ---------------- 全局事件委托 ---------------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const act = el.dataset.action;

    if (act === 'go') { location.hash = el.dataset.hash; return; }
    if (act === 'search') { views._kw = document.getElementById('kw').value; route(); return; }
    if (act === 'clear-kw') { views._kw = ''; route(); return; }
    if (act === 'cat') {
      document.querySelectorAll('#catMenu .item').forEach(x => x.classList.remove('on'));
      el.classList.add('on');
      const t = document.getElementById('cat-' + el.dataset.id);
      if (t) t.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const id = el.dataset.id;
    if (act === 'add-cart') { addToCart(id); toast('已加入购物车'); return; }
    if (act === 'buy-now') { addToCart(id); location.hash = '#/cart'; return; }
    if (act === 'service') { toast('客服功能演示：请稍后接入在线客服'); return; }
    if (act === 'check') {
      const cart = getCart();
      const it = cart.find(i => i.id === id);
      if (it) { it.checked = !it.checked; saveCart(cart); views.cart(); }
      return;
    }
    if (act === 'plus') {
      const cart = getCart();
      const it = cart.find(i => i.id === id);
      if (it) { it.qty += 1; saveCart(cart); views.cart(); }
      return;
    }
    if (act === 'minus') {
      const cart = getCart();
      const it = cart.find(i => i.id === id);
      if (it) { it.qty -= 1; if (it.qty <= 0) saveCart(cart.filter(i => i.id !== id)); else saveCart(cart); views.cart(); }
      return;
    }
    if (act === 'del') {
      saveCart(getCart().filter(i => i.id !== id));
      toast('已删除'); views.cart();
      return;
    }
    if (act === 'checkout') {
      const cart = getCart().filter(i => !i.checked);
      saveCart(cart);
      toast('订单已提交，感谢购买');
      views.cart();
      return;
    }
    if (act === 'login') { showLogin(); return; }
    if (act === 'logout') { MALL.state.user = null; toast('已退出登录'); views.mine(); return; }
  });

  function showLogin() {
    const mask = document.createElement('div');
    mask.className = 'login-mask';
    mask.innerHTML = `
      <div class="login-box">
        <h3>登录微商城</h3>
        <input id="loginName" type="text" placeholder="请输入昵称">
        <input id="loginPwd" type="password" placeholder="请输入密码（演示）">
        <div class="actions">
          <button class="cancel" data-action="cancel-login">取消</button>
          <button data-action="do-login">登录</button>
        </div>
      </div>`;
    document.body.appendChild(mask);
    mask.addEventListener('click', e => {
      const a = e.target.closest('[data-action]');
      if (!a) return;
      if (a.dataset.action === 'cancel-login') mask.remove();
      if (a.dataset.action === 'do-login') {
        const name = document.getElementById('loginName').value.trim();
        if (!name) { toast('请输入昵称'); return; }
        MALL.state.user = { name };
        mask.remove();
        toast('登录成功');
        views.mine();
      }
    });
  }

  window.addEventListener('hashchange', route);
  route();
})();
