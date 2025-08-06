# 数据库迁移指南

## 📋 从H2迁移到MySQL的完整步骤

### 第一步：安装MySQL数据库

#### Windows系统安装MySQL：
1. 下载MySQL 8.0安装包：https://dev.mysql.com/downloads/mysql/
2. 运行安装程序，选择"Developer Default"安装类型
3. 设置root用户密码为：`123456`（或修改application.yml中的密码配置）
4. 完成安装后启动MySQL服务

#### 验证MySQL安装：
```bash
mysql -u root -p
# 输入密码：123456
```

### 第二步：创建数据库

在MySQL命令行中执行：
```sql
CREATE DATABASE student_evaluation CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 第三步：停止当前H2服务

1. 停止正在运行的后端服务（Ctrl+C）
2. 确保没有Java进程在运行

### 第四步：更新Maven依赖

已完成：在pom.xml中添加了MySQL驱动依赖

### 第五步：配置文件更新

已完成：
- ✅ `application.yml` - 主配置文件已更新为MySQL配置
- ✅ `schema-mysql.sql` - MySQL数据库表结构脚本
- ✅ `data-mysql.sql` - MySQL初始数据脚本

### 第六步：启动服务测试

现在可以重新启动后端服务：
```bash
cd backend
mvn spring-boot:run
```

### 第七步：验证迁移结果

1. 检查数据库表是否创建成功
2. 检查初始数据是否插入成功
3. 测试登录功能是否正常

## 🔧 配置说明

### 数据库连接配置
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/student_evaluation?useUnicode=true&characterEncoding=utf8&useSSL=false&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true
    username: root
    password: 123456
    driver-class-name: com.mysql.cj.jdbc.Driver
```

### 重要参数说明：
- `useUnicode=true&characterEncoding=utf8` - 支持中文字符
- `useSSL=false` - 本地开发环境禁用SSL
- `serverTimezone=Asia/Shanghai` - 设置时区
- `allowPublicKeyRetrieval=true` - 允许公钥检索

## 📊 数据库表结构

### 核心表：
1. **users** - 用户表（学生、教师、管理员）
2. **competitions** - 竞赛表
3. **applications** - 申请表
4. **reviews** - 审核记录表
5. **file_records** - 文件记录表
6. **system_configs** - 系统配置表

### 初始数据：
- 3个测试用户（admin、teacher001、student001等）
- 5个示例竞赛
- 4个示例申请
- 3个审核记录
- 8个系统配置项

## 🚨 常见问题解决

### 问题1：MySQL连接失败
**解决方案：**
1. 确认MySQL服务已启动
2. 检查用户名密码是否正确
3. 确认数据库`student_evaluation`已创建

### 问题2：字符编码问题
**解决方案：**
1. 确保数据库使用utf8mb4字符集
2. 检查连接URL中的编码参数

### 问题3：时区问题
**解决方案：**
1. 在连接URL中添加`serverTimezone=Asia/Shanghai`
2. 或在MySQL中设置默认时区

## 📈 性能优化建议

### 数据库优化：
1. **索引优化** - 已在关键字段上创建索引
2. **连接池配置** - 使用HikariCP连接池
3. **查询优化** - 使用JPA查询优化

### 连接池配置：
```yaml
spring:
  datasource:
    hikari:
      maximum-pool-size: 20
      minimum-idle: 5
      idle-timeout: 300000
      connection-timeout: 20000
      max-lifetime: 1200000
```

## 🔄 回滚方案

如果需要回滚到H2数据库：
1. 修改`application.yml`中的`active`配置为`h2`
2. 重启服务即可

## ✅ 迁移检查清单

- [ ] MySQL数据库已安装并启动
- [ ] 数据库`student_evaluation`已创建
- [ ] Maven依赖已更新
- [ ] 配置文件已修改
- [ ] 后端服务可以正常启动
- [ ] 数据库表已创建
- [ ] 初始数据已插入
- [ ] 登录功能测试通过
- [ ] 前端页面可以正常访问

完成以上检查后，数据库迁移就成功了！