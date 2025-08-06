@echo off
echo 正在解决Docker网络连接问题...

echo.
echo 方案1: 禁用Docker代理设置
echo 请手动执行以下步骤：
echo 1. 打开Docker Desktop
echo 2. 点击右上角设置图标
echo 3. 进入 Settings ^> Resources ^> Proxies
echo 4. 取消勾选 "Manual proxy configuration"
echo 5. 点击 "Apply & Restart"
echo.

echo 方案2: 配置Docker镜像源
echo 正在创建Docker配置文件...

set DOCKER_CONFIG_DIR=%USERPROFILE%\.docker
if not exist "%DOCKER_CONFIG_DIR%" mkdir "%DOCKER_CONFIG_DIR%"

echo { > "%DOCKER_CONFIG_DIR%\daemon.json"
echo   "registry-mirrors": [ >> "%DOCKER_CONFIG_DIR%\daemon.json"
echo     "https://docker.mirrors.ustc.edu.cn", >> "%DOCKER_CONFIG_DIR%\daemon.json"
echo     "https://hub-mirror.c.163.com", >> "%DOCKER_CONFIG_DIR%\daemon.json"
echo     "https://mirror.baidubce.com" >> "%DOCKER_CONFIG_DIR%\daemon.json"
echo   ] >> "%DOCKER_CONFIG_DIR%\daemon.json"
echo } >> "%DOCKER_CONFIG_DIR%\daemon.json"

echo Docker镜像源配置已创建: %DOCKER_CONFIG_DIR%\daemon.json
echo.

echo 方案3: 手动拉取镜像
echo 正在尝试手动拉取所需镜像...

echo 拉取MySQL镜像...
docker pull mysql:8.0

echo 拉取MinIO镜像...
docker pull minio/minio:latest

echo 拉取Nginx镜像...
docker pull nginx:alpine

echo.
echo 网络问题修复完成！
echo 现在可以运行: docker-compose up -d
pause