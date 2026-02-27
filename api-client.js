// なにいくら？ - フロントエンド API クライアント
// index.html と dashboard.html の両方から読み込む

const API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:3000/api'
    : '/api' // GitHub Pages環境などではダミーパスに向ける

// =====================================================
// 査定依頼を送信する
// =====================================================
async function submitRequest(formData) {
    const res = await fetch(`${API_BASE}/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || '送信に失敗しました')
    return data
}

// =====================================================
// 査定依頼一覧を取得する（ダッシュボード用）
// =====================================================
async function fetchRequests(status = null) {
    const url = status ? `${API_BASE}/requests?status=${status}` : `${API_BASE}/requests`
    const res = await fetch(url)
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || '取得に失敗しました')
    return data
}

// =====================================================
// 査定回答を送信する
// =====================================================
async function submitReplyToAPI(requestId, replyData) {
    const res = await fetch(`${API_BASE}/requests/${requestId}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(replyData)
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || '回答送信に失敗しました')
    return data
}

// =====================================================
// サーバーが起動しているか確認
// =====================================================
async function checkServerHealth() {
    try {
        const res = await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(2000) })
        return res.ok
    } catch {
        return false
    }
}

// エクスポート（ブラウザ環境では window に設定）
window.api = { submitRequest, fetchRequests, submitReplyToAPI, checkServerHealth }
