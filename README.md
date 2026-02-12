# KnowledgeHub - 现代化知识管理平台

基于 Next.js 16 + MDX + Tailwind CSS 构建的现代化知识管理平台，提供完整的知识存储、搜索、管理和可视化功能。

**双模块设计：**
- **公开知识库** (`/knowledge`) - 基于文件系统的公开知识库，无需登录即可访问
- **私人文章管理** (`/posts`) - 基于数据库的私人文章管理系统，需要登录访问

## 特性

### 公开知识库 (`/knowledge`)
- 📚 **文件优先存储** - 所有公开知识内容以 .mdx 格式存储，便于版本控制和迁移
- 🔍 **全文搜索** - 支持标题、描述、标签和分类的快速搜索
- 📊 **数据可视化** - 直观的仪表盘展示知识库统计信息和标签分布
- 🏷️ **标签和分类** - 灵活的内容组织方式，支持多标签和分类管理
- 🌐 **公开访问** - 无需登录即可浏览所有知识内容

### 私人文章管理 (`/posts`)
- 🔐 **安全认证** - 使用 bcrypt 加密密码，HTTP-only cookie 会话管理
- 📝 **数据库存储** - 私人文章存储在 SQLite 数据库中
- 🔒 **权限控制** - 只有文章作者可以修改或删除自己的文章
- 🗂️ **智能排序** - 支持按创建时间和更新时间进行升序/降序排序

### 通用特性
- 🎨 **优雅界面** - 使用 Tailwind CSS 构建的现代化响应式界面
- ⚡ **高性能** - 基于 Next.js 16 和 React 19，享受极致性能
- 📱 **响应式设计** - 完美适配各种设备尺寸
- 🌓 **深色模式** - 支持系统主题检测和手动切换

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

### 内容渲染和搜索
- **MDX** - 支持 JSX 的 Markdown 格式
- **react-markdown** - Markdown 渲染器
- **remark-gfm** - GitHub Flavored Markdown 支持
- **fuse.js** - 轻量级模糊搜索库
- **gray-matter** - Frontmatter 解析器

### 数据可视化
- **recharts** - React 图表库
- **date-fns** - 现代日期处理库

### 开发工具
- **ESLint 9** - 代码检查工具
- **PostCSS** - CSS 转换工具
- **highlight.js** - 代码语法高亮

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
│   ├── dashboard/                # 数据仪表盘页面
│   │   └── page.tsx
│   ├── knowledge/                # 知识库页面
│   │   ├── page.tsx              # 知识库主页
│   │   ├── [slug]/page.tsx       # 单篇文章详情页
│   │   └── tags/[tag]/page.tsx   # 标签筛选页面
│   ├── login/                    # 登录页面
│   │   └── page.tsx
│   ├── posts/                    # 私人文章管理页面（需要登录）
│   │   ├── page.tsx              # 文章列表页（支持排序）
│   │   ├── new/page.tsx          # 创建文章页
│   │   └── [id]/                 # 单个文章操作
│   │       ├── page.tsx          # 文章详情页
│   │       ├── edit/page.tsx     # 编辑文章页
│   │       └── DeleteButton.tsx  # 删除按钮组件
│   ├── search/                   # 搜索页面
│   │   └── page.tsx
│   ├── page.tsx                  # 首页
│   ├── layout.tsx                # 根布局
│   └── globals.css               # 全局样式
├── components/                   # React 组件
│   ├── dashboard/                # 仪表盘组件
│   │   ├── StatCard.tsx          # 统计卡片组件
│   │   └── PieChart.tsx          # 饼图组件
│   ├── knowledge/                # 知识库组件
│   │   ├── KnowledgeCard.tsx     # 知识卡片组件
│   │   └── KnowledgeFilter.tsx   # 知识过滤器组件
│   ├── layout/                   # 布局组件
│   │   └── Header.tsx           # 头部导航（包含用户状态）
│   ├── ui/                       # UI 组件
│   ├── MDXRenderer.tsx          # MDX 内容渲染器
│   └── ThemeProvider.tsx        # 主题提供器
├── content/                      # 知识内容存储
│   └── knowledge/                # 知识库文章
│       ├── getting-started.mdx   # 快速开始指南
│       ├── best-practices.mdx    # 最佳实践
│       └── advanced-usage.mdx    # 高级用法
├── lib/                          # 核心工具库
│   ├── db.ts                    # 数据库连接和操作（SQLite）
│   ├── auth.ts                  # 认证工具函数
│   ├── posts.ts                 # 私人文章服务函数（数据库存储）
│   ├── files.ts                 # 文件系统操作工具
│   ├── get-knowledge.ts         # 知识库数据获取工具
│   ├── dashboard-stats.ts       # 仪表盘统计工具
│   ├── search.ts                # 搜索功能工具
│   ├── mdx.ts                   # MDX 处理工具
│   └── utils.ts                 # 通用工具函数
├── types/                        # TypeScript 类型定义
│   ├── knowledge.ts             # 知识库相关类型
│   └── dashboard.ts             # 仪表盘相关类型
├── data/                        # 数据库文件目录
│   └── app.db                   # SQLite 数据库文件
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

### 创建知识内容

知识内容以 `.mdx` 格式存储在 `content/knowledge/` 目录下。示例 frontmatter：

```yaml
---
title: "文章标题"
description: "文章描述"
date: "2026-01-30"
tags: ["标签1", "标签2"]
category: "分类"
author: "作者名"
published: true
---
```

创建新文章后，系统会自动识别并渲染。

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

### 首页 (`/`)

知识库的入口页面，展示关键统计信息和最新文章。

**功能：**
- 知识库总览统计（文章数、标签数）
- 最新文章展示
- 核心特性介绍
- 快速导航到主要功能

### 知识库页面 (`/knowledge`)

公开知识库，浏览所有公开知识文章的页面，支持过滤和搜索。

**功能：**
- 所有公开知识文章列表
- 标签和分类过滤
- 文章卡片展示（标题、描述、标签、日期）
- 响应式网格布局
- 无需登录即可访问

### 搜索页面 (`/search`)

全文搜索知识库内容。

**功能：**
- 标题、描述、标签、分类的模糊搜索
- 实时搜索结果展示
- 搜索提示和建议
- 空状态和错误处理

### 数据仪表盘 (`/dashboard`)

知识库的数据分析和可视化页面。

**功能：**
- 关键统计信息卡片（文章数、标签数、分类数、字数统计）
- 热门标签分布饼图
- 标签和分类排行榜
- 最新文章信息

### 登录页面 (`/login`)

用户登录页面，支持重定向功能。

**功能：**
- 用户名和密码输入
- 表单验证
- 错误提示
- 自动重定向到原请求页面

### 私人文章管理页面 (`/posts`) 

私人文章管理功能，基于数据库存储。

**功能：**
- 文章列表和排序
- 创建、编辑、删除文章
- 权限控制（仅作者可修改）
- MDX 内容渲染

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

### KnowledgeCard (`components/knowledge/KnowledgeCard.tsx`)

知识卡片组件，用于展示单篇文章的概要信息：

- 文章标题和描述展示
- 标签和分类显示
- 发布日期信息
- 响应式设计和悬停效果
- 链接到文章详情页

### KnowledgeFilter (`components/knowledge/KnowledgeFilter.tsx`)

知识过滤器组件，支持多种过滤方式：

- 标签过滤（多选）
- 分类过滤（单选）
- 搜索关键词过滤
- 实时过滤结果展示
- 清除过滤功能

### StatCard (`components/dashboard/StatCard.tsx`)

统计卡片组件，用于仪表盘展示：

- 图标和标题展示
- 数值显示（支持格式化）
- 描述信息
- 响应式设计

### PieChart (`components/dashboard/PieChart.tsx`)

饼图组件，用于数据可视化：

- 基于 recharts 的饼图实现
- 自定义颜色方案
- 标签和百分比显示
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

## 数据存储设计

### 文件系统存储（主要）

知识内容以 `.mdx` 格式存储在 `content/knowledge/` 目录下，使用 frontmatter 存储元数据：

**文件结构：**
```
content/knowledge/
├── getting-started.mdx
├── best-practices.mdx
└── advanced-usage.mdx
```

**Frontmatter 格式：**
```yaml
---
title: "文章标题"
description: "文章描述"
date: "2026-01-30"
tags: ["标签1", "标签2"]
category: "分类"
author: "作者名"
published: true
---
```

**优势：**
- 版本控制友好（Git）
- 离线编辑支持
- 易于备份和迁移
- 内容与代码分离

### 数据库存储（用户认证）

用户认证和会话管理使用 SQLite 数据库：

#### 用户表 (users)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER PRIMARY KEY AUTOINCREMENT | 用户ID |
| username | TEXT UNIQUE NOT NULL | 用户名 |
| password | TEXT NOT NULL | 密码哈希 |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 创建时间 |

#### 会话表 (sessions)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT PRIMARY KEY | 会话ID |
| user_id | INTEGER NOT NULL | 用户ID（外键） |
| expires_at | DATETIME NOT NULL | 过期时间 |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 文章表 (posts) - 私人文章管理
私人文章管理功能使用的数据库表，用于存储需要登录访问的个人文章。

| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER PRIMARY KEY AUTOINCREMENT | 文章ID |
| title | TEXT NOT NULL | 文章标题 |
| content | TEXT NOT NULL | 文章内容（MDX格式） |
| author_id | INTEGER NOT NULL | 作者ID（外键，关联users表） |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME DEFAULT CURRENT_TIMESTAMP | 更新时间 |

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
4. 如需数据库操作，更新数据库表结构

### 创建新知识文章

1. 在 `content/knowledge/` 目录下创建新的 `.mdx` 文件
2. 添加 frontmatter 元数据（标题、描述、标签、分类等）
3. 使用 Markdown/MDX 语法编写内容
4. 保存文件，系统会自动识别并渲染

### 文件系统操作

系统使用 `lib/files.ts` 提供文件系统操作：

```typescript
// 获取所有知识文件
const allKnowledge = getAllKnowledgeFiles();

// 根据 slug 获取单篇文章
const article = getKnowledgeBySlug('getting-started');

// 获取标签相关文章
const taggedArticles = getKnowledgeByTag('教程');

// 获取最新文章
const recentArticles = getRecentKnowledge(5);
```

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

