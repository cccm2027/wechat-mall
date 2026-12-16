/**
 * 微商城项目 —— 全部模拟数据
 * 说明：本文件集中存放前台、后台使用的演示数据，页面渲染时从 window.MALL_DATA 读取。
 * 数据结构：
 *  banners      首页轮播图
 *  categories   商品分类（前台分类菜单 / 后台分类管理共用）
 *  products     商品列表（首页商品流 / 分类列表 / 详情页 / 后台商品管理共用）
 *  messages     前台消息页数据
 *  orders       我的-订单数据
 *  coupons      我的-优惠券
 *  points       我的-积分明细
 *  redPackets   我的-红包明细
 *  admin        后台管理员账号信息（演示账号）
 */
window.MALL_DATA = {
  banners: [
    {
      id: 'b1',
      title: '夏季焕新季',
      subtitle: '全场满 300 减 50',
      theme: '#ff6a3d',
      link: '#/home'
    },
    {
      id: 'b2',
      title: '数码新品首发',
      subtitle: '至高直降 500 元',
      theme: '#2f7cf6',
      link: '#/category'
    },
    {
      id: 'b3',
      title: '生鲜产地直邮',
      subtitle: '坏果包赔 新鲜到家',
      theme: '#22b573',
      link: '#/category'
    },
    {
      id: 'b4',
      title: '家居家纺特惠',
      subtitle: '第二件八折',
      theme: '#8b5cf6',
      link: '#/category'
    }
  ],

  categories: [
    { id: 'C001', name: '手机数码', level: '一级', image: 'assets/products/cat-phone.svg' },
    { id: 'C002', name: '家用电器', level: '一级', image: 'assets/products/cat-home.svg' },
    { id: 'C003', name: '服饰鞋包', level: '一级', image: 'assets/products/cat-wear.svg' },
    { id: 'C004', name: '美妆护肤', level: '一级', image: 'assets/products/cat-beauty.svg' },
    { id: 'C005', name: '食品生鲜', level: '一级', image: 'assets/products/cat-food.svg' },
    { id: 'C006', name: '家居家纺', level: '一级', image: 'assets/products/cat-house.svg' }
  ],

  products: [
    {
      id: 'P1001', name: '智能手机 X12 5G 8+256G 曜石黑', categoryId: 'C001',
      price: 2999, originalPrice: 3299, stock: 50, sales: 1200, freight: 0,
      intro: '6.5 英寸 OLED 屏，5000mAh 大电池，6400 万超清主摄，双卡双待全网通。',
      spec: '8+256GB / 曜石黑', emoji: '📱', tag: '热销', rating: 4.9,
      images: ['assets/products/p1001.svg']
    },
    {
      id: 'P1002', name: '无线蓝牙耳机 Pro 主动降噪', categoryId: 'C001',
      price: 399, originalPrice: 499, stock: 200, sales: 860, freight: 8,
      intro: '蓝牙 5.3 稳定连接，续航 30 小时，支持通透模式与双设备连接。',
      spec: '入耳式 / 白色', emoji: '🎧', tag: '上新', rating: 4.8,
      images: ['assets/products/p1002.svg']
    },
    {
      id: 'P1003', name: '智能手表 S2 心率血氧监测', categoryId: 'C001',
      price: 899, originalPrice: 999, stock: 120, sales: 540, freight: 10,
      intro: '1.8 英寸大屏，14 天续航，50 米防水，支持心率、血氧、睡眠监测。',
      spec: '46mm / 黑色表带', emoji: '⌚', tag: '热销', rating: 4.7,
      images: ['assets/products/p1003.svg']
    },
    {
      id: 'P1004', name: '快充移动电源 20000mAh 22.5W', categoryId: 'C001',
      price: 159, originalPrice: 199, stock: 300, sales: 980, freight: 6,
      intro: '双口输出，可上飞机，数字电量显示，兼容手机、平板等多设备。',
      spec: '20000mAh / 22.5W', emoji: '🔋', tag: '上新', rating: 4.8,
      images: ['assets/products/p1004.svg']
    },
    {
      id: 'P1005', name: '变频冷暖空调 1.5 匹 一级能效', categoryId: 'C002',
      price: 2699, originalPrice: 2999, stock: 30, sales: 320, freight: 0,
      intro: '壁挂式挂机，自清洁，静音节能，支持手机远程操控。',
      spec: '1.5 匹 / 冷暖变频', emoji: '❄️', tag: '热销', rating: 4.6,
      images: ['assets/products/p1005.svg']
    },
    {
      id: 'P1006', name: '破壁料理机 低音加热预约', categoryId: 'C002',
      price: 459, originalPrice: 529, stock: 80, sales: 410, freight: 15,
      intro: '8 叶精钢刀片，12 小时预约，豆浆辅食一键完成，支持自动清洗。',
      spec: '1.75L / 米白色', emoji: '🍵', tag: '上新', rating: 4.7,
      images: ['assets/products/p1006.svg']
    },
    {
      id: 'P1007', name: '扫地机器人 扫拖一体 自动集尘', categoryId: 'C002',
      price: 1899, originalPrice: 2199, stock: 60, sales: 260, freight: 0,
      intro: '激光导航建图，5000Pa 大吸力，自动集尘座，解放双手。',
      spec: '顶配版 / 黑色', emoji: '🤖', tag: '热销', rating: 4.8,
      images: ['assets/products/p1007.svg']
    },
    {
      id: 'P1008', name: '男士休闲连帽卫衣 加绒', categoryId: 'C003',
      price: 129, originalPrice: 169, stock: 150, sales: 720, freight: 6,
      intro: '纯棉面料，宽松落肩版型，加绒保暖，黑、灰、藏青多色可选。',
      spec: 'L / XL / XXL', emoji: '👕', tag: '上新', rating: 4.6,
      images: ['assets/products/p1008.svg']
    },
    {
      id: 'P1009', name: '女子轻便跑步鞋 网面透气', categoryId: 'C003',
      price: 239, originalPrice: 299, stock: 180, sales: 650, freight: 8,
      intro: '飞织网面，软弹中底，防滑耐磨，日常慢跑与通勤两用。',
      spec: '35-40 码 / 白粉', emoji: '👟', tag: '热销', rating: 4.7,
      images: ['assets/products/p1009.svg']
    },
    {
      id: 'P1010', name: '通勤单肩托特包 大容量', categoryId: 'C003',
      price: 189, originalPrice: 239, stock: 90, sales: 380, freight: 8,
      intro: '帆布拼皮材质，内袋分区收纳，可容纳 14 寸电脑，通勤首选。',
      spec: '卡其 / 黑色', emoji: '👜', tag: '上新', rating: 4.6,
      images: ['assets/products/p1010.svg']
    },
    {
      id: 'P1011', name: '玻尿酸保湿精华液 30ml', categoryId: 'C004',
      price: 168, originalPrice: 198, stock: 220, sales: 930, freight: 5,
      intro: '补水锁水，温和不刺激，敏感肌、干皮均可使用，妆前打底不卡粉。',
      spec: '30ml / 透明瓶', emoji: '✨', tag: '热销', rating: 4.8,
      images: ['assets/products/p1011.svg']
    },
    {
      id: 'P1012', name: '氨基酸温和洁面乳 120g', categoryId: 'C004',
      price: 69, originalPrice: 89, stock: 260, sales: 1100, freight: 5,
      intro: '深层清洁，泡沫细腻，洗后不紧绷，适合日常早晚洁面。',
      spec: '120g / 白色', emoji: '🧴', tag: '上新', rating: 4.7,
      images: ['assets/products/p1012.svg']
    },
    {
      id: 'P1013', name: '云南高山咖啡豆 中度烘焙 500g', categoryId: 'C005',
      price: 79, originalPrice: 99, stock: 160, sales: 880, freight: 6,
      intro: '坚果焦糖风味，新鲜烘焙，可代磨咖啡粉，中度烘焙回甘明显。',
      spec: '500g / 中度烘焙', emoji: '☕', tag: '热销', rating: 4.8,
      images: ['assets/products/p1013.svg']
    },
    {
      id: 'P1014', name: '每日坚果混合装 30 包 750g', categoryId: 'C005',
      price: 99, originalPrice: 129, stock: 140, sales: 760, freight: 6,
      intro: '7 种坚果果干科学配比，独立小包，早餐、下午茶、零食都合适。',
      spec: '30 包 / 750g', emoji: '🥜', tag: '上新', rating: 4.7,
      images: ['assets/products/p1014.svg']
    },
    {
      id: 'P1015', name: '全棉四件套 1.8m 床单款', categoryId: 'C006',
      price: 259, originalPrice: 319, stock: 100, sales: 430, freight: 10,
      intro: '100% 纯棉面料，活性印染不易褪色，双人被套，四季适用。',
      spec: '1.8m 床 / 被套 200×230', emoji: '🛏️', tag: '热销', rating: 4.6,
      images: ['assets/products/p1015.svg']
    },
    {
      id: 'P1016', name: '香薰蜡烛 大豆蜡 无烟 200g', categoryId: 'C006',
      price: 59, originalPrice: 79, stock: 130, sales: 510, freight: 5,
      intro: '雪松白茶香调，无烟大豆蜡，燃烧约 40 小时，营造居家氛围。',
      spec: '200g / 雪松白茶', emoji: '🕯️', tag: '上新', rating: 4.7,
      images: ['assets/products/p1016.svg']
    }
  ],

  messages: [
    { id: 'm1', type: '店铺消息', name: '商城官方客服', avatar: '💬', time: '10:24', content: '您好，欢迎光临微商城，订单物流、售后问题可随时咨询在线客服。' },
    { id: 'm2', type: '店铺消息', name: '优选生活馆', avatar: '🏪', time: '09:12', content: '您关注的商品正在限时秒杀，库存有限，快来看看吧！' },
    { id: 'm3', type: '消息号', name: '好物推荐', avatar: '📢', time: '昨天 18:30', content: '每日推荐：今日上新 8 款好物，覆盖数码、家居与零食专区。' },
    { id: 'm4', type: '订阅号', name: '微商城精选', avatar: '📰', time: '周一', content: '本周热销榜出炉，榜单 TOP10 已更新，看看大家都在买什么。' }
  ],

  orders: [
    { id: 'DD20261210001', productName: '智能手机 X12 5G 8+256G 曜石黑', cover: 'assets/products/p1001.svg', count: 1, amount: 2999, status: '待付款' },
    { id: 'DD20261208002', productName: '无线蓝牙耳机 Pro 主动降噪', cover: 'assets/products/p1002.svg', count: 1, amount: 399, status: '待收货' },
    { id: 'DD20261202003', productName: '玻尿酸保湿精华液 30ml', cover: 'assets/products/p1011.svg', count: 1, amount: 168, status: '待评价' },
    { id: 'DD20261120004', productName: '每日坚果混合装 30 包 750g', cover: 'assets/products/p1014.svg', count: 2, amount: 198, status: '退货/售后' }
  ],

  coupons: [
    { id: 'cp1', title: '满 200 减 20', condition: '满 200 元可用', expire: '2026-12-31', status: '可用' },
    { id: 'cp2', title: '满 500 减 60', condition: '满 500 元可用', expire: '2026-12-25', status: '可用' },
    { id: 'cp3', title: '无门槛 10 元券', condition: '无使用门槛', expire: '2026-12-20', status: '已使用' }
  ],

  points: [
    { id: 'pt1', date: '2026-12-10', change: 299, remark: '下单返积分' },
    { id: 'pt2', date: '2026-12-08', change: 39, remark: '下单返积分' },
    { id: 'pt3', date: '2026-12-02', change: 16, remark: '签到奖励' },
    { id: 'pt4', date: '2026-11-28', change: 50, remark: '评价奖励' }
  ],

  redPackets: [
    { id: 'rp1', title: '商城红包', amount: 20, expire: '2026-12-31', status: '待使用' },
    { id: 'rp2', title: '会员红包', amount: 10, expire: '2026-12-22', status: '待使用' },
    { id: 'rp3', title: '双十二红包', amount: 15, expire: '2026-12-12', status: '已过期' }
  ],

  admin: {
    username: 'admin',
    password: '123456',
    nickname: '商城管理员',
    phone: '138****8888',
    avatar: 'assets/admin-avatar.svg'
  }
};
