@echo off
chcp 65001 > nul
echo ==========================================
echo なにいくら？ 外部共有用 パブリック公開ツール
echo ==========================================
echo.
echo 【共有するアクセス情報】
echo セキュリティのため、サイト全体にBasic認証がかかっています。
echo 以下のIDとパスワードを相手にお伝えください。
echo ------------------------------------------
echo 👤 ID: naniikura
echo 🔑 パスワード: prototype
echo ------------------------------------------
echo.

cd /d "%~dp0\server"

echo モジュールを確認中...
call npm install > nul 2>&1

echo ローカルサーバーを起動しています...
:: バックグラウンドでExpressサーバーを起動
start "Naniikura Local Server" cmd /c "node index.js"

echo.
echo 数秒待ってから、外部公開用URL（Localtunnel）を発行します...
timeout /t 3 /nobreak > nul

echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 以下の「your url is: https://...」のアドレスをコピーして共有してください！
echo （共有を終了する場合は、開いた黒い画面をすべて閉じてください）
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

:: Localtunnelで3000ポートを外に公開
npx localtunnel --port 3000

pause
