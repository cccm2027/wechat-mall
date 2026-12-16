/**
 * 微商城后台管理 SPA
 * 路由：#/login #/home #/categories #/products #/profile
 */
(function () {
  const { esc, fmtPrice, toast } = MALL;
  const db = MALL.buildDb();
  const saveDb = () => { MALL.state.db = db; };

  const app = document.getElementById('app');
  const adminInfo = MALL_DATA.admin;

  const catName = id => {
    const c = db.categories.find(c => c.id === id);
    return c ? c.name : '未分类';
  };

  /* ---------------- 路由与登录态 ---------------- */
  function isLogin() { return !!MALL.state.user; }

  function route() {
    const h = location.hash.replace(/^#/, '') || '/home';
    const root = h.split('/').filter(Boolean)[0] || 'home';

    if (root !== 'login' && !isLogin()) { location.hash = '#/login'; return; }
    if (root === 'login' && isLogin()) { location.hash = '#/home'; return; }

    if (root === 'login') return renderLogin();
    renderShell(root);
    if (root === 'home') renderHome();
    else if (root === 'categories') renderCategories();
    else if (root === 'products') renderProducts();
    else if (root === 'profile') renderProfile();
  }

  /* ---------------- 登录页 ---------------- */
  function renderLogin() {
    app.innerHTML = `
      <div class="login-page">
        <div class="login-card">
          <h1>微商城后台管理</h1>
          <p>商家登录入口</p>
          <div class="field">
            <label>用户名</label>
            <input id="loginUser" type="text" placeholder="请输入用户名">
          </div>
          <div class="field">
            <label>密码</label>
            <input id="loginPwd" type="password" placeholder="请输入密码">
          </div>
          <div class="actions">
            <button class="btn reset" data-action="reset">重置</button>
            <button class="btn" data-action="login">登录</button>
          </div>
        </div>
      </div>`;

    app.onclick = e => {
      const el = e.target.closest('[data-action]');
      if (!el) return;
      const act = el.dataset.action;
      if (act === 'reset') {
        document.getElementById('loginUser').value = '';
        document.getElementById('loginPwd').value = '';
      }
      if (act === 'login') {
        const u = document.getElementById('loginUser').value.trim();
        const p = document.getElementById('loginPwd').value.trim();
        if (u === adminInfo.username && p === adminInfo.password) {
          MALL.state.user = { username: u, nickname: adminInfo.nickname, avatar: adminInfo.avatar };
          toast('登录成功');
          location.hash = '#/home';
        } else {
          toast('用户名或密码错误（演示账号 admin / 123456）');
        }
      }
    };
  }

  /* ---------------- 后台框架 ---------------- */
  function renderShell(root) {
    const menus = [
      ['home', '🏠', '首页'], ['categories', '🗂️', '分类管理'],
      ['products', '📦', '商品管理'], ['profile', '👤', '个人中心']
    ];
    const user = MALL.state.user;
    app.innerHTML = `
      <div class="admin-layout">
        <aside class="sidebar">
          <div class="brand"><span class="logo">🛍️</span>微商城后台</div>
          <nav class="side-menu">
            ${menus.map(([k, icon, label]) => `
              <div class="item ${root === k ? 'on' : ''}" data-hash="#/${k}">
                <span class="icon">${icon}</span><span>${label}</span>
              </div>`).join('')}
          </nav>
        </aside>
        <div class="main">
          <header class="header">
            <div class="title">${menus.find(m => m[0] === root)?.[2] || ''}</div>
            <div class="user" id="headerUser">
              <span>${esc(user.nickname)}</span>
              <div class="avatar"><img src="${user.avatar}" alt="头像"></div>
              <div class="dropdown" id="drop" style="display:none">
                <div class="d-item" data-hash="#/profile">个人中心</div>
                <div class="d-item" data-action="logout">退出登录</div>
              </div>
            </div>
          </header>
          <main class="content" id="content"></main>
        </div>
      </div>`;

    app.querySelectorAll('[data-hash]').forEach(el => {
      el.addEventListener('click', () => { location.hash = el.dataset.hash; });
    });
    const drop = document.getElementById('drop');
    document.getElementById('headerUser').addEventListener('click', e => {
      if (e.target.closest('[data-hash]')) { drop.style.display = 'none'; return; }
      drop.style.display = drop.style.display === 'none' ? 'block' : 'none';
    });
    app.onclick = e => {
      const out = e.target.closest('#headerUser');
      if (!out) drop.style.display = 'none';
      const el = e.target.closest('[data-action]');
      if (el && el.dataset.action === 'logout') {
        MALL.state.user = null;
        toast('已退出登录');
        location.hash = '#/login';
      }
    };
  }

  /* ---------------- 首页统计 ---------------- */
  function renderHome() {
    const content = document.getElementById('content');
    const totalStock = db.products.reduce((s, p) => s + p.stock, 0);
    const hotCount = db.products.filter(p => p.tag === '热销').length;
    const recent = [...db.products].slice(-5).reverse();
    content.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card"><div class="label">商品总数</div><div class="num">${db.products.length}</div></div>
        <div class="stat-card"><div class="label">分类总数</div><div class="num">${db.categories.length}</div></div>
        <div class="stat-card"><div class="label">库存总量</div><div class="num">${totalStock}</div></div>
        <div class="stat-card"><div class="label">热销商品</div><div class="num">${hotCount}</div></div>
      </div>
      <div class="panel">
        <div class="panel-head"><h2>最近商品</h2></div>
        <table>
          <thead><tr><th>编号</th><th>名称</th><th>分类</th><th>价格</th><th>库存</th></tr></thead>
          <tbody>
            ${recent.map(p => `
              <tr>
                <td>${p.id}</td><td>${esc(p.name)}</td><td>${catName(p.categoryId)}</td>
                <td>${fmtPrice(p.price)}</td><td>${p.stock}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  /* ---------------- 分类管理 ---------------- */
  function renderCategories() {
    const content = document.getElementById('content');
    content.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <h2>分类管理</h2>
          <button class="btn" data-action="add">新增分类</button>
        </div>
        <table>
          <thead><tr><th>分类编号</th><th>分类名称</th><th>分类级别</th><th>分类图片</th><th>操作</th></tr></thead>
          <tbody>
            ${db.categories.map(c => `
              <tr>
                <td>${c.id}</td><td>${esc(c.name)}</td><td>${c.level}</td>
                <td><img class="thumb" src="${c.image}" alt=""></td>
                <td class="op">
                  <button class="btn sm plain" data-action="edit" data-id="${c.id}">编辑</button>
                  <button class="btn sm danger" data-action="del" data-id="${c.id}">删除</button>
                </td>
              </tr>`).join('') || '<tr><td colspan="5" class="table-empty">暂无分类</td></tr>'}
          </tbody>
        </table>
      </div>`;

    content.onclick = e => {
      const el = e.target.closest('[data-action]');
      if (!el) return;
      const act = el.dataset.action;
      if (act === 'add') categoryForm();
      if (act === 'edit') categoryForm(db.categories.find(c => c.id === el.dataset.id));
      if (act === 'del') {
        if (confirm('确认删除该分类？')) {
          db.categories = db.categories.filter(c => c.id !== el.dataset.id);
          saveDb(); renderCategories();
        }
      }
    };
  }

  function categoryForm(cat) {
    const images = [
      'assets/products/cat-phone.svg', 'assets/products/cat-home.svg', 'assets/products/cat-wear.svg',
      'assets/products/cat-beauty.svg', 'assets/products/cat-food.svg', 'assets/products/cat-house.svg'
    ];
    const isEdit = !!cat;
    const data = cat || { id: '', name: '', level: '一级', image: images[0] };
    openModal(`
      <h3>${isEdit ? '编辑分类' : '新增分类'}</h3>
      <div class="form-grid">
        <div class="form-item"><label>分类名称</label><input id="fName" value="${esc(data.name)}"></div>
        <div class="form-item"><label>分类级别</label>
          <select id="fLevel">
            <option ${data.level === '一级' ? 'selected' : ''}>一级</option>
            <option ${data.level === '二级' ? 'selected' : ''}>二级</option>
          </select>
        </div>
        <div class="form-item"><label>分类图片</label>
          <select id="fImage">
            ${images.map(i => `<option value="${i}" ${data.image === i ? 'selected' : ''}>${i.split('/').pop()}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn plain" data-action="cancel">取消</button>
        <button class="btn" data-action="save">保存</button>
      </div>`, () => {
      const name = document.getElementById('fName').value.trim();
      if (!name) { toast('请输入分类名称'); return false; }
      const level = document.getElementById('fLevel').value;
      const image = document.getElementById('fImage').value;
      if (isEdit) {
        Object.assign(cat, { name, level, image });
      } else {
        const maxNo = db.categories.reduce((m, c) => Math.max(m, Number(c.id.slice(1)) || 0), 0);
        db.categories.push({ id: 'C' + String(maxNo + 1).padStart(3, '0'), name, level, image });
      }
      saveDb(); renderCategories();
      return true;
    });
  }

  /* ---------------- 商品管理 ---------------- */
  function renderProducts() {
    const content = document.getElementById('content');
    content.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <h2>商品管理</h2>
          <button class="btn" data-action="add">新增商品</button>
        </div>
        <table>
          <thead><tr><th>编号</th><th>名称</th><th>价格</th><th>分类</th><th>库存</th><th>简介</th><th>图片</th><th>操作</th></tr></thead>
          <tbody>
            ${db.products.map(p => `
              <tr>
                <td>${p.id}</td>
                <td>${esc(p.name)}</td>
                <td>${fmtPrice(p.price)}</td>
                <td>${catName(p.categoryId)}</td>
                <td>${p.stock}</td>
                <td style="max-width:220px">${esc(p.intro)}</td>
                <td><img class="thumb" src="${p.images[0]}" alt=""></td>
                <td class="op">
                  <button class="btn sm plain" data-action="edit" data-id="${p.id}">编辑</button>
                  <button class="btn sm danger" data-action="del" data-id="${p.id}">删除</button>
                </td>
              </tr>`).join('') || '<tr><td colspan="8" class="table-empty">暂无商品</td></tr>'}
          </tbody>
        </table>
      </div>`;

    content.onclick = e => {
      const el = e.target.closest('[data-action]');
      if (!el) return;
      const act = el.dataset.action;
      if (act === 'add') productForm();
      if (act === 'edit') productForm(db.products.find(p => p.id === el.dataset.id));
      if (act === 'del') {
        if (confirm('确认删除该商品？')) {
          db.products = db.products.filter(p => p.id !== el.dataset.id);
          saveDb(); renderProducts();
        }
      }
    };
  }

  function productForm(p) {
    const images = db.products.map(x => x.images[0]);
    const cats = db.categories;
    const isEdit = !!p;
    const data = p || {
      name: '', categoryId: cats[0].id, price: '', stock: '', spec: '',
      intro: '', images: [images[0] || ''], tag: '上新', emoji: '📦', sales: 0, freight: 0, rating: 4.8
    };
    openModal(`
      <h3>${isEdit ? '编辑商品' : '新增商品'}</h3>
      <div class="form-grid">
        <div class="form-item"><label>商品名称</label><input id="fName" value="${esc(data.name)}"></div>
        <div class="form-item"><label>所属分类</label>
          <select id="fCat">
            ${cats.map(c => `<option value="${c.id}" ${data.categoryId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-item"><label>商品价格（元）</label><input id="fPrice" type="number" value="${data.price}"></div>
        <div class="form-item"><label>商品库存</label><input id="fStock" type="number" value="${data.stock}"></div>
        <div class="form-item"><label>商品图片</label>
          <select id="fImage">
            ${images.map(i => `<option value="${i}" ${data.images[0] === i ? 'selected' : ''}>${i.split('/').pop()}</option>`).join('')}
          </select>
        </div>
        <div class="form-item"><label>商品规格</label><input id="fSpec" value="${esc(data.spec)}"></div>
        <div class="form-item"><label>商品相册（图片，可选）</label><input id="fGallery" value="${(data.images || []).slice(1).join(',')}"></div>
        <div class="form-item"><label>商品标签</label>
          <select id="fTag">
            <option ${data.tag === '上新' ? 'selected' : ''}>上新</option>
            <option ${data.tag === '热销' ? 'selected' : ''}>热销</option>
          </select>
        </div>
        <div class="form-item" style="grid-column:span 2"><label>商品简介</label><textarea id="fIntro">${esc(data.intro)}</textarea></div>
      </div>
      <div class="form-actions">
        <button class="btn plain" data-action="cancel">取消</button>
        <button class="btn" data-action="save">保存</button>
      </div>`, () => {
      const name = document.getElementById('fName').value.trim();
      const price = Number(document.getElementById('fPrice').value);
      const stock = Number(document.getElementById('fStock').value);
      if (!name) { toast('请输入商品名称'); return false; }
      if (!(price > 0)) { toast('请输入正确的价格'); return false; }
      if (!(stock >= 0)) { toast('请输入正确的库存'); return false; }
      const payload = {
        name, categoryId: document.getElementById('fCat').value, price, stock,
        spec: document.getElementById('fSpec').value.trim(),
        intro: document.getElementById('fIntro').value.trim(),
        images: [document.getElementById('fImage').value].concat(
          document.getElementById('fGallery').value.split(',').map(s => s.trim()).filter(Boolean)
        ),
        tag: document.getElementById('fTag').value
      };
      if (isEdit) Object.assign(p, payload);
      else {
        const maxNo = db.products.reduce((m, x) => Math.max(m, Number(x.id.slice(1)) || 0), 0);
        db.products.push(Object.assign({
          id: 'P' + String(maxNo + 1).padStart(4, '0'), sales: 0, freight: 0, rating: 4.8, emoji: '📦'
        }, payload));
      }
      saveDb(); renderProducts();
      return true;
    });
  }

  /* ---------------- 个人中心 ---------------- */
  function renderProfile() {
    const content = document.getElementById('content');
    const user = MALL.state.user;
    content.innerHTML = `
      <div class="profile-grid">
        <div class="panel avatar-card">
          <div class="preview"><img id="avatarPreview" src="${user.avatar}" alt="头像"></div>
          <input type="file" id="avatarFile" accept="image/*" style="display:none">
          <button class="btn plain" id="chooseAvatar">选择头像</button>
          <button class="btn" id="uploadAvatar" style="margin-left:8px">上传头像</button>
          <p class="tip">左侧修改头像，右侧修改账户信息</p>
        </div>
        <div class="panel">
          <h2 style="margin-bottom:18px">账户信息</h2>
          <div class="form-grid">
            <div class="form-item"><label>用户名</label><input id="pName" value="${esc(user.username)}"></div>
            <div class="form-item"><label>旧密码</label><input id="pOld" type="password" placeholder="请输入旧密码"></div>
            <div class="form-item"><label>新密码</label><input id="pNew" type="password" placeholder="请输入新密码"></div>
            <div class="form-item"><label>确认新密码</label><input id="pNew2" type="password" placeholder="再次输入新密码"></div>
          </div>
          <div class="form-actions">
            <button class="btn plain" id="profileReset">重置</button>
            <button class="btn" id="profileSave">提交</button>
          </div>
        </div>
      </div>`;

    let chosenAvatar = null;
    document.getElementById('chooseAvatar').onclick = () => document.getElementById('avatarFile').click();
    document.getElementById('avatarFile').onchange = e => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = ev => {
        chosenAvatar = ev.target.result;
        document.getElementById('avatarPreview').src = chosenAvatar;
      };
      reader.readAsDataURL(f);
    };
    document.getElementById('uploadAvatar').onclick = () => {
      if (chosenAvatar) {
        user.avatar = chosenAvatar;
        MALL.state.user = user;
        toast('头像已上传');
      } else {
        toast('请先选择头像图片');
      }
    };
    document.getElementById('profileReset').onclick = () => {
      document.getElementById('pName').value = user.username;
      document.getElementById('pOld').value = '';
      document.getElementById('pNew').value = '';
      document.getElementById('pNew2').value = '';
    };
    document.getElementById('profileSave').onclick = () => {
      const name = document.getElementById('pName').value.trim();
      const old = document.getElementById('pOld').value;
      const pwd = document.getElementById('pNew').value;
      const pwd2 = document.getElementById('pNew2').value;
      if (!name) { toast('用户名不能为空'); return; }
      if (pwd || pwd2) {
        if (old !== adminInfo.password) { toast('旧密码不正确'); return; }
        if (pwd !== pwd2) { toast('两次输入的新密码不一致'); return; }
        adminInfo.password = pwd;
      }
      user.username = name;
      MALL.state.user = user;
      toast('信息已保存');
    };
  }

  /* ---------------- 弹窗工具 ---------------- */
  function openModal(html, onSave) {
    const mask = document.createElement('div');
    mask.className = 'mask';
    mask.innerHTML = `<div class="modal">${html}</div>`;
    document.body.appendChild(mask);
    mask.onclick = e => {
      const el = e.target.closest('[data-action]');
      if (!el) return;
      if (el.dataset.action === 'cancel') { mask.remove(); return; }
      if (el.dataset.action === 'save') { if (onSave()) mask.remove(); }
    };
  }

  window.addEventListener('hashchange', route);
  route();
})();
