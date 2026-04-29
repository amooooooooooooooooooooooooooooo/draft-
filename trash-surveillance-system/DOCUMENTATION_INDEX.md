# 📚 Trash Surveillance System - 文档索引

## 📖 主要文档

| 文档 | 描述 | 对象 |
|------|------|------|
| [README.md](README.md) | 完整项目文档 | 所有人 |
| [QUICK_START_GUIDE.md](QUICK_START_GUIDE.md) | 5分钟快速启动 | 新用户 |
| [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) | 项目完成总结 | 项目经理 |
| [backend/README.md](backend/README.md) | 后端API文档 | 后端开发者 |
| [frontend/README.md](frontend/README.md) | 前端指南 | 前端开发者 |

---

## 🚀 快速链接

### 快速启动
1. 查看 [QUICK_START_GUIDE.md](QUICK_START_GUIDE.md) - 5分钟内完成部署

### 项目概览
- [什么是这个系统?](#系统说明)
- [有哪些功能?](#功能列表)
- [架构是怎样的?](#系统架构)

### 开发指南
- [后端开发](backend/README.md)
- [前端开发](frontend/README.md)
- [API 参考](#api-文档)

### 部署
- [环境配置](#配置指南)
- [初始化脚本](#初始化)

---

## 📋 系统说明

### 是什么?
垃圾监控系统是一个网络应用，用于：
- 自动检测和记录不正确处理的垃圾
- 为清洁工作人员提供标记界面
- 为部门经理提供数据分析功能

### 为什么需要?
- 减少垃圾分类的人工检查工作
- 可视化垃圾处理的问题
- 支持数据驱动的决策

### 如何工作?
```
摄像头拍照 → 上传到网站 → 清洁员标记 → 经理分析 → 生成报告
```

---

## ✨ 功能列表

### 清洁人员功能
- ✅ 登录/注销
- ✅ 按日期浏览照片
- ✅ 标记问题照片
- ✅ 查看自己的标记历史
- ✅ 输入详细的问题说明

### 经理功能
- ✅ 包含所有清洁人员功能
- ✅ 查看统计仪表板
- ✅ 分析趋势图表
- ✅ 查看所有标记历史
- ✅ 导出 CSV 报告
- ✅ 自定义时间范围查询

---

## 🏗️ 系统架构

```
前端 (React)          后端 (Express)        数据库 (PostgreSQL)
├── 登录页            ├── 认证模块          ├── 用户表
├── 照片浏览器  ←→   ├── 照片管理  ←→      ├── 照片表
├── 标记管理          ├── 标记系统          └── 标记表
└── 分析仪表板        └── 分析引擎
```

---

## 📁 文件结构

```
trash-surveillance-system/
│
├── 📄 README.md                    # 总体文档
├── 📄 QUICK_START_GUIDE.md        # 快速启动
├── 📄 PROJECT_SUMMARY.md          # 项目总结
├── 📄 DOCUMENTATION_INDEX.md      # 本文件
│
├── 📁 backend/                     # 后端服务
│   ├── src/
│   │   ├── controllers/           # 业务逻辑
│   │   ├── models/               # 数据模型
│   │   ├── routes/               # API路由
│   │   ├── middleware/           # 中间件
│   │   ├── config/               # 配置
│   │   └── server.js             # 主服务器
│   ├── uploads/                  # 照片存储
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── 📁 frontend/                    # 前端应用
│   ├── src/
│   │   ├── components/           # UI组件
│   │   ├── pages/                # 页面
│   │   ├── services/             # API服务
│   │   ├── context/              # 状态管理
│   │   ├── styles/               # CSS样式
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── 📜 init.sh                      # Linux/Mac初始化
├── 📜 init.bat                     # Windows初始化
└── .gitignore
```

---

## 🔧 配置指南

### 后端配置 (.env)
```env
# 数据库连接
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=trash_surveillance

# 服务器
PORT=5000
NODE_ENV=development

# JWT认证
JWT_SECRET=your-secret-key-here
```

### 前端配置 (.env)
```env
# API服务器
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🚀 初始化

### 自动初始化 (推荐)
```bash
# Linux/Mac
bash init.sh

# Windows
init.bat
```

### 手动初始化
```bash
# 后端
cd backend
npm install
cp .env.example .env
# 编辑 .env 并配置数据库

# 前端
cd ../frontend
npm install
cp .env.example .env

# 返回根目录
cd ..
```

---

## 📱 API 文档

### 基础 URL
```
http://localhost:5000/api
```

### 认证端点
| 方法 | 路由 | 说明 |
|------|------|------|
| POST | /auth/login | 用户登录 |
| POST | /auth/register | 用户注册 |
| GET | /auth/me | 获取当前用户 |

### 照片端点
| 方法 | 路由 | 说明 |
|------|------|------|
| POST | /photos/upload | 上传照片 |
| GET | /photos/all | 获取所有照片 |
| GET | /photos/by-date | 按日期范围获取 |
| GET | /photos/:id | 获取单张照片 |
| DELETE | /photos/:id | 删除照片 |

### 标记端点
| 方法 | 路由 | 说明 |
|------|------|------|
| POST | /flags | 创建标记 |
| GET | /flags/all | 获取所有标记 |
| GET | /flags/my-flags | 获取我的标记 |
| GET | /flags/by-date | 按日期范围获取 |
| PUT | /flags/:id | 更新标记 |
| DELETE | /flags/:id | 删除标记 |

### 分析端点 (仅经理)
| 方法 | 路由 | 说明 |
|------|------|------|
| GET | /analytics/summary | 统计摘要 |
| GET | /analytics/daily-stats | 每日统计 |
| GET | /analytics/trend | 趋势数据 |
| GET | /analytics/history | 历史记录 |
| GET | /analytics/export | 导出 CSV |

---

## 🎯 使用场景

### 场景 1: 清洁人员
1. **登录** - 使用凭证登录系统
2. **浏览照片** - 选择日期查看当天照片
3. **标记问题** - 点击照片并选择问题类型
4. **查看历史** - 查看自己标记的所有问题

### 场景 2: 经理
1. **登录** - 使用经理账户登录
2. **查看仪表板** - 查看今日的统计数据
3. **分析趋势** - 查看30天内的趋势图表
4. **导出报告** - 将数据导出为 CSV 格式
5. **制定决策** - 基于数据制定改进措施

---

## 🔐 安全特性

- ✅ JWT Token 认证
- ✅ 密码加密 (bcryptjs)
- ✅ 基于角色的访问控制
- ✅ SQL 注入防护
- ✅ 文件上传验证
- ✅ CORS 配置

---

## 📊 数据库表

### Users 表
```
id | username | password | email | role | created_at
```

### Photos 表
```
id | image_url | upload_date | photo_date | location_id | file_name | created_at
```

### Flags 表
```
id | photo_id | user_id | flag_date | reason | notes | status | created_at
```

---

## 🛠️ 常见命令

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产模式
npm start

# 构建前端
npm run build

# 初始化项目
bash init.sh        # Linux/Mac
init.bat           # Windows

# 连接数据库
psql -U postgres -d trash_surveillance

# 查看后端日志
cat logs/error.log
```

---

## 📞 获取帮助

### 文档
- 项目 README: [README.md](README.md)
- 快速指南: [QUICK_START_GUIDE.md](QUICK_START_GUIDE.md)
- 后端文档: [backend/README.md](backend/README.md)
- 前端文档: [frontend/README.md](frontend/README.md)

### 调试
1. 检查后端日志
2. 打开浏览器开发者工具 (F12)
3. 查看 Console 标签中的错误信息
4. 检查 Network 标签中的 API 请求

### 常见问题

**Q: 如何重置所有数据?**
A: 删除 PostgreSQL 数据库，重新创建并重启应用。

**Q: 如何添加新的标记原因?**
A: 编辑 `frontend/src/pages/PhotoBrowser.jsx` 中的 select 选项。

**Q: 如何更改密码加密强度?**
A: 编辑 `backend/src/controllers/authController.js` 中的 bcrypt rounds。

**Q: 如何扩展系统支持多个摄像头?**
A: 在 `photos` 表中添加 `camera_id` 字段，并修改上传逻辑。

---

## 📈 性能优化建议

1. **数据库索引** - 在常用查询字段上添加索引
2. **照片压缩** - 上传前压缩较大的照片
3. **分页查询** - 使用分页而不是一次性加载所有数据
4. **缓存** - 实施 Redis 缓存以加快响应
5. **CDN** - 使用 CDN 来分发照片文件

---

## 🔄 工作流程图

```
┌─────────────┐
│  用户登录   │
└──────┬──────┘
       │
       ▼
┌─────────────────────┐
│  认证&获取Token     │
└──────┬──────────────┘
       │
       ├─────────────────────────┬──────────────────────┐
       │                         │                      │
       ▼                         ▼                      ▼
   清洁员视图              标记问题                 经理视图
   ├─ 浏览照片         ├─ 选择原因            ├─ 查看统计
   ├─ 按日期筛选       ├─ 输入备注            ├─ 查看趋势
   ├─ 查看详情         └─ 提交标记            ├─ 导出数据
   └─ 查看我的标记                           └─ 制定决策
```

---

## 📝 更新日志

### 版本 1.0.0 (2026-04-29)
- ✅ 完整的后端 API
- ✅ 完整的前端界面
- ✅ 数据库设计和实现
- ✅ 认证系统
- ✅ 分析功能
- ✅ 详细文档

---

## 📜 授权

MIT License © 2026

---

**最后更新**: 2026 年 4 月 29 日  
**维护者**: 垃圾监控系统团队  
**版本**: 1.0.0
