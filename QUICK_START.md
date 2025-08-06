# 快速启动指南

## 系统已成功部署！

### 🎉 恭喜！学生综合评价加分系统已经成功创建并准备部署。

## 系统架构
- **前端**: Vue.js 3 + Element Plus + Vite
- **后端**: Spring Boot 3 + Spring Security + JWT
- **数据库**: MySQL 8.0
- **文件存储**: MinIO
- **部署**: Docker + Docker Compose + Nginx

## 启动步骤

### 1. 启动所有服务
```bash
# Windows用户
docker-compose up -d

# 或者运行批处理文件
deploy.bat
```

### 2. 等待服务启动（约2-3分钟）
系统需要时间来：
- 下载和构建Docker镜像
- 初始化MySQL数据库
- 启动所有服务

### 3. 访问系统
- **前端应用**: http://localhost
- **后端API**: http://localhost/api
- **MinIO控制台**: http://localhost:9001

## 默认账户

### 管理员账户
- 用户名: `admin`
- 密码: `admin123`

### 教师账户
- 用户名: `teacher1`
- 密码: `teacher123`

### 学生账户
- 用户名: `student1`
- 密码: `student123`

## 系统功能

### 学生功能
- ✅ 用户注册和登录
- ✅ 查看竞赛列表
- ✅ 提交申请
- ✅ 上传证明文件
- ✅ 查看申请状态
- ✅ 个人信息管理

### 管理员/教师功能
- ✅ 审核学生申请
- ✅ 管理竞赛信息
- ✅ 用户管理
- ✅ 系统配置
- ✅ 数据统计

### 系统特性
- ✅ JWT身份认证
- ✅ 角色权限控制
- ✅ 文件上传下载
- ✅ 响应式设计
- ✅ 数据安全保护

## 常用命令

### 查看服务状态
```bash
docker-compose ps
```

### 查看日志
```bash
# 查看所有服务日志
docker-compose logs -f

# 查看特定服务日志
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql
```

### 停止服务
```bash
docker-compose down
```

### 重启服务
```bash
docker-compose restart
```

### 重新构建并启动
```bash
docker-compose down
docker-compose up --build -d
```

## 故障排除

### 1. 端口被占用
如果80端口被占用，修改 `docker-compose.yml` 中的端口映射：
```yaml
nginx:
  ports:
    - "8080:80"  # 改为8080端口
```

### 2. 内存不足
确保系统至少有4GB可用内存。

### 3. 服务启动失败
检查具体服务的日志：
```bash
docker-compose logs [服务名]
```

### 4. 数据库连接失败
等待MySQL完全启动（通常需要30-60秒）。

## 开发说明

### 项目结构
```
├── frontend/          # Vue.js前端
├── backend/           # Spring Boot后端
├── database/          # 数据库脚本
├── nginx/             # Nginx配置
└── docker-compose.yml # 容器编排
```

### 本地开发
如需本地开发，可以：
1. 单独启动数据库和MinIO：`docker-compose up -d mysql minio`
2. 本地运行前后端服务进行开发

### 数据持久化
- MySQL数据存储在Docker卷中
- MinIO文件存储在Docker卷中
- 数据在容器重启后保持不变

## 技术支持

### 系统要求
- Docker Desktop 20.10+
- 至少4GB内存
- 至少10GB磁盘空间

### 浏览器支持
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 联系方式
如遇到问题，请检查：
1. Docker Desktop是否正常运行
2. 端口是否被占用
3. 系统资源是否充足
4. 网络连接是否正常

---

**🚀 现在您可以开始使用学生综合评价加分系统了！**