@echo off
echo 开始部署学生综合评价系统...

REM 检查Docker是否安装
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: Docker 未安装，请先安装 Docker Desktop
    pause
    exit /b 1
)

docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: Docker Compose 未安装，请先安装 Docker Compose
    pause
    exit /b 1
)

REM 创建必要的目录
echo 创建必要的目录...
if not exist "logs" mkdir logs
if not exist "data\mysql" mkdir data\mysql
if not exist "data\minio" mkdir data\minio

REM 停止现有容器
echo 停止现有容器...
docker-compose down

REM 构建并启动服务
echo 构建并启动服务...
docker-compose up --build -d

REM 等待服务启动
echo 等待服务启动...
timeout /t 30 /nobreak >nul

REM 检查服务状态
echo 检查服务状态...
docker-compose ps

echo.
echo 🎉 部署完成！
echo.
echo 访问地址:
echo   前端应用: http://localhost
echo   后端API: http://localhost/api
echo   MinIO控制台: http://localhost:9001
echo.
echo 默认管理员账户:
echo   用户名: admin
echo   密码: admin123
echo.
echo MinIO账户:
echo   用户名: minioadmin
echo   密码: minioadmin123
echo.
echo 查看日志: docker-compose logs -f [服务名]
echo 停止服务: docker-compose down
echo.
pause