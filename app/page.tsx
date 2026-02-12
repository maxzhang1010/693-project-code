import Link from 'next/link';
import { ArrowRight, BookOpen, Search, LayoutDashboard, Tag } from 'lucide-react';
import { getRecentKnowledge, getAllKnowledgeFiles, getAllTags } from '@/lib/files';
import KnowledgeCard from '@/components/knowledge/KnowledgeCard';

export default function Home() {
  const recentKnowledge = getRecentKnowledge(3);
  const stats = {
    total: getAllKnowledgeFiles().length,
    tags: getAllTags().length,
  };

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          欢迎来到 <span className="text-primary">KnowledgeHub</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          基于 Next.js 16 + MDX + Tailwind CSS 构建的现代化知识管理平台
        </p>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          轻松管理您的知识，以文件优先的方式存储内容，享受极致的性能和优雅的界面
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <Link
            href="/knowledge"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            浏览知识库
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-input font-medium hover:bg-accent transition-colors"
          >
            <Search className="h-4 w-4" />
            搜索内容
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/knowledge"
          className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-sm text-muted-foreground">篇文章</p>
            </div>
          </div>
        </Link>
        <Link
          href="/knowledge"
          className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <Tag className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.tags}</p>
              <p className="text-sm text-muted-foreground">个标签</p>
            </div>
          </div>
        </Link>
        <Link
          href="/dashboard"
          className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <LayoutDashboard className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">查看</p>
              <p className="text-sm text-muted-foreground">数据仪表盘</p>
            </div>
          </div>
        </Link>
      </section>

      {/* Recent Knowledge Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold">最新文章</h2>
          <Link
            href="/knowledge"
            className="text-primary hover:underline inline-flex items-center gap-2"
          >
            查看全部
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {recentKnowledge.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentKnowledge.map(item => (
              <KnowledgeCard key={item.slug} knowledge={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border rounded-lg">
            <p className="text-muted-foreground">暂无文章，请先在 content/knowledge 目录下创建 MDX 文件</p>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center">核心特性</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg border space-y-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-semibold text-lg">文件优先存储</h3>
            <p className="text-sm text-muted-foreground">
              所有知识内容以 .mdx 格式存储，便于版本控制和迁移
            </p>
          </div>
          <div className="p-6 rounded-lg border space-y-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Search className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-semibold text-lg">全文搜索</h3>
            <p className="text-sm text-muted-foreground">
              快速定位所需知识内容，支持标题、描述、标签搜索
            </p>
          </div>
          <div className="p-6 rounded-lg border space-y-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <LayoutDashboard className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-semibold text-lg">数据可视化</h3>
            <p className="text-sm text-muted-foreground">
              直观展示知识库的关键统计信息，了解内容分布
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

