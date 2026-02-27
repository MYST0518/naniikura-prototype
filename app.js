// =====================================================
// なにいくら？プロトタイプ - アプリケーションロジック
// =====================================================

// =====================================================
// カテゴリデータ
// =====================================================
const categories = [
  { icon: '📺', name: '家電・AV・カメラ', subs: ['家電', 'AV機器', 'カメラ'] },
  { icon: '🛋️', name: '家具', subs: ['高級ブランド家具', 'その他家具'] },
  { icon: '💻', name: 'PC・周辺機器', subs: ['パソコン', 'パーツ'] },
  { icon: '👜', name: 'ブランド品・時計', subs: ['ブランドバッグ', '時計', '財布'] },
  { icon: '📦', name: 'まとめて不用品', subs: ['まとめて片付け'] },
  { icon: '🖨️', name: '事務・店舗用品', subs: ['オフィス家具', '厨房機器', '事務機器'] },
  { icon: '🎮', name: '本・ゲーム・メディア', subs: ['ゲーム', '本・書籍', 'CD・DVD'] },
  { icon: '🎸', name: '楽器・機材', subs: ['楽器', '音響機材'] },
  { icon: '👗', name: 'ファッション・生活用品', subs: ['レディース', 'メンズ', 'キッズ', '着物'] },
  { icon: '⛳', name: 'スポーツ・レジャー', subs: ['ゴルフ', '釣り', '自転車', 'スキー'] },
  { icon: '📱', name: '携帯・スマホ', subs: ['スマートフォン', '携帯電話'] },
  { icon: '🎟️', name: 'チケット・金券', subs: ['チケット', '商品券', 'ギフト券'] },
  { icon: '🚗', name: '車・バイク', subs: ['カー用品', 'バイク'] },
  { icon: '💎', name: '金・ジュエリー', subs: ['ジュエリー', '金・プラチナ', 'ダイヤモンド'] },
  { icon: '🏺', name: '骨董・美術品', subs: ['アンティーク', '絵画', '陶磁器'] },
  { icon: '🏠', name: '不動産情報', subs: ['不動産買取'] },
];

// =====================================================
// 強化買取データ
// =====================================================
const kyokaItems = [
  { icon: '📱', name: 'iPhone 16 Pro', category: 'スマホ', trend: '🔥 高騰中' },
  { icon: '👜', name: 'ルイ・ヴィトン', category: 'ブランドバッグ', trend: '💹 需要UP' },
  { icon: '⌚', name: 'ロレックス', category: '高級時計', trend: '🔥 高騰中' },
  { icon: '🎮', name: 'PS5・Switch', category: 'ゲーム機', trend: '📈 人気' },
  { icon: '💎', name: 'ダイヤモンド', category: '貴金属', trend: '🔥 高騰中' },
  { icon: '📷', name: 'ミラーレスカメラ', category: 'カメラ', trend: '💹 需要UP' },
  { icon: '💻', name: 'MacBook Pro', category: 'パソコン', trend: '📈 人気' },
  { icon: '👟', name: 'Nike/Adidas', category: 'スニーカー', trend: '🔥 高騰中' },
];

// =====================================================
// 買取実績データ
// =====================================================
const jissekiItems = [
  { icon: '👜', name: 'ルイ・ヴィトン モノグラムバッグ 買取 ブランド専門店', price: 60000, shop: 'おたからや 大阪梅田店' },
  { icon: '⌚', name: 'ロレックス デイトジャスト ブラックダイアル', price: 700000, shop: 'タイムバリュー 新宿店' },
  { icon: '📱', name: 'iPhone 15 Pro Max 256GB 良品', price: 85000, shop: 'リサイクルマート 名古屋店' },
  { icon: '💻', name: 'MacBook Pro M3 14インチ 2023年製', price: 130000, shop: 'ソフマップ 秋葉原店' },
  { icon: '🎮', name: 'PlayStation 5 ディスクエディション', price: 28000, shop: 'ゲームシティ 横浜店' },
  { icon: '📺', name: 'ソニー 55インチ4K液晶テレビ 2022年製', price: 22000, shop: 'ハードオフ 川口店' },
  { icon: '🎸', name: 'Gibson Les Paul Standard 2020', price: 180000, shop: '楽器の森 渋谷店' },
  { icon: '📷', name: 'Canon EOS R5 ボディ', price: 250000, shop: 'カメラのキタムラ 新宿店' },
  { icon: '👗', name: 'シャネル ツイードジャケット スーツ', price: 95000, shop: 'ブランドオフ 銀座店' },
  { icon: '🛋️', name: 'カリモク60 ソファ Kチェア 2018年', price: 28000, shop: 'ファッションゆうき 名古屋店' },
  { icon: '🏋️', name: 'エアロバイク フィットネスバイク 良品', price: 12000, shop: 'リサイクルショップ 越谷店' },
  { icon: '💎', name: 'ティファニー ダイヤ 0.5ct ネックレス', price: 45000, shop: 'なんぼや 渋谷店' },
];

// =====================================================
// 口コミデータ
// =====================================================
const kuchikomis = [
  { user: 'なべさん', shop: 'リサイクルマート 愛知小牧店', stars: 5, text: '大変紳士的で丁寧なご対応で本当に助かりました！解体に伴う大きな荷物でしたが、適正な料金と説明で対応していただきました。' },
  { user: 'みゆうさん', shop: 'ソクガイ 東京中野本店', stars: 5, text: '大変丁寧なご対応ありがとうございました。想定より高い査定額で満足しています。梱包材の準備も不要でとても楽でした。' },
  { user: 'Lさん', shop: 'ソクガイ 東京中野本店', stars: 4, text: '来訪時間に2時間の幅がありますが、査定額や丁寧さはおおむね満足しました。また機会があればよろしくお願いいたします。' },
  { user: 'カタヤナギさん', shop: 'マクサス 新潟中央店', stars: 4, text: '複数の家電をまとめて査定してもらいました。対応が早く、説明も明瞭でした。次回もここに頼みたいと思います。' },
  { user: 'イナバさん', shop: '買取マクサス 横須賀店', stars: 4, text: '7〜8年前の年式の家具家電を有料買取いただきました。電子契約やLINEやり取りにも対応しており安心感がありました。' },
  { user: 'タナカさん', shop: 'おたからや 箕面店', stars: 5, text: 'ブランドバッグを査定してもらいました。他店より高い金額で即日対応。丁寧な接客で大満足！また来ます。' },
];

// =====================================================
// 都道府県データ
// =====================================================
const prefData = [
  { region: '北海道', prefs: ['北海道'] },
  { region: '東北', prefs: ['青森', '岩手', '宮城', '秋田', '山形', '福島'] },
  { region: '北関東', prefs: ['茨城', '栃木', '群馬'] },
  { region: '首都圏', prefs: ['東京', '神奈川', '埼玉', '千葉'] },
  { region: '甲信越', prefs: ['山梨', '長野', '新潟'] },
  { region: '北陸', prefs: ['富山', '石川', '福井'] },
  { region: '東海', prefs: ['静岡', '岐阜', '愛知', '三重'] },
  { region: '関西', prefs: ['滋賀', '京都', '大阪', '兵庫', '奈良', '和歌山'] },
  { region: '中国', prefs: ['広島', '岡山', '山口', '鳥取', '島根'] },
  { region: '四国', prefs: ['香川', '愛媛', '徳島', '高知'] },
  { region: '九州', prefs: ['福岡', '佐賀', '長崎', '大分', '熊本', '宮崎', '鹿児島', '沖縄'] },
];

// =====================================================
// FAQデータ
// =====================================================
const faqs = [
  { q: '「なにいくら？」の一括査定とは何ですか？', a: 'オンラインで不要品を登録し、全国のリサイクルショップから買取価格を一括で見積もって比較できる無料サービスです。手数料は一切かかりません。' },
  { q: '古い・故障した電化製品でも査定できますか？', a: '状態によっては査定がつかない場合もあります。まずはご依頼ください。査定が難しい場合は、自治体の収集機関への相談や専門業者への問い合わせもお勧めします。' },
  { q: 'どんな商品でも査定依頼できますか？', a: '掲載カテゴリに該当する商品が対象です。カテゴリに該当しない商品や利用規約に反する商品は依頼できません。' },
  { q: '買取依頼はどのように出しますか？', a: '画面上のガイドに従って操作するだけで簡単に依頼できます。カテゴリを選択 → 商品情報を入力 → 送信するだけです。' },
  { q: '査定結果はいつ届きますか？', a: '依頼後、加盟店から回答が届きます。通常は数時間〜数日以内に結果がメールで届きます。回答があったら気に入ったショップと取引を進めてください。' },
  { q: '出張買取を依頼する際に必要なものは？', a: '本人確認書類（運転免許証・健康保険証・パスポートなど）が必要です。事前にご準備ください。' },
];

// =====================================================
// マガジン記事データ
// =====================================================
const articles = [
  { icon: '👟', title: 'ナイキ・スニーカーをできるだけ高く売る方法【2026年最新版】', cat: 'ファッション' },
  { icon: '📱', title: 'iPhone 16シリーズの買取相場は？高く売るコツも解説', cat: 'スマホ' },
  { icon: '⌚', title: 'グランドセイコー買取のおすすめ業者7選！相場・高く売るコツ', cat: '時計' },
  { icon: '👜', title: 'エルメス買取おすすめ専門店15選！バッグ・財布を高く売るには', cat: 'ブランド' },
];

// =====================================================
// カテゴリグリッドを生成
// =====================================================
function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;
  grid.innerHTML = categories.map(c => `
    <div class="category-card" onclick="openModal()">
      <div class="category-icon">${c.icon}</div>
      <div class="category-name">${c.name}</div>
      <div class="category-subs">
        ${c.subs.map(s => `<span class="category-sub">${s}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

// =====================================================
// 強化買取を生成
// =====================================================
function renderKyoka() {
  const grid = document.getElementById('kyokaGrid');
  if (!grid) return;
  grid.innerHTML = kyokaItems.map(item => `
    <div class="kyoka-card" onclick="openModal()">
      <div class="kyoka-img">${item.icon}</div>
      <div class="kyoka-info">
        <div class="kyoka-name">${item.name}</div>
        <div class="kyoka-price">${item.category} | ${item.trend}</div>
      </div>
    </div>
  `).join('');
}

// =====================================================
// 買取実績を生成
// =====================================================
function renderJisseki() {
  const grid = document.getElementById('jissekiGrid');
  if (!grid) return;
  grid.innerHTML = jissekiItems.map(item => `
    <div class="jisseki-card">
      <div class="jisseki-img">${item.icon}</div>
      <div class="jisseki-info">
        <div class="jisseki-name">${item.name}</div>
        <div class="jisseki-price">${item.price.toLocaleString()}<span>円で買取</span></div>
        <div class="jisseki-shop">🏪 ${item.shop}</div>
      </div>
    </div>
  `).join('');
}

// =====================================================
// 口コミを生成
// =====================================================
function renderKuchikomi() {
  const grid = document.getElementById('kuchikomGrid');
  if (!grid) return;
  grid.innerHTML = kuchikomis.map(k => `
    <div class="kuchikomi-card">
      <div class="kuchikomi-header">
        <div class="kuchikomi-user">👤 ${k.user}</div>
        <div class="kuchikomi-stars">${'★'.repeat(k.stars)}${'☆'.repeat(5 - k.stars)}</div>
      </div>
      <div class="kuchikomi-shop">📍 ${k.shop}</div>
      <div class="kuchikomi-text">${k.text}</div>
    </div>
  `).join('');
}

// =====================================================
// 都道府県リストを生成
// =====================================================
function renderPrefs() {
  const container = document.getElementById('prefRegions');
  if (!container) return;
  container.innerHTML = prefData.map(r => `
    <div class="pref-region">
      <div class="pref-region-name">${r.region}</div>
      <div class="pref-list">
        ${r.prefs.map(p => `<a href="#" onclick="event.preventDefault()">${p}</a>`).join('')}
      </div>
    </div>
  `).join('');
}

// =====================================================
// FAQを生成
// =====================================================
function renderFaq() {
  const list = document.getElementById('faqList');
  if (!list) return;
  list.innerHTML = faqs.map((f, i) => `
    <div class="faq-item">
      <div class="faq-q" onclick="toggleFaq(this)" id="faq-q-${i}">
        <span><span class="q-mark">Q</span>${f.q}</span>
        <span class="chevron">▼</span>
      </div>
      <div class="faq-a" id="faq-a-${i}">A. ${f.a}</div>
    </div>
  `).join('');
}

// =====================================================
// マガジンを生成
// =====================================================
function renderMagazine() {
  const grid = document.getElementById('magazineGrid');
  if (!grid) return;
  grid.innerHTML = articles.map(a => `
    <div style="background:#fff; border:1px solid var(--border); border-radius:var(--radius-lg); overflow:hidden; cursor:pointer; transition:var(--transition);" 
         onmouseover="this.style.boxShadow='var(--shadow-hover)'; this.style.transform='translateY(-2px)'"
         onmouseout="this.style.boxShadow='none'; this.style.transform='none'">
      <div style="height:120px; background:linear-gradient(135deg,#fff9e0,#ffe082); display:flex; align-items:center; justify-content:center; font-size:52px;">${a.icon}</div>
      <div style="padding:14px;">
        <span style="font-size:10px; background:var(--orange); color:#fff; padding:2px 8px; border-radius:999px; margin-bottom:8px; display:inline-block;">${a.cat}</span>
        <div style="font-size:13px; font-weight:700; line-height:1.5;">${a.title}</div>
      </div>
    </div>
  `).join('');
}

// =====================================================
// FAQ アコーディオン
// =====================================================
function toggleFaq(el) {
  const isOpen = el.classList.contains('open');
  // 全部閉じる
  document.querySelectorAll('.faq-q').forEach(q => {
    q.classList.remove('open');
    q.nextElementSibling.style.display = 'none';
  });
  if (!isOpen) {
    el.classList.add('open');
    el.nextElementSibling.style.display = 'block';
  }
}

// =====================================================
// 検索
// =====================================================
const subCatData = {
  kaden: ['家電', 'AV機器', 'カメラ・光学機器'],
  kagu: ['高級ブランド家具', 'その他家具'],
  pc: ['パソコン', 'パソコン周辺機器・パーツ'],
  brand: ['ブランドバッグ・財布', '時計'],
  hon: ['ゲーム・ゲームソフト', '本・書籍', 'CD・DVDほか'],
  gakki: ['楽器・機材'],
  fashion: ['レディースファッション', 'メンズファッション', 'キッズ＆ベビー', '着物・和服', '介護用品'],
  sports: ['ゴルフ用品', '釣り具', '自転車', 'ウインタースポーツ用品', 'その他スポーツ'],
  keitai: ['携帯電話・スマートフォン'],
  ticket: ['チケット・金券'],
  gold: ['ジュエリー・貴金属', '金・プラチナ・ダイヤモンド'],
  antique: ['アンティーク・書画骨董', '高級ガラス・陶磁器', '美術品・絵画'],
};

function updateSubCat() {
  const main = document.getElementById('mainCat').value;
  const sub = document.getElementById('subCat');
  sub.innerHTML = '<option value="">サブカテゴリ</option>';
  if (main && subCatData[main]) {
    subCatData[main].forEach(s => {
      sub.innerHTML += `<option value="${s}">${s}</option>`;
    });
  }
}

function handleSearch() {
  const kw = document.getElementById('keywordInput').value.trim();
  if (kw) {
    showToast(`「${kw}」で検索しました`);
  } else {
    showToast('キーワードを入力してください');
  }
}

function handleCategorySearch() {
  const main = document.getElementById('mainCat');
  const sub = document.getElementById('subCat');
  const cat = sub.value || main.options[main.selectedIndex]?.text || '';
  if (cat && main.value) {
    showToast(`「${cat}」カテゴリで検索しました`);
  } else {
    showToast('カテゴリを選択してください');
  }
}

// =====================================================
// トースト通知
// =====================================================
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:32px; left:50%; transform:translateX(-50%);
    background:#333; color:#fff; padding:12px 24px;
    border-radius:999px; font-size:14px; z-index:1000;
    animation:fade-in 0.3s ease;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

// =====================================================
// モーダル
// =====================================================
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  // モーダルを開く際は常にステップ1から
  goToStep(1);
}

function closeModal(e) {
  // eがない（直接呼び出し）、またはオーバーレイ背景をクリック、または閉じるボタンクリックの場合のみ閉じる
  if (!e || e.target === document.getElementById('modalOverlay') || e.target.classList.contains('modal-close')) {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
    // 閉じる際にフォームリセット
    const form = document.getElementById('assessForm');
    if (form) form.reset();
  }
}

// ステップ切り替えロジック
function nextStep(step) {
  // 簡易バリデーション：現在のステップのrequired項目が埋まっているか確認
  const currentStepEl = document.getElementById(`step${step - 1}`);
  if (currentStepEl) {
    const inputs = currentStepEl.querySelectorAll('[required]');
    for (const input of inputs) {
      if (!input.value) {
        input.reportValidity();
        return;
      }
    }
  }
  goToStep(step);
}

function prevStep(step) {
  goToStep(step);
}

function goToStep(step) {
  // 全ステップ非表示
  document.querySelectorAll('.form-step').forEach(el => el.style.display = 'none');
  // 指定ステップ表示
  const target = document.getElementById(`step${step}`);
  if (target) target.style.display = 'block';

  // 上部のナビゲーション更新
  const steps = document.querySelectorAll('.modal-step');
  steps.forEach((el, index) => {
    if (index + 1 === step) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

async function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('assessForm');
  if (!form) return;

  const data = Object.fromEntries(new FormData(form).entries());
  const btn = form.querySelector('button[type="submit"]');
  const origText = btn.textContent;
  btn.textContent = '送信中...';
  btn.disabled = true;

  try {
    // サーバーが起動しているか確認
    const isOnline = window.api && await window.api.checkServerHealth();

    if (isOnline) {
      // APIサーバー経由で送信
      await window.api.submitRequest(data);
      goToStep(3); // 完了画面へ
    } else {
      // フォールバック（サーバー未起動時）
      goToStep(3); // 完了画面へ
      setTimeout(() => showToast('※ サーバー未起動のため実際にはメール送信されていません'), 1000);
    }
  } catch (err) {
    showToast(`⚠️ 送信エラー: ${err.message}`);
  } finally {
    btn.textContent = origText;
    btn.disabled = false;
  }
}

// =====================================================
// ナビゲーション　アクティブ連動
// =====================================================
function setupNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-bar a');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + entry.target.id) {
            a.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => observer.observe(s));
}

// =====================================================
// 初期化
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderKyoka();
  renderJisseki();
  renderKuchikomi();
  renderPrefs();
  renderFaq();
  renderMagazine();
  setupNavHighlight();

  // Escキーでモーダルを閉じる
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
});
