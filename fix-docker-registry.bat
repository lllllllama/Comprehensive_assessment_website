@echo off
echo 修复Docker镜像源问题...

echo.
echo 当前错误：Docker无法从hub-mirror.c.163.com拉取镜像
echo 原因：网易镜像源可能已停止服务
echo.

echo 解决方案：
echo 1. 打开Docker Desktop
echo 2. 进入Settings ^> Docker Engine
echo 3. 修改registry-mirrors配置
echo.

echo 推荐的镜像源配置：
echo {
echo   "registry-mirrors": [
echo     "https://registry.cn-hangzhou.aliyuncs.com",
echo     "https://mirror.ccs.tencentyun.com",
echo     "https://docker.mirrors.ustc.edu.cn"
echo   ]
echo }
echo.

echo 或者创建/修改 %USERPROFILE%\.docker\daemon.json 文件
echo.

pause

echo 尝试重新启动Docker服务...
net stop com.docker.service 2>nul
net start com.docker.service 2>nul

echo.
echo 修复完成后，请重新运行：
echo docker-compose -f docker-compose.simple.yml up -d
echo.
pause