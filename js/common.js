/**
 * 公共工具与状态管理（前台、后台共用）
 * 状态持久化在 localStorage，key 前缀 wsmall_
 */
(function () {
  const Store = {
    load(key, fallback) {
      try {
        const raw = localStorage.getItem('wsmall_' + key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    save(key, val) {
      localStorage.setItem('wsmall_' + key, JSON.stringify(val));
    }
  };

  // 运行态数据：购物车、登录用户、后台维护后的商品/分类库
  const state = {
    get cart() { return Store.load('cart', []); },
    set cart(v) { Store.save('cart', v); },
    get user() { return Store.load('user', null); },
    set user(v) { Store.save('user', v); },
    get db() { return Store.load('db', null); },
    set db(v) { Store.save('db', v); }
  };

  // 后台数据库：首次使用时以 data.js 中的演示数据为基线拷贝
  function buildDb() {
    if (state.db) return state.db;
    const db = {
      products: JSON.parse(JSON.stringify(window.MALL_DATA.products)),
      categories: JSON.parse(JSON.stringify(window.MALL_DATA.categories))
    };
    state.db = db;
    return db;
  }

  function catName(id) {
    const c = window.MALL_DATA.categories.find(c => c.id === id);
    return c ? c.name : '未分类';
  }

  window.MALL = {
    Store, state, buildDb, catName,
    fmtPrice(n) { return '¥' + Number(n).toFixed(2); },
    esc(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    },
    toast(msg) {
      let el = document.querySelector('.wsm-toast');
      if (!el) {
        el = document.createElement('div');
        el.className = 'wsm-toast';
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(el._t);
      el._t = setTimeout(() => el.classList.remove('show'), 1800);
    }
  };
})();
