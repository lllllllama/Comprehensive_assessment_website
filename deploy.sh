#!/bin/bash

# 学生综合评价系统部署脚本

set -e

echo "开始部署学生综合评价系统..."

# 检查Docker和Docker Compose是否安装
if ! command -v docker &> /dev/null; then
    echo "错误: Docker 未安装，请先安装 Docker"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "错误: Docker Compose 未安装，请先安装 Docker Compose"
    exit 1
fi

# 创建必要的目录
echo "创建必要的目录..."
mkdir -p logs
mkdir -p data/mysql
mkdir -p data/minio

# 设置权限
chmod -R 755 data/

# 停止现有容器
echo "停止现有容器..."
docker-compose down

# 清理旧镜像（可选）
read -p "是否清理旧的Docker镜像? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "清理旧镜像..."
    docker system prune -f
fi

# 构建并启动服务
echo "构建并启动服务..."
docker-compose up --build -d

# 等待服务启动
echo "等待服务启动..."
sleep 30

# 检查服务状态
echo "检查服务状态..."
docker-compose ps

# 检查服务健康状态
echo "检查服务健康状态..."
for i in {1..10}; do
    if curl -f http://localhost/health > /dev/null 2>&1; then
        echo "✅ 前端服务正常"
        break
    fi
    echo "等待前端服务启动... ($i/10)"
    sleep 5
done

for i in {1..10}; do
    if curl -f http://localhost/api/actuator/health > /dev/null 2>&1; then
        echo "✅ 后端服务正常"
        break
    fi
    echo "等待后端服务启动... ($i/10)"
    sleep 5
done

# 显示访问信息
echo ""
echo "🎉 部署完成！"
echo ""
echo "访问地址:"
echo "  前端应用: http://localhost"
echo "  后端API: http://localhost/api"
echo "  MinIO控制台: http://localhost:9001"
echo ""
echo "默认管理员账户:"
echo "  用户名: admin"
echo "  密码: admin123"
echo ""
echo "MinIO账户:"
echo "  用户名: minioadmin"
echo "  密码: minioadmin123"
echo ""
echo "查看日志: docker-compose logs -f [服务名]"
echo "停止服务: docker-compose down"
echo ""