@echo off
REM Trash Surveillance System - 项目初始化脚本 (Windows)

echo.
echo 🗑️  Trash Surveillance System - 初始化
echo ======================================

REM 后端初始化
echo.
echo 正在初始化后端...
cd backend

if exist .env (
    echo ✓ .env 文件已存在
) else (
    echo 正在复制 .env.example ^→ .env
    copy .env.example .env
    echo ⚠️  请编辑 .env 文件并填入您的数据库信息
)

echo 安装后端依赖...
call npm install

cd ..

REM 前端初始化
echo.
echo 正在初始化前端...
cd frontend

if exist .env (
    echo ✓ .env 文件已存在
) else (
    echo 正在复制 .env.example ^→ .env
    copy .env.example .env
)

echo 安装前端依赖...
call npm install

cd ..

echo.
echo ======================================
echo ✓ 初始化完成！
echo.
echo 后端操作：
echo   cd backend ^&^& npm run dev     - 开发模式
echo   cd backend ^&^& npm start       - 生产模式
echo.
echo 前端操作：
echo   cd frontend ^&^& npm start      - 启动开发服务器
echo.
echo 确保：
echo 1. PostgreSQL 已安装并运行
echo 2. 已创建数据库: trash_surveillance
echo 3. 已在 backend\.env 中配置数据库凭证
echo ======================================
echo.
pause
