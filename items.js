// セーブデータ用の共通キー
const STORAGE_KEY = 'mirai_yumemaker_save_v1';
const MAX_LEVEL = 3;

// 全アイテム設定（singleLv3: true のアイテムはLv.3の状態だけが存在します）
const ITEM_TYPES = [
  { name: '種類1',  rarity: '★★★ 超激レア', images: ['', 'images/item0_lv1.png', 'images/item0_lv2.png', 'images/item0_lv3.png'], reward: 300,  weight: 2 },
  { name: '種類2',  rarity: '★★☆ レア',     images: ['', 'images/item1_lv1.png', 'images/item1_lv2.png', 'images/item1_lv3.png'], reward: 190,  weight: 7 },
  { name: '種類3',  rarity: '★★☆ レア',     images: ['', 'images/item2_lv1.png', 'images/item2_lv2.png', 'images/item2_lv3.png'], reward: 180,  weight: 9 },
  { name: '種類4',  rarity: '★☆☆ ノーマル', images: ['', 'images/item3_lv1.png', 'images/item3_lv2.png', 'images/item3_lv3.png'], reward: 160,  weight: 12 },
  { name: '種類5',  rarity: '★☆☆ ノーマル', images: ['', 'images/item4_lv1.png', 'images/item4_lv2.png', 'images/item4_lv3.png'], reward: 150,  weight: 13 },
  { name: '種類6',  rarity: '★☆☆ ノーマル', images: ['', 'images/item5_lv1.png', 'images/item5_lv2.png', 'images/item5_lv3.png'], reward: 140,  weight: 14 },
  { name: '種類7',  rarity: '★☆☆ ノーマル', images: ['', 'images/item6_lv1.png', 'images/item6_lv2.png', 'images/item6_lv3.png'], reward: 130,  weight: 15 },
  { name: '種類8',  rarity: '★★☆ レア',     images: ['', 'images/item7_lv1.png', 'images/item7_lv2.png', 'images/item7_lv3.png'], reward: 170,  weight: 10 },
  { name: '種類9',  rarity: '★★★ 激レア',   images: ['', 'images/item8_lv1.png', 'images/item8_lv2.png', 'images/item8_lv3.png'], reward: 200,  weight: 5 },
  { name: '種類10', rarity: '★☆☆ ノーマル', images: ['', 'images/item9_lv1.png', 'images/item9_lv2.png', 'images/item9_lv3.png'], reward: 110,  weight: 13 },
  { name: '種類11', rarity: '👑 伝説レア',   images: ['', '', '', 'images/item10_lv3.png'],                                        reward: 1000, weight: 0.5, singleLv3: true }
];

// 図鑑の総数を自動計算（通常10種×3段階 + singleLv3の1種 = 31）
const TOTAL_DEX_COUNT = ITEM_TYPES.reduce((sum, item) => sum + (item.singleLv3 ? 1 : MAX_LEVEL), 0);

// ショップ限定の特別アイテム3種（各 100,000 MP）
const SPECIAL_ITEMS = [
  { id: 'sp_0', name: '特別アイテム1', img: 'images/special0.png', price: 100000 },
  { id: 'sp_1', name: '特別アイテム2', img: 'images/special1.png', price: 100000 },
  { id: 'sp_2', name: '特別アイテム3', img: 'images/special2.png', price: 100000 }
];

// ショップ用のLv.3商品リストを自動生成（獲得MPの100倍）
const NORMAL_SHOP_ITEMS = ITEM_TYPES.map((item, idx) => ({
  id: `lv3_${idx}`,
  name: `${item.name} (Lv.3)`,
  img: item.images[MAX_LEVEL],
  price: item.reward * 100
}));

// 共通セーブデータの読み込み（種類が増えた場合も既存データを引き継いで拡張）
function getFullSaveData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  let data = {};
  if (raw) {
    try { data = JSON.parse(raw); } catch (e) {}
  }
  if (typeof data.mp !== 'number') data.mp = 0;

  const savedDiscovered = Array.isArray(data.discovered) ? data.discovered : [];
  data.discovered = Array.from({ length: ITEM_TYPES.length }, (_, idx) => {
    return Array.isArray(savedDiscovered[idx]) ? savedDiscovered[idx] : [false, false, false, false];
  });

  if (!Array.isArray(data.inventory)) data.inventory = [];
  if (!Array.isArray(data.placedItems)) data.placedItems = [];
  return data;
}

// 共通セーブデータの書き込み
function saveFullData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
