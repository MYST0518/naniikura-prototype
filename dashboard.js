// =====================================================
// なにいくら？ - 加盟店ダッシュボード JS（API連携版）
// =====================================================

let requests = []; // APIから取得したデータを格納

const kuchikomis = [
  { user: 'たなかさん', stars: 5, product: 'iPhone査定', text: 'とても丁寧な対応でした！予想以上の金額で満足しています。またよろしくお願いします。' },
  { user: 'Sazabiさん', stars: 4, product: 'PS5買取', text: '連絡が早く、査定もスムーズでした。駐車場があるのも助かります。' },
  { user: 'みなみさん', stars: 5, product: 'バッグ買取', text: 'ブランド品の査定が得意なお店でおすすめです。交渉にも応じていただけました。' },
];

const chartData = [12, 8, 15, 10, 18, 22, 20, 25, 19, 24, 28, 16, 21, 30];
const chartLabels = ['2/12', '2/13', '2/14', '2/15', '2/16', '2/17', '2/18', '2/19', '2/20', '2/21', '2/22', '2/23', '2/24', '2/25'];

// カテゴリに応じた絵文字マップ
const emojiMap = {
  '家電・AV・カメラ': '📺',
  'パソコン・周辺機器': '💻',
  'ブランド品・時計': '👜',
  'スマートフォン': '📱',
  '携帯電話・スマートフォン': '📱',
  '家具': '🛋️',
  '楽器・機材': '🎸',
  'ゲーム': '🎮',
  '時計': '⌚'
};

function getEmoji(cat) {
  return emojiMap[cat] || '📦';
}

function timeSince(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + "年前";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + "ヶ月前";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + "日前";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + "時間前";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + "分前";
  return "たった今";
}

// =====================================================
// ページ切り替え
// =====================================================
function showPage(name, link) {
  document.querySelectorAll('[id^="page-"]').forEach(el => el.style.display = 'none');
  const targetPage = document.getElementById('page-' + name);
  if (targetPage) targetPage.style.display = '';

  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  if (link) link.classList.add('active');

  const titles = {
    home: 'ダッシュボード',
    requests: '査定依頼一覧',
    history: '取引履歴',
    calendar: 'スケジュール管理',
    kyoka: '強化買取設定',
    email: 'メール通知設定',
    profile: '店舗設定'
  };
  const titleEl = document.getElementById('pageTitle');
  if (titleEl) titleEl.textContent = titles[name] || name;

  if (name === 'home' || name === 'requests') {
    loadRequests();
  }
}

// =====================================================
// APIからデータを取得して描画
// =====================================================
async function loadRequests() {
  try {
    const isOnline = window.api && await window.api.checkServerHealth();
    if (isOnline) {
      requests = await window.api.fetchRequests();
      // APIデータの正規化
      requests = requests.map(r => ({
        ...r,
        emoji: getEmoji(r.category),
        name: r.item_name,
        time: timeSince(r.created_at),
        date: new Date(r.created_at).toLocaleString('ja-JP'),
        user: r.user_name,
        pref: r.user_zip ? `〒${r.user_zip}` : '', // 本来は住所変換が必要だが簡易的に
        zip: r.user_zip,
        _serverId: r.id
      }));
    }
  } catch (err) {
    console.warn('API読み込みエラー（ダミーデータを使用します）:', err);
  }

  renderRequestList('requestListHome');
  renderRequestList('requestListAll', 'all');
  updateBadge();
}

// =====================================================
// 査定依頼リストをレンダリング
// =====================================================
function renderRequestList(containerId, filter) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === 'new').slice(0, 5);

  if (filtered.length === 0) {
    container.innerHTML = '<div style="padding:20px; color:#94a3b8; text-align:center;">査定依頼はありません</div>';
    return;
  }

  container.innerHTML = filtered.map(req => `
    <div class="request-item ${req.status === 'new' ? 'new' : ''}" onclick="openDrawer('${req.id}')">
      <div class="request-emoji">${req.emoji || '📦'}</div>
      <div class="request-info">
        <div class="request-name">${req.name}</div>
        <div class="request-meta">👤 ${req.user} | 🏷️ ${req.category} | ${req.time}</div>
      </div>
      <div class="request-right">
        <span class="status-badge ${statusClass(req.status)}">${statusLabel(req.status)}</span>
      </div>
    </div>
  `).join('');
}

function statusClass(s) {
  return { new: 'status-new', replied: 'status-replied', closed: 'status-closed', pending: 'status-pending' }[s] || 'status-pending';
}
function statusLabel(s) {
  return { new: '未回答', replied: '回答済み', closed: '成約', pending: '検討中' }[s] || s;
}

// =====================================================
// チャートをレンダリング
// =====================================================
function renderChart() {
  const container = document.getElementById('chartBars');
  if (!container) return;
  const max = Math.max(...chartData);
  const last7 = chartData.slice(-7);
  const last7Labels = chartLabels.slice(-7);

  container.innerHTML = last7.map((val, i) => `
    <div class="chart-bar-wrap">
      <div class="chart-bar${i === 6 ? ' green' : ''}" style="height:${(val / max) * 70}px;" title="${val}件"></div>
      <div class="chart-label">${last7Labels[i]}</div>
    </div>
  `).join('');
}

// =====================================================
// 口コミをレンダリング
// =====================================================
function renderKuchikomi() {
  const container = document.getElementById('kuchikomList');
  if (!container) return;
  container.innerHTML = kuchikomis.map(k => `
    <div class="kuchi-item">
      <div class="kuchi-header">
        <div class="kuchi-user">👤 ${k.user}</div>
        <div class="kuchi-stars">${'★'.repeat(k.stars)}${'☆'.repeat(5 - k.stars)}</div>
      </div>
      <div class="kuchi-product">🏷️ ${k.product}</div>
      <div class="kuchi-text">${k.text}</div>
    </div>
  `).join('');
}

// =====================================================
// カレンダーをレンダリング（2025年2月）
// =====================================================
function renderCalendar() {
  const container = document.getElementById('calendarGrid');
  if (!container) return;
  const headers = ['日', '月', '火', '水', '木', '金', '土'];
  const eventDays = [5, 8, 12, 15, 19, 22, 25];
  const today = 25;
  let html = headers.map(h => `<div class="cal-header">${h}</div>`).join('');
  // 2025/2/1 は土曜日なので6個空きを入れる
  for (let i = 0; i < 6; i++) html += `<div class="cal-day empty"></div>`;
  for (let d = 1; d <= 28; d++) {
    const isEvent = eventDays.includes(d);
    const isToday = d === today;
    html += `<div class="cal-day ${isToday ? 'today' : isEvent ? 'has-event' : ''}">${d}${isEvent && !isToday ? '<br><span style="font-size:8px;color:var(--orange)">●</span>' : ''}</div>`;
  }
  container.innerHTML = html;
}

// =====================================================
// ドロワー（査定詳細）
// =====================================================
function openDrawer(id) {
  const req = requests.find(r => r.id === id || r._serverId === id);
  if (!req) return;

  document.getElementById('drawerTitle').textContent = '査定依頼詳細';

  const isReplied = req.status === 'replied' || req.status === 'closed';

  document.getElementById('drawerBody').innerHTML = `
    <div class="detail-item">
      <div class="detail-item-header">
        <div class="detail-emoji">${req.emoji || '📦'}</div>
        <div>
          <div class="detail-name">${req.name}</div>
          <div class="detail-meta">受信: ${req.date}</div>
        </div>
      </div>
      <div class="detail-grid">
        <span class="detail-key">カテゴリ</span><span class="detail-val">${req.category}</span>
        <span class="detail-key">状態</span><span class="detail-val">${req.condition}</span>
        <span class="detail-key">依頼者</span><span class="detail-val">${req.user}</span>
        <span class="detail-key">地域</span><span class="detail-val">${req.zip ? '〒' + req.zip : '未設定'}</span>
        <span class="detail-key">ステータス</span><span class="detail-val"><span class="status-badge ${statusClass(req.status)}">${statusLabel(req.status)}</span></span>
        ${req.note ? `<span class="detail-key">備考</span><span class="detail-val" style="line-height:1.6">${req.note}</span>` : ''}
      </div>
    </div>

    ${isReplied ? `
      <div style="background:#e8f5e9; border-radius:8px; padding:14px; margin-bottom:16px; border:1px solid var(--green);">
        <div style="font-size:12px; font-weight:700; color:var(--green); margin-bottom:6px;">✅ 回答済み</div>
        <div style="font-size:15px; font-weight:900; color:var(--text-dark);">査定金額: ¥${req.myPrice?.toLocaleString() || req.replies?.[0]?.price?.toLocaleString() || '---'}</div>
        <div style="font-size:11px; color:var(--text-light); margin-top:4px;">※ユーザーが確認後、承諾または辞退を選択します</div>
      </div>
    ` : `
      <div class="reply-form">
        <div class="reply-title">💰 査定金額を回答する</div>
        <div class="form-group">
          <label>買取希望金額（円）</label>
          <div class="price-input-wrap">
            <span class="price-unit">¥</span>
            <input type="number" id="priceInput" min="0" step="500" placeholder="例: 45000">
          </div>
        </div>
        <div class="form-group">
          <label>買取方法</label>
          <select id="methodSelect">
            <option>店頭買取</option>
            <option>出張買取（無料）</option>
            <option>宅配買取</option>
          </select>
        </div>
        <div class="form-group">
          <label>コメント（任意）</label>
          <textarea id="commentInput" placeholder="状態によって多少前後する場合があります。お気軽にご来店ください。"></textarea>
        </div>
        <button class="form-submit" onclick="submitReply('${req.id}')">📨 査定金額を送信する</button>
        <button class="form-reject" onclick="rejectRequest('${req.id}')">この依頼を辞退する</button>
      </div>
    `}
  `;

  document.getElementById('drawerOverlay').classList.add('open');
}

function closeDrawer(e) {
  if (!e || e.target === document.getElementById('drawerOverlay')) {
    document.getElementById('drawerOverlay').classList.remove('open');
  }
}

async function submitReply(id) {
  const req = requests.find(r => r.id === id || r._serverId === id);
  const price = document.getElementById('priceInput')?.value;
  const method = document.getElementById('methodSelect')?.value;
  const comment = document.getElementById('commentInput')?.value;

  if (!price || price <= 0) {
    showToast('⚠️ 金額を入力してください');
    return;
  }

  const btn = document.querySelector('.form-submit');
  if (btn) { btn.textContent = '送信中...'; btn.disabled = true; }

  try {
    const isOnline = window.api && await window.api.checkServerHealth();

    if (isOnline && (req._serverId || req.id)) {
      await window.api.submitReplyToAPI(req._serverId || req.id, {
        price: parseInt(price), method, comment
      });
    }

    req.status = 'replied';
    req.myPrice = parseInt(price);
    closeDrawer();
    loadRequests(); // リスト再読み込み
    showToast(`✅ ¥${parseInt(price).toLocaleString()} で回答を送信！ユーザーにメールが届きます。`);

  } catch (err) {
    showToast(`⚠️ 送信エラー: ${err.message}`);
    if (btn) { btn.textContent = '📨 査定金額を送信する'; btn.disabled = false; }
  }
}

function rejectRequest(id) {
  const req = requests.find(r => r.id === id || r._serverId === id);
  if (!req) return;
  req.status = 'closed';
  closeDrawer();
  renderRequestList('requestListHome');
  renderRequestList('requestListAll', 'all');
  updateBadge();
  showToast('辞退しました');
}

// =====================================================
// バッジ更新
// =====================================================
function updateBadge() {
  const count = requests.filter(r => r.status === 'new').length;
  const badge = document.getElementById('newBadge');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? '' : 'none';
  }
}

// =====================================================
// 強化買取タグ
// =====================================================
function removeKyoka(el) {
  el.parentElement.remove();
  showToast('強化買取カテゴリを削除しました');
}
function addKyoka() {
  const cats = ['家電', 'ゲーム・ゲームソフト', '楽器', 'ジュエリー', 'ゴルフ用品'];
  const cat = cats[Math.floor(Math.random() * cats.length)];
  const tagsContainer = document.getElementById('kyokaTags');
  const addBtn = tagsContainer.querySelector('.add-kyoka');
  const tag = document.createElement('div');
  tag.className = 'kyoka-tag active';
  tag.innerHTML = `🆕 ${cat} <span class="tag-x" onclick="removeKyoka(this)">✕</span>`;
  tagsContainer.insertBefore(tag, addBtn);
  showToast(`「${cat}」を強化買取カテゴリに追加しました`);
}

// =====================================================
// トグル通知
// =====================================================
function toggleNotif(checkbox, label) {
  showToast(checkbox.checked ? `✅ 「${label}」の通知をONにしました` : `🔕 「${label}」の通知をOFFにしました`);
}

// =====================================================
// 通知バナー（デモ用）
// =====================================================
function showNotifBanner() {
  const banner = document.getElementById('notifBanner');
  if (banner) {
    banner.classList.add('show');
    setTimeout(() => banner.classList.remove('show'), 4000);
  }
}

// =====================================================
// トースト通知
// =====================================================
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.style.display = 'block';
  toast.style.opacity = '1';
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.style.display = 'none', 300);
  }, 2800);
}

// =====================================================
// 現在日時をセット
// =====================================================
function setCurrentDate() {
  const el = document.getElementById('currentDate');
  if (el) {
    const now = new Date();
    el.textContent = now.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' });
  }
}

// =====================================================
// 初期化
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  setCurrentDate();
  loadRequests();
  renderChart();
  renderKuchikomi();
  renderCalendar();

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

  // デモ通知（10秒後に表示）
  setTimeout(() => showNotifBanner(), 10000);
});
