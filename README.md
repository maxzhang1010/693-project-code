# 文章管理系统

现代化的文章管理平台，基于 Next.js 16 + SQLite + Tailwind CSS 构建，提供完整的用户认证和文章管理功能。

## 特性

- 👤 **用户认证系统** - 完整的登录/登出功能，基于会话的认证机制
- 📝 **文章管理** - 文章的创建、编辑、删除和查看功能
- 🔒 **权限控制** - 只有文章作者可以修改或删除自己的文章
- 🗂️ **智能排序** - 支持按创建时间和更新时间进行升序/降序排序
- 🎨 **优雅界面** - 使用 Tailwind CSS 构建的现代化响应式界面
- ⚡ **高性能** - 基于 Next.js 16 和 React 19，享受极致性能
- 📱 **响应式设计** - 完美适配各种设备尺寸
- 💾 **SQLite 数据库** - 轻量级数据库，无需额外配置
- 🔐 **安全认证** - 使用 bcrypt 加密密码，HTTP-only cookie 会话管理

## 技术栈

### 核心框架
- **Next.js 16.1.6** - React 框架，支持 App Router
- **React 19.2.3** - 用户界面库
- **TypeScript 5** - 类型安全的 JavaScript 超集

### 数据库
- **better-sqlite3** - SQLite 数据库驱动
- **SQLite** - 轻量级关系型数据库

### 认证和安全
- **bcrypt** - 密码哈希加密
- **HTTP-only Cookies** - 安全的会话管理

### 样式和UI
- **Tailwind CSS 4** - 实用优先的 CSS 框架
- **Lucide React** - 精美的图标库

### 内容渲染
- **MDX** - 支持 JSX 的 Markdown 格式
- **react-markdown** - Markdown 渲染器
- **remark-gfm** - GitHub Flavored Markdown 支持

### 开发工具
- **ESLint 9** - 代码检查工具
- **PostCSS** - CSS 转换工具

## 项目结构

```
693-project-code/
├── app/                          # Next.js App Router
│   ├── api/                      # API 路由
│   │   ├── auth/                 # 认证相关 API
│   │   │   ├── login/route.ts    # 登录接口
│   │   │   ├── logout/route.ts   # 登出接口
│   │   │   └── me/route.ts       # 获取当前用户接口
│   │   └── posts/                # 文章管理 API
│   │       ├── route.ts          # 文章列表和创建接口
│   │       └── [id]/route.ts     # 单个文章操作接口
│   ├── login/                    # 登录页面
│   │   └── page.tsx
│   ├── posts/                    # 文章管理页面
│   │   ├── page.tsx              # 文章列表页（支持排序）
│   │   ├── new/page.tsx          # 创建文章页
│   │   └── [id]/                 # 单个文章操作
│   │       ├── page.tsx          # 文章详情页
│   │       ├── edit/page.tsx     # 编辑文章页
│   │       └── DeleteButton.tsx  # 删除按钮组件
│   ├── page.tsx                  # 首页
│   ├── layout.tsx                # 根布局
│   └── globals.css               # 全局样式
├── components/                   # React 组件
│   ├── layout/                   # 布局组件
│   │   └── Header.tsx           # 头部导航（包含用户状态）
│   ├── MDXRenderer.tsx          # MDX 内容渲染器
│   └── ThemeProvider.tsx        # 主题提供器
├── lib/                          # 核心工具库
│   ├── db.ts                    # 数据库连接和操作（SQLite）
│   ├── auth.ts                  # 认证工具函数
│   ├── posts.ts                 # 文章服务函数
│   ├── mdx.ts                   # MDX 处理工具
│   └── utils.ts                 # 通用工具函数
├── data/                        # 数据库文件目录
│   └── app.db                   # SQLite 数据库文件
├── middleware.ts                # 中间件（已迁移到 proxy.ts）
├── proxy.ts                     # 代理中间件（路由保护）
├── public/                      # 静态资源
├── next.config.ts              # Next.js 配置
├── postcss.config.mjs          # PostCSS 配置
├── tsconfig.json               # TypeScript 配置
├── package.json                # 项目依赖
└── README.md                   # 项目说明文档
```

## 快速开始

### 环境要求

- Node.js 20 或更高版本
- pnpm 10 或更高版本

### 安装

```bash
# 克隆项目
git clone
cd 693-project-code

# 安装依赖
pnpm install
```

### 初始化数据库

项目首次启动时会自动创建 SQLite 数据库和默认用户：
- 数据库文件：`data/app.db`
- 默认管理员账户：`admin` / `111111`

### 开发

```bash
# 启动开发服务器
pnpm dev
```

访问 http://localhost:3000 查看应用。

### 构建和部署

```bash
# 创建生产构建
pnpm build

# 启动生产服务器
pnpm start
```

## 默认账户

项目包含一个默认的管理员账户：
- **用户名**: `admin`
- **密码**: `111111`

首次登录后建议修改密码。


## 页面说明

### 登录页面 (`/login`)

用户登录页面，支持重定向功能。

**功能：**
- 用户名和密码输入
- 表单验证
- 错误提示
- 自动重定向到原请求页面

### 文章列表页 (`/posts`)

展示所有文章的列表页面，支持多种排序方式。

**功能：**
- 文章卡片展示（标题、作者、创建时间、更新时间）
- 智能排序选择器（按创建时间/更新时间，升序/降序）
- 文章内容预览（MDX 渲染）
- 查看和编辑按钮
- 创建新文章按钮

### 创建文章页 (`/posts/new`)

创建新文章的页面，需要用户登录。

**功能：**
- 标题和内容输入
- MDX 编辑器支持
- 表单验证
- 权限检查（需要登录）

### 文章详情页 (`/posts/[id]`)

展示单篇文章的完整内容。

**功能：**
- 文章标题和完整内容
- 作者信息和时间戳
- 编辑和删除按钮（仅作者可见）
- MDX 内容渲染

### 编辑文章页 (`/posts/[id]/edit`)

编辑已有文章的页面，需要登录且是文章作者。

**功能：**
- 预填充的文章数据
- MDX 编辑器
- 表单验证
- 权限检查（需要登录且是作者）

## 组件说明

### Header (`components/layout/Header.tsx`)

顶部导航栏组件，包含用户状态管理：

- Logo 和品牌名称
- 导航菜单（首页、文章管理）
- 用户状态显示（登录/登出）
- 移动端响应式菜单
- 粘性定位和毛玻璃效果

### MDXRenderer (`components/MDXRenderer.tsx`)

MDX 内容渲染器组件，支持预览模式：

- 完整的 MDX 内容渲染
- 预览模式（限制内容长度）
- 代码语法高亮
- 支持 GitHub Flavored Markdown
- 响应式设计

### DeleteButton (`app/posts/[id]/DeleteButton.tsx`)

文章删除按钮组件，包含确认对话框：

- 删除确认对话框
- 权限检查（仅作者可见）
- API 调用和状态管理
- 成功/错误反馈

### ThemeProvider (`components/ThemeProvider.tsx`)

主题提供器组件，支持暗色/亮色模式：

- 主题状态管理
- 系统主题检测
- 主题切换功能
- 本地存储持久化

## API 文档

### 认证 API

#### `POST /api/auth/login`
用户登录接口。

**请求体：**
```json
{
  "username": "admin",
  "password": "111111"
}
```

**响应：**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "admin"
  }
}
```
设置 HTTP-only cookie: `session`

#### `POST /api/auth/logout`
用户登出接口。

**响应：**
```json
{
  "success": true
}
```
清除 cookie: `session`

#### `GET /api/auth/me`
获取当前用户信息。

**响应：**
```json
{
  "user": {
    "id": 1,
    "username": "admin"
  }
}
```
或未登录时：
```json
{
  "user": null
}
```

### 文章管理 API

#### `GET /api/posts`
获取文章列表，支持排序。

**查询参数：**
- `sortBy`: `created_at` 或 `updated_at` (默认: `created_at`)
- `order`: `DESC` 或 `ASC` (默认: `DESC`)

**示例：**
```bash
GET /api/posts?sortBy=updated_at&order=DESC
```

**响应：**
```json
{
  "posts": [
    {
      "id": 1,
      "title": "文章标题",
      "content": "文章内容...",
      "author_id": 1,
      "author_name": "admin",
      "created_at": "2026-02-12T10:30:00.000Z",
      "updated_at": "2026-02-12T10:30:00.000Z"
    }
  ]
}
```

#### `POST /api/posts`
创建新文章（需要登录）。

**请求体：**
```json
{
  "title": "新文章标题",
  "content": "文章内容..."
}
```

**响应：**
```json
{
  "success": true,
  "post": {
    "id": 2,
    "title": "新文章标题",
    "content": "文章内容...",
    "author_id": 1,
    "author_name": "admin",
    "created_at": "2026-02-12T11:00:00.000Z",
    "updated_at": "2026-02-12T11:00:00.000Z"
  }
}
```

#### `GET /api/posts/[id]`
获取单个文章详情。

**响应：**
```json
{
  "post": {
    "id": 1,
    "title": "文章标题",
    "content": "文章内容...",
    "author_id": 1,
    "author_name": "admin",
    "created_at": "2026-02-12T10:30:00.000Z",
    "updated_at": "2026-02-12T10:30:00.000Z"
  }
}
```

#### `PUT /api/posts/[id]`
更新文章（需要登录且是作者）。

**请求体：**
```json
{
  "title": "更新后的标题",
  "content": "更新后的内容..."
}
```

**响应：**
```json
{
  "success": true,
  "post": {
    "id": 1,
    "title": "更新后的标题",
    "content": "更新后的内容...",
    "author_id": 1,
    "author_name": "admin",
    "created_at": "2026-02-12T10:30:00.000Z",
    "updated_at": "2026-02-12T11:30:00.000Z"
  }
}
```

#### `DELETE /api/posts/[id]`
删除文章（需要登录且是作者）。

**响应：**
```json
{
  "success": true
}
```

## 数据库设计

### 用户表 (users)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER PRIMARY KEY AUTOINCREMENT | 用户ID |
| username | TEXT UNIQUE NOT NULL | 用户名 |
| password | TEXT NOT NULL | 密码哈希 |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 文章表 (posts)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER PRIMARY KEY AUTOINCREMENT | 文章ID |
| title | TEXT NOT NULL | 文章标题 |
| content | TEXT NOT NULL | 文章内容 |
| author_id | INTEGER NOT NULL | 作者ID（外键） |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 更新时间 |

### 会话表 (sessions)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT PRIMARY KEY | 会话ID |
| user_id | INTEGER NOT NULL | 用户ID（外键） |
| expires_at | DATETIME NOT NULL | 过期时间 |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 创建时间 |

## 安全特性

1. **密码安全**：使用 bcrypt 进行密码哈希
2. **会话管理**：HTTP-only cookie，防止 XSS 攻击
3. **CSRF 防护**：SameSite cookie 策略
4. **权限控制**：文章操作需要登录且是作者
5. **输入验证**：所有 API 接口都有输入验证
6. **错误处理**：统一的错误响应，避免信息泄露

## 开发指南

### 添加新功能

1. 在 `app/` 目录下创建新页面
2. 在 `components/` 目录下创建组件
3. 在 `lib/` 目录下添加工具函数
4. 更新数据库表结构（如果需要）

### 样式开发

使用 Tailwind CSS 实用类：

```tsx
<div className="flex items-center gap-4 p-6 rounded-lg border">
  {/* 内容 */}
</div>
```

### 类型定义

使用 TypeScript 定义组件和函数的类型：

```typescript
interface Post {
  id: number;
  title: string;
  content: string;
  author_id: number;
  author_name: string;
  created_at: string;
  updated_at: string;
}

export default function PostCard({ post }: { post: Post }) {
  // ...
}
```

