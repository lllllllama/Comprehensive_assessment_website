# Docker代理问题解决方案

## 🚨 当前问题
Docker配置了代理服务器 `127.0.0.1:7890`，但该代理服务器无法连接，导致无法拉取镜像。

## 🔧 解决方案

### 方案1：禁用Docker代理（推荐）

1. **打开Docker Desktop**
2. **点击右上角的设置图标（齿轮图标）**
3. **进入 Settings → Resources → Proxies**
4. **取消勾选 "Manual proxy configuration"**
5. **点击 "Apply & Restart"**
6. **等待Docker重启完成**

### 方案2：配置正确的代理

如果您需要使用代理，请确保：
1. 代理服务器正在运行
2. 代理地址和端口正确
3. 代理支持HTTPS连接

### 方案3：使用国内镜像源

1. **创建或编辑配置文件**
   - 文件位置：`C:\Users\17745\.docker\daemon.json`

2. **添加以下内容**：
```json
{
  "registry-mirrors": [
    "https://docker.mirrors.ustc.edu.cn",
    "https://hub-mirror.c.163.com",
    "https://mirror.baidubce.com"
  ]
}
```

3. **重启Docker Desktop**

## 🚀 解决后的部署步骤

### 1. 验证Docker连接
```powershell
docker info
```

### 2. 测试镜像拉取
```powershell
docker pull hello-world
```

### 3. 启动系统
```powershell
# 启动完整系统
docker-compose up -d

# 或启动简化版本
docker-compose -f docker-compose.simple.yml up -d
```

### 4. 检查服务状态
```powershell
docker-compose ps
```

## 📞 如果问题仍然存在

### 检查网络连接
```powershell
# 测试网络连接
ping registry-1.docker.io
```

### 清理Docker缓存
```powershell
docker system prune -a
```

### 重置Docker Desktop
1. 打开Docker Desktop
2. 进入 Settings → Reset
3. 选择 "Reset to factory defaults"
4. 重新配置

## ✅ 成功标志

当看到以下输出时，表示问题已解决：
```
[+] Running 1/1
 ✔ mysql Pulled
```

## 🎯 下一步

解决代理问题后，您的学生综合评价加分系统就可以正常部署了！