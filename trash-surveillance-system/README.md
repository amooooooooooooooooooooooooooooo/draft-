# 🗑️ Trash Surveillance System

一个完整的垃圾监控系统，用于检测和报告不正确处理的垃圾。该系统为清洁人员和部门经理提供了分离的用户界面。

## 📋 系统概述

### 功能
- **自动拍照**: 摄像头在检测到大垃圾袋被扔进垃圾桶时自动拍照
- **照片分类**: 所有照片按拍照日期分类存储在网站上
- **清洁人员界面**: 清洁人员可以浏览照片并标记不正确处理的垃圾
- **经理仪表板**: 部门经理可以查看所有报告、统计数据和趋势分析
- **数据分析**: 生成统计图表以支持更明智的决策

### 用户角色
- **清洁人员** (Role: 0)
  - 浏览所有照片
  - 按日期筛选
  - 标记问题照片
  - 查看自己的标记

- **部门经理** (Role: 1)
  - 包含清洁人员的所有功能
  - 访问分析仪表板
  - 查看趋势图表
  - 导出历史报告

## 🏗️ 项目结构

```
trash-surveillance-system/
├── backend/          # Node.js + Express 后端
│   ├── src/
│   │   ├── config/   # 数据库配置
│   │   ├── controllers/  # 业务逻辑
│   │   ├── middleware/   # 认证中间件
│   │   ├── models/   # 数据库模型
│   │   ├── routes/   # API 路由
│   │   └── server.js # 主服务器文件
│   ├── uploads/      # 照片存储目录
│   ├── package.json
│   └── README.md
│
├── frontend/         # React 前端应用
│   ├── public/
│   ├── src/
│   │   ├── components/   # React 组件
│   │   ├── pages/    # 页面组件
│   │   ├── services/ # API 服务
│   │   ├── context/  # React Context
│   │   ├── styles/   # CSS 样式
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   └── README.md
│
└── README.md         # 本文件
```

## 🚀 快速开始

### 预置要求
- Node.js 16+
- npm 或 yarn
- PostgreSQL 12+
- Git

### 后端设置

1. 进入后端目录
```bash
cd backend
```

2. 安装依赖
```bash
npm install
```

3. 配置数据库
```bash
# 复制环境配置
cp .env.example .env

# 编辑 .env 文件，填入你的数据库信息
# DB_HOST=localhost
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_NAME=trash_surveillance
# JWT_SECRET=your_jwt_secret
```

4. 创建数据库
```sql
CREATE DATABASE trash_surveillance;
```

5. 运行服务器
```bash
# 开发模式（需要安装 nodemon）
npm run dev

# 生产模式
npm start
```

服务器将在 `http://localhost:5000` 运行

### 前端设置

1. 进入前端目录
```bash
cd frontend
```

2. 安装依赖
```bash
npm install
```

3. 运行应用
```bash
npm start
```

应用将在 `http://localhost:3000` 打开

## 🔌 API 端点

### 认证
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/register` - 注册用户
- `GET /api/auth/me` - 获取当前用户

### 照片 (需要认证)
- `POST /api/photos/upload` - 上传照片
- `GET /api/photos/all` - 获取所有照片
- `GET /api/photos/by-date` - 按日期范围获取
- `GET /api/photos/:id` - 获取单张照片
- `DELETE /api/photos/:id` - 删除照片

### 标记 (需要认证)
- `POST /api/flags` - 创建标记
- `GET /api/flags/all` - 获取所有标记
- `GET /api/flags/my-flags` - 获取我的标记
- `GET /api/flags/by-date` - 按日期范围获取
- `PUT /api/flags/:id` - 更新标记
- `DELETE /api/flags/:id` - 删除标记

### 分析 (需要认证 + 经理角色)
- `GET /api/analytics/summary` - 获取统计摘要
- `GET /api/analytics/daily-stats` - 获取每日统计
- `GET /api/analytics/trend` - 获取趋势数据
- `GET /api/analytics/history` - 获取历史记录
- `GET /api/analytics/export` - 导出 CSV 报告

## 📊 数据库设计

### Users 表
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  role INTEGER DEFAULT 0,  -- 0: cleaner, 1: manager
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Photos 表
```sql
CREATE TABLE photos (
  id SERIAL PRIMARY KEY,
  image_url VARCHAR(500) NOT NULL,
  upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  photo_date TIMESTAMP NOT NULL,
  location_id VARCHAR(100),
  file_name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Flags 表
```sql
CREATE TABLE flags (
  id SERIAL PRIMARY KEY,
  photo_id INTEGER NOT NULL REFERENCES photos(id),
  user_id INTEGER NOT NULL REFERENCES users(id),
  flag_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  reason VARCHAR(255),
  notes TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔐 认证

系统使用 JWT (JSON Web Tokens) 进行认证：

1. 用户登录后获得 JWT Token
2. Token 存储在浏览器的 LocalStorage 中
3. 每个 API 请求都在 Authorization 头中包含 Token
4. 服务器验证 Token 的有效性
5. Token 过期后，用户需要重新登录

## 🎨 UI 特性

- 响应式设计（支持桌面和移动设备）
- 直观的日期选择器
- 照片网格视图
- 趋势图表（使用 Chart.js）
- 分页支持
- 实时数据更新

## 🛠️ 开发指南

### 添加新的 API 端点

1. 在 `backend/src/models/` 中创建或更新模型
2. 在 `backend/src/controllers/` 中创建控制器
3. 在 `backend/src/routes/` 中创建或更新路由
4. 在前端 `src/services/api.js` 中添加调用

### 添加新页面

1. 在 `frontend/src/pages/` 中创建新的 React 组件
2. 在 `frontend/src/App.jsx` 中添加路由
3. 在 `frontend/src/styles/` 中添加对应的 CSS 文件

## 📝 测试用户

创建测试用户进行演示：

```bash
# 清洁人员账户
POST /api/auth/register
{
  "username": "cleaner1",
  "password": "password123",
  "email": "cleaner@example.com",
  "role": 0
}

# 经理账户
POST /api/auth/register
{
  "username": "manager1",
  "password": "password123",
  "email": "manager@example.com",
  "role": 1
}
```

## 🐳 Docker 部署 (可选)

创建 Dockerfile：

```dockerfile
# Backend
FROM node:16-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm install
COPY backend/src ./src
CMD ["npm", "start"]

# Frontend
FROM node:16-alpine as build
WORKDIR /app
COPY frontend/package*.json ./
RUN npm install
COPY frontend ./
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
```

## 🤝 贡献

欢迎提交问题和请求！

## 📄 许可证

MIT License

## 📧 联系方式

如有问题，请联系项目维护者。

---

**开发者**: 垃圾监控系统团队
**最后更新**: 2026年4月29日
