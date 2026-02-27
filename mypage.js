// =====================================================
// マイページ（査定結果一覧）ロジック
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    // ログイン状態をチェック（今回は簡易的にlocalStorageを使用）
    const storedEmail = localStorage.getItem('mypageEmail')
    if (storedEmail) {
        document.getElementById('loginEmail').value = storedEmail
        loginMypage()
    }
})

// ------------------------------------------
// 簡易ログイン処理
// ------------------------------------------
async function loginMypage() {
    const email = document.getElementById('loginEmail').value.trim()
    if (!email) {
        alert('メールアドレスを入力してください')
        return
    }

    try {
        // APIからメールアドレスに紐づく依頼一覧を取得
        // ※プロトタイプのため一旦全件取得し、JS側でフィルタリングする
        const isOnline = window.api && await window.api.checkServerHealth()
        let myRequests = []

        if (isOnline) {
            const allRequests = await window.api.getRequests()
            myRequests = allRequests.filter(req => req.user_email === email)
        } else {
            // モックデータから抽出
            myRequests = window.api.mockDb.requests.filter(req => req.user_email === email)
        }

        if (myRequests.length === 0) {
            alert('このメールアドレスに紐づく査定依頼は見つかりませんでした。\n正しいアドレスか、まだ依頼を行っていないか確認してください。')
            return
        }

        // ログイン成功時の表示切替
        localStorage.setItem('mypageEmail', email)
        document.getElementById('loginSection').style.display = 'none'
        document.getElementById('mypageSection').style.display = 'block'

        // ユーザー名表示（最初の依頼の名前）
        document.getElementById('userNameDisplay').textContent = myRequests[0].user_name

        // データの保持と描画
        window.myRequestsData = myRequests
        renderMyRequests('all')

    } catch (err) {
        alert('エラーが発生しました: ' + err.message)
    }
}

// ------------------------------------------
// ログアウト処理
// ------------------------------------------
function logoutMypage() {
    localStorage.removeItem('mypageEmail')
    document.getElementById('loginEmail').value = ''
    document.getElementById('loginSection').style.display = 'block'
    document.getElementById('mypageSection').style.display = 'none'
}

// ------------------------------------------
// 一覧の絞り込み描画
// ------------------------------------------
function filterList(status) {
    // タブのアクティブ状態を切り替え
    document.querySelectorAll('.status-tab').forEach(tab => {
        if (tab.dataset.status === status) {
            tab.classList.add('active')
        } else {
            tab.classList.remove('active')
        }
    })

    renderMyRequests(status)
}

// ------------------------------------------
// マイページの査定状況リストをレンダリング
// ------------------------------------------
async function renderMyRequests(filterStatus = 'all') {
    const container = document.getElementById('requestList')
    let requests = window.myRequestsData || []

    // フィルタリング
    if (filterStatus !== 'all') {
        requests = requests.filter(r => r.status === filterStatus)
    }

    // 表示が0件の場合
    if (requests.length === 0) {
        container.innerHTML = `
            <div style="background: white; padding: 40px; text-align: center; border-radius: 12px; color: #888;">
                該当する依頼はありません。
            </div>
        `
        return
    }

    // 各カードの生成 HTML作成
    container.innerHTML = ''

    for (const req of requests) {
        // 詳細データ（回答：replies）を取得
        let details = req
        try {
            const isOnline = window.api && await window.api.checkServerHealth()
            if (isOnline) {
                details = await window.api.getRequestDetail(req.id)
            } else {
                details = window.api.mockDb.requests.find(r => r.id === req.id)
                details.replies = window.api.mockDb.replies.filter(r => r.request_id === req.id)
            }
        } catch (e) {
            console.warn('回答の取得に失敗:', e)
            details.replies = []
        }

        const dateStr = new Date(req.created_at).toLocaleDateString('ja-JP', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })

        let statusBadge = ''
        let replyContent = ''

        if (req.status === 'new') {
            statusBadge = `<span style="background: #e0f2fe; color: #0284c7; padding: 4px 12px; border-radius: 999px; font-size: 11px; font-weight: bold;">査定待ち</span>`
            replyContent = `<div style="padding: 16px; background: #f8f9fa; border-radius: 8px; color: #666; font-size: 13px; text-align: center;">加盟店からの査定結果をお待ちください。</div>`
        } else if (req.status === 'replied') {
            statusBadge = `<span style="background: #dcfce7; color: #166534; padding: 4px 12px; border-radius: 999px; font-size: 11px; font-weight: bold;">回答あり 🎉</span>`

            if (details.replies && details.replies.length > 0) {
                const reply = details.replies[0] // 最初の一件を表示
                replyContent = `
                    <div style="padding: 20px; background: #fff8e1; border: 1px solid #ffecb3; border-radius: 8px;">
                        <div style="font-size: 12px; font-weight: bold; color: #f57c00; margin-bottom: 8px;">加盟店からの査定回答</div>
                        
                        <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid rgba(0,0,0,0.05); padding-bottom: 12px; margin-bottom: 12px;">
                            <span style="font-size: 14px; color: #555;">査定金額:</span>
                            <span style="font-size: 28px; font-weight: 900; color: #e65100;">¥${reply.price.toLocaleString()}</span>
                        </div>
                        
                        <div style="display: flex; justify-content: space-between; margin-bottom: 16px;">
                            <span style="font-size: 13px; color: #555;">買取方法:</span>
                            <span style="font-size: 13px; font-weight: bold; background: white; padding: 2px 8px; border-radius: 4px;">${reply.method}</span>
                        </div>

                        ${reply.comment ? `
                        <div style="font-size: 13px; line-height: 1.6; color: #333; background: white; padding: 12px; border-radius: 6px;">
                            <strong style="color: #888; display: block; margin-bottom: 4px; font-size: 11px;">コメント:</strong>
                            ${reply.comment.replace(/\n/g, '<br>')}
                        </div>
                        ` : ''}
                    </div>
                `
            }
        }

        const cardHTML = `
            <div style="background: white; border-radius: 12px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
                    <div>
                        <div style="font-size: 12px; color: #888; margin-bottom: 4px;">受付日: ${dateStr}</div>
                        <div style="font-size: 18px; font-weight: bold; color: #333;">${req.item_name}</div>
                        <div style="font-size: 13px; color: #666; margin-top: 4px;">[${req.category}] 状態: ${req.condition}</div>
                    </div>
                    <div>${statusBadge}</div>
                </div>
                ${replyContent}
            </div>
        `
        container.insertAdjacentHTML('beforeend', cardHTML)
    }
}
