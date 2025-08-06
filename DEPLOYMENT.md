# 部署说明

## 系统要求

- Docker 20.10+
- Docker Compose 2.0+
- 至少 4GB 可用内存
- 至少 10GB 可用磁盘空间

## 快速部署

### 1. 克隆项目
```bash
git clone <repository-url>
cd Comprehensive_assessment_website
```

### 2. 配置环境变量
```bash
cp .env.example .env
# 根据需要修改 .env 文件中的配置
```

### 3. 运行部署脚本
```bash
chmod +x deploy.sh
./deploy.sh
```

### 4. 访问系统
- 前端应用: http://localhost
- 后端API: http://localhost/api
- MinIO控制台: http://localhost:9001

## 手动部署

### 1. 启动所有服务
```bash
docker-compose up -d
```

### 2. 查看服务状态
```bash
docker-compose ps
```

### 3. 查看日志
```bash
# 查看所有服务日志
docker-compose logs -f

# 查看特定服务日志
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql
```

## 服务配置

### MySQL 数据库
- 端口: 3306
- 数据库名: student_evaluation
- 用户名: app_user
- 密码: app_password

### MinIO 对象存储
- API端口: 9000
- 控制台端口: 9001
- 用户名: minioadmin
- 密码: minioadmin123

### 后端服务
- 端口: 8080
- 健康检查: http://localhost:8080/api/actuator/health

### 前端服务
- 端口: 3000 (容器内部)
- 通过 Nginx 代理访问

### Nginx 反向代理
- 端口: 80
- 配置文件: nginx/conf.d/default.conf

## 默认账户

### 管理员账户
- 用户名: admin
- 密码: admin123 (首次登录后请修改)

### 教师账户
- 用户名: teacher1
- 密码: teacher123

### 学生账户
- 用户名: student1
- 密码: student123

## 常用命令

### 停止服务
```bash
docker-compose down
```

### 重启服务
```bash
docker-compose restart
```

### 更新服务
```bash
docker-compose down
docker-compose up --build -d
```

### 备份数据库
```bash
docker exec student_eval_mysql mysqldump -u root -p student_evaluation > backup.sql
```

### 恢复数据库
```bash
docker exec -i student_eval_mysql mysql -u root -p student_evaluation < backup.sql
```

## 故障排除

### 1. 端口冲突
如果遇到端口冲突，请修改 docker-compose.yml 中的端口映射。

### 2. 内存不足
确保系统有足够的内存，建议至少 4GB。

### 3. 磁盘空间不足
清理不需要的 Docker 镜像和容器：
```bash
docker system prune -a
```

### 4. 服务启动失败
查看具体服务的日志：
```bash
docker-compose logs [服务名]
```

### 5. 数据库连接失败
检查 MySQL 服务是否正常启动：
```bash
docker-compose logs mysql
```

## 生产环境部署

### 1. 安全配置
- 修改默认密码
- 配置 HTTPS
- 设置防火墙规则
- 定期备份数据

### 2. 性能优化
- 调整数据库连接池大小
- 配置 Redis 缓存
- 启用 Nginx 缓存
- 监控系统资源使用情况

### 3. 监控和日志
- 配置日志轮转
- 设置监控告警
- 定期检查系统健康状态

## 技术支持

如遇到问题，请检查：
1. Docker 和 Docker Compose 版本
2. 系统资源使用情况
3. 网络连接状态
4. 服务日志信息

更多技术支持请参考项目文档或联系开发团队。