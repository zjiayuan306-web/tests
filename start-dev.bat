@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================
echo 微信小店数据提取器 - 开发服务器
echo ========================================
echo.

REM 检查 npm 是否在 PATH 中
where npm >nul 2>&1
if %errorlevel% equ 0 (
    goto :start_server
)

REM 尝试查找 Node.js 的常见安装位置
echo 正在查找 Node.js 安装位置...
set "NODEJS_FOUND=0"

REM 检查常见安装路径
if exist "C:\Program Files\nodejs\npm.cmd" (
    set "NPM_PATH=C:\Program Files\nodejs\npm.cmd"
    set "NODEJS_FOUND=1"
    goto :found_nodejs
)

if exist "C:\Program Files (x86)\nodejs\npm.cmd" (
    set "NPM_PATH=C:\Program Files (x86)\nodejs\npm.cmd"
    set "NODEJS_FOUND=1"
    goto :found_nodejs
)

if exist "%LOCALAPPDATA%\Programs\nodejs\npm.cmd" (
    set "NPM_PATH=%LOCALAPPDATA%\Programs\nodejs\npm.cmd"
    set "NODEJS_FOUND=1"
    goto :found_nodejs
)

REM 如果找不到，提示用户
if %NODEJS_FOUND% equ 0 (
    echo.
    echo [错误] 未找到 Node.js 安装！
    echo.
    echo 请先安装 Node.js：
    echo 1. 访问 https://nodejs.org/
    echo 2. 下载并安装 LTS 版本
    echo 3. 安装完成后重启此脚本
    echo.
    echo 如果已安装 Node.js，请确保：
    echo - 已添加到系统环境变量 PATH 中
    echo - 已重启命令行窗口
    echo.
    pause
    exit /b 1
)

:found_nodejs
echo 找到 Node.js: %NPM_PATH%
set "NPM_CMD=%NPM_PATH%"
goto :check_dependencies

:start_server
set "NPM_CMD=npm"
echo Node.js 已配置在系统 PATH 中
echo.

:check_dependencies
if not exist "node_modules" (
    echo [1/2] 检测到依赖未安装，正在安装...
    echo.
    call %NPM_CMD% install
    if errorlevel 1 (
        echo.
        echo 依赖安装失败！请检查网络连接和 npm 配置。
        pause
        exit /b 1
    )
    echo.
    echo [2/2] 依赖安装完成！
    echo.
) else (
    echo [1/1] 依赖已存在，直接启动服务器...
    echo.
)

echo 正在启动开发服务器...
echo 服务器地址: http://localhost:3000
echo.
echo 按 Ctrl+C 可停止服务器
echo ========================================
echo.

%NPM_CMD% run dev

pause

