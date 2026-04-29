# Trash Surveillance System - Backend

API 服务器配置和运行说明

## 安装依赖

```bash
npm install
```

## 配置环境

复制 `.env.example` 到 `.env` 并填入你的数据库信息：

```bash
cp .env.example .env
```

编辑 `.env` 文件，设置以下内容：
- `DB_HOST`: PostgreSQL 主机
- `DB_USER`: 数据库用户
- `DB_PASSWORD`: 数据库密码
- `DB_NAME`: 数据库名称
- `JWT_SECRET`: JWT 密钥

## 创建数据库

使用 PostgreSQL 创建数据库：

```sql
CREATE DATABASE trash_surveillance;
```

## 运行服务器

### 开发模式
```bash
npm run dev
```

### 生产模式
```bash
npm start
```

## API 端点

### 认证
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/register` - 注册用户
- `GET /api/auth/me` - 获取当前用户信息

### 照片
- `POST /api/photos/upload` - 上传照片
- `GET /api/photos/all` - 获取所有照片
- `GET /api/photos/by-date` - 按日期获取照片
- `GET /api/photos/:id` - 获取单张照片
- `DELETE /api/photos/:id` - 删除照片

### 标记
- `POST /api/flags` - 创建标记
- `GET /api/flags/all` - 获取所有标记
- `GET /api/flags/my-flags` - 获取我的标记
- `GET /api/flags/by-date` - 按日期获取标记
- `PUT /api/flags/:id` - 更新标记
- `DELETE /api/flags/:id` - 删除标记

### 分析 (仅经理)
- `GET /api/analytics/summary` - 获取统计摘要
- `GET /api/analytics/daily-stats` - 获取每日统计
- `GET /api/analytics/trend` - 获取趋势数据
- `GET /api/analytics/history` - 获取历史记录
- `GET /api/analytics/export` - 导出报告

## 项目结构

```
backend/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── photoController.js
│   │   ├── flagController.js
│   │   └── analyticsController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Photo.js
│   │   └── Flag.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── photos.js
│   │   ├── flags.js
│   │   └── analytics.js
│   └── server.js
├── uploads/
├── package.json
└── .env
```
