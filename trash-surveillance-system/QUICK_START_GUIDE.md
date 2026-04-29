# 🗑️ 垃圾监控系统 - 快速参考指南

## 系统架构

```
┌─────────────────┐         ┌──────────────────┐
│   摄像头        │ ──────> │  后端服务器      │
│ (自动拍照)      │  上传   │  (Express.js)    │
└─────────────────┘         └──────────────────┘
                                      │
                                      ▼
                            ┌──────────────────┐
                            │   PostgreSQL DB  │
                            │   (数据存储)     │
                            └──────────────────┘
                                      │
        ┌─────────────────────────────┴─────────────────────────────┐
        │                                                            │
        ▼                                                            ▼
┌──────────────────┐                                   ┌──────────────────┐
│  前端应用        │                                   │  经理仪表板      │
│ (React.js)       │                                   │  (React.js)      │
├──────────────────┤                                   ├──────────────────┤
│ 清洁人员界面     │                                   │  额外功能：      │
│ - 照片浏览       │                                   │  - 分析图表      │
│ - 问题标记       │                                   │  - 数据导出      │
│ - 标记查看       │                                   │  - 趋势分析      │
└──────────────────┘                                   └──────────────────┘
```

## 快速启动 (5 分钟)

### 前置条件
```bash
# 检查 Node.js
node --version  # 需要 16.x 或更高版本

# 检查 npm
npm --version

# 安装 PostgreSQL
# Windows: https://www.postgresql.org/download/windows/
# Mac: brew install postgresql
# Linux: sudo apt-get install postgresql
```

### 步骤 1: 启动 PostgreSQL
```bash
# Windows
net start postgresql-x64-15

# Mac
brew services start postgresql

# Linux
sudo service postgresql start
```

### 步骤 2: 创建数据库
```bash
# 连接 PostgreSQL
psql -U postgres

# 在 psql 中创建数据库
CREATE DATABASE trash_surveillance;

# 退出
\q
```

### 步骤 3: 配置后端
```bash
cd backend

# 复制环境配置
cp .env.example .env

# 编辑 .env 文件
# 确保这些值正确：
# DB_HOST=localhost
# DB_PORT=5432
# DB_USER=postgres
# DB_PASSWORD=<你的密码>
# DB_NAME=trash_surveillance
# JWT_SECRET=your_secret_key_here

# 安装依赖
npm install

# 启动服务器
npm run dev
```

### 步骤 4: 启动前端 (新终端)
```bash
cd frontend

npm install

npm start
```

### 步骤 5: 打开浏览器
```
http://localhost:3000
```

## 默认测试账户

创建测试用户进行演示（使用 API 或注册页面）：

**清洁人员**
- 用户名: `cleaner1`
- 密码: `password123`
- 邮箱: `cleaner@example.com`
- 角色: 0 (清洁员)

**经理**
- 用户名: `manager1`
- 密码: `password123`
- 邮箱: `manager@example.com`
- 角色: 1 (经理)

## 核心功能流程

### 清洁人员工作流
```
登录 → 选择日期 → 浏览照片 → 查看详情 → 标记问题 → 提交
```

### 经理工作流
```
登录 → 查看仪表板 → 分析数据 → 查看历史 → 导出报告
```

## API 端点快速参考

### 认证
```bash
# 登录
POST /api/auth/login
Content-Type: application/json

{
  "username": "user1",
  "password": "pass123"
}

# 响应包含 token
{
  "token": "eyJhbGc...",
  "user": { "id": 1, "username": "user1", "role": 0 }
}
```

### 照片
```bash
# 上传照片
POST /api/photos/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

form-data:
  image: <file>
  photoDate: 2024-04-29T10:30:00

# 获取照片
GET /api/photos/all?limit=20&offset=0
Authorization: Bearer <token>

# 按日期获取
GET /api/photos/by-date?startDate=2024-04-01&endDate=2024-04-30
Authorization: Bearer <token>
```

### 标记
```bash
# 创建标记
POST /api/flags
Authorization: Bearer <token>
Content-Type: application/json

{
  "photoId": 1,
  "reason": "mixed_waste",
  "notes": "Contains recyclables mixed with general waste"
}

# 获取我的标记
GET /api/flags/my-flags
Authorization: Bearer <token>

# 获取所有标记 (仅经理)
GET /api/flags/all
Authorization: Bearer <token>
```

### 分析 (仅经理)
```bash
# 获取统计摘要
GET /api/analytics/summary
Authorization: Bearer <token>

# 获取趋势数据
GET /api/analytics/trend?days=30
Authorization: Bearer <token>

# 导出报告
GET /api/analytics/export
Authorization: Bearer <token>

# 下载 CSV 文件
```

## 标记原因预设

```javascript
const reasons = [
  "mixed_waste",      // 混合垃圾
  "wrong_bin",        // 错误的回收箱
  "overflowing",      // 溢出
  "other"             // 其他
];
```

## 故障排查

### 问题 1: PostgreSQL 连接错误
```
错误: connect ECONNREFUSED 127.0.0.1:5432

解决方案:
1. 确保 PostgreSQL 已启动
2. 检查 .env 中的 DB_HOST, DB_PORT
3. 验证数据库和用户存在
```

### 问题 2: JWT Token 过期
```
错误: 401 Token is not valid

解决方案:
1. 重新登录
2. localStorage 中的 token 会自动刷新
```

### 问题 3: 文件未上传
```
错误: 413 Payload Too Large

解决方案:
1. 检查文件大小 (限制 5MB)
2. 支持的格式: JPEG, PNG, GIF, WebP
```

### 问题 4: 前端无法连接到后端
```
错误: CORS error

解决方案:
1. 确保后端正在运行 (http://localhost:5000)
2. 检查 frontend/.env 中的 REACT_APP_API_URL
```

## 环境变量配置

### 后端 (.env)
```env
# 数据库
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=trash_surveillance

# 服务器
PORT=5000
NODE_ENV=development

# 认证
JWT_SECRET=your_jwt_secret_key_should_be_long_and_random

# 文件上传
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
```

### 前端 (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 生产部署检查表

- [ ] 更改 JWT_SECRET 为强随机密钥
- [ ] 配置产品级 PostgreSQL 数据库
- [ ] 启用 HTTPS
- [ ] 设置 CORS 白名单
- [ ] 配置文件存储 (云存储或 CDN)
- [ ] 设置数据库备份
- [ ] 启用日志记录和监控
- [ ] 配置速率限制
- [ ] 实施数据验证和清理
- [ ] 进行安全审计

## 特性亮点

✅ **完整的 JWT 认证**
✅ **基于角色的访问控制**
✅ **实时数据展示**
✅ **响应式移动设计**
✅ **数据导出功能**
✅ **验证的图表分析**
✅ **安全的文件上传**
✅ **数据库数据完整性**

## 支持的浏览器

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 移动适配

- iOS Safari 14+
- Android Chrome 90+
- Firefox Android 88+

## 性能指标

- 首屏加载: < 3 秒
- API 响应: < 500ms
- 图表渲染: < 1 秒
- 文件上传: < 10 秒 (5MB)

## 常用命令汇总

```bash
# 开发
npm run dev           # 启动后端（带热重载）
npm start             # 启动前端

# 生产
npm start             # 启动后端
npm run build         # 构建前端

# 数据库
psql -U postgres -d trash_surveillance  # 连接数据库
\dt                                      # 列出所有表
\q                                       # 退出

# 项目初始化
bash init.sh          # Linux/Mac
init.bat             # Windows
```

## 获取帮助

1. 查看各项目 README.md
2. 检查后端 logs 了解错误
3. 打开浏览器开发者工具 (F12) 查看前端错误
4. 查看数据库连接配置

---

**版本**: 1.0.0  
**最后更新**: 2026 年 4 月 29 日  
**文档语言**: 简体中文
