@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion

cd /d "%~dp0"

set "PROXY_URL=http://127.0.0.1:7897"
set "HTTP_PROXY=%PROXY_URL%"
set "HTTPS_PROXY=%PROXY_URL%"

echo ========================================
echo   GitHub 一键提交推送脚本 (代理: 7897)
echo ========================================
echo.

where git >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到 git，请先安装 Git 并配置环境变量。
    goto :END_FAIL
)

rem 安全防护：确保 FTP 凭据文件处于 .gitignore 忽略列表
if exist ".deploy-secret.local" (
    git check-ignore -q ".deploy-secret.local"
    if errorlevel 1 (
        echo [安全中止] .deploy-secret.local 未被 .gitignore 忽略，已取消推送以防泄露密码！
        goto :END_FAIL
    )
)

for /f "delims=" %%b in ('git branch --show-current') do set "BRANCH=%%b"
if "%BRANCH%"=="" (
    echo [错误] 无法获取当前 Git 分支，请检查仓库状态。
    goto :END_FAIL
)

echo 当前目录: %CD%
echo 当前分支: %BRANCH%
echo 远程仓库:
git remote get-url origin
echo 代理地址: %PROXY_URL%
echo.

echo --- 当前改动状态 ---
git status -s
echo.

set "HAS_CHANGES="
for /f "delims=" %%s in ('git status --porcelain') do set "HAS_CHANGES=1"

if not defined HAS_CHANGES (
    echo 工作区无新增改动，直接尝试推送已有本地提交...
    goto :DO_PUSH
)

set "COMMIT_MSG=%~1"
if "%COMMIT_MSG%"=="" (
    set /p "COMMIT_MSG=请输入提交说明 (直接回车使用默认时间说明): "
)

if "%COMMIT_MSG%"=="" (
    for /f "delims=" %%t in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH:mm:ss"') do set "NOW=%%t"
    set "COMMIT_MSG=update: !NOW!"
)

echo.
echo [1/3] 暂存所有改动...
git add -A
if errorlevel 1 goto :END_FAIL

rem 双重保险：强制取消暂存敏感文件
git reset -q HEAD -- ".deploy-secret.local" >nul 2>&1

echo [2/3] 提交到本地仓库: %COMMIT_MSG%
git commit -m "%COMMIT_MSG%"
if errorlevel 1 (
    echo [错误] git commit 失败，请检查上述输出。
    goto :END_FAIL
)

:DO_PUSH
echo.
echo [3/3] 正在通过 %PROXY_URL% 推送到 origin/%BRANCH% ...
git -c http.proxy=%PROXY_URL% -c https.proxy=%PROXY_URL% push -u origin %BRANCH%
if errorlevel 1 (
    echo.
    echo [失败] 推送未成功，请确认：
    echo   1. 代理软件已启动且 7897 端口正在监听；
    echo   2. 远程仓库没有领先的未拉取提交（如有请先 git pull --rebase）。
    goto :END_FAIL
)

echo.
echo ========================================
echo   推送成功！已同步至 GitHub (%BRANCH%)
echo ========================================
echo.
if /i not "%~2"=="--no-pause" pause
exit /b 0

:END_FAIL
echo.
if /i not "%~2"=="--no-pause" pause
exit /b 1
