# 学生综合评价加分在线申请和审核系统

## 项目概述
这是一个完整的学生综合评价加分在线申请和审核系统，包含前端、后端、数据库和部署配置。

## 技术栈
- **前端**: Vue.js 3 + Vite + Pinia + Vue Router + Axios + Element Plus
- **后端**: Spring Boot 3 + Java 17 + Spring Security + JWT
- **数据库**: MySQL 8.0
- **文件存储**: MinIO
- **部署**: Docker Compose + Nginx

## 功能特性
1. 用户认证系统
2. 学生申请提交界面（支持文件上传）
3. 管理员审核界面
4. 竞赛管理系统
5. 排行榜展示
6. 响应式设计

## 项目结构
```
├── frontend/          # Vue.js 前端应用
├── backend/           # Spring Boot 后端应用
├── database/          # 数据库脚本和配置
├── docker/            # Docker 配置文件
├── nginx/             # Nginx 配置
└── docker-compose.yml # 容器编排配置
```

## 快速开始
1. 克隆项目
2. 运行 `docker-compose up -d`
3. 访问 http://localhost 查看应用

## 数据库设计
系统包含以下核心表：
- users: 用户信息
- competitions: 竞赛信息
- applications: 申请记录
- reviews: 审核记录
- files: 文件存储记录

## API 接口
详细的 API 文档请参考 backend/API.md

## 部署说明
详细的部署说明请参考 DEPLOYMENT.md