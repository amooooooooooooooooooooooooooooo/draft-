# Trash Surveillance System - Frontend

React前端应用

## 安装依赖

```bash
npm install
```

## 环境配置

创建 `.env` 文件（可选，使用默认值时不需要）：

```
REACT_APP_API_URL=http://localhost:5000/api
```

## 运行应用

### 开发模式
```bash
npm start
```

应用将在 [http://localhost:3000](http://localhost:3000) 打开

### 生产构建
```bash
npm run build
```

## 项目结构

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.js
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── PhotoBrowser.jsx
│   │   ├── MyFlags.jsx
│   │   └── Dashboard.jsx
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   ├── Login.css
│   │   ├── Navbar.css
│   │   ├── PhotoBrowser.css
│   │   ├── MyFlags.css
│   │   └── Dashboard.css
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── package.json
└── .env
```

## 功能说明

### 清洁人员界面
- 📸 **照片浏览**: 按日期查看所有上传的照片
- 🚩 **标记问题**: 标记不正确处理的垃圾
- 📋 **我的标记**: 查看自己提交的标记

### 经理界面（包含上述所有功能 +）
- 📊 **分析仪表板**: 查看统计数据和趋势图表
- 📈 **趋势分析**: 照片数量和标记率的时间趋势
- 📁 **历史记录**: 所有被标记的事件列表
- 💾 **导出报告**: 将数据导出为 CSV 格式

## 用户认证

- 支持用户登录
- JWT Token 基于认证
- 角色权限控制（清洁员 vs 经理）

## 技术栈

- React 18
- React Router
- Axios (HTTP 客户端)
- Chart.js (数据可视化)
- CSS3 (样式)

## 开发提示

- 所有 API 请求需要有效的 JWT Token
- Token 存储在 localStorage 中
- 如果 Token 过期，用户将被重定向到登录页面
