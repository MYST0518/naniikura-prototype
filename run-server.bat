@echo off
echo ==========================================
echo なにいくら？ バックエンド起動スクリプト
echo ==========================================
cd server
echo 依存関係を確認中...
call npm install
echo.
echo サーバーを起動しています (http://localhost:3000)...
node index.js
pause
