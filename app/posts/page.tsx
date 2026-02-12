"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Plus, FileText, User, ArrowUpDown, Calendar, Edit } from "lucide-react";
import { MDXPreview } from "@/components/MDXRenderer";

interface Post {
  id: number;
  title: string;
  content: string;
  author_id: number;
  author_name: string;
  created_at: string;
  updated_at: string;
}

// 排序选项类型
type SortOption = "created_desc" | "created_asc" | "updated_desc" | "updated_asc";

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<SortOption>("created_desc"); // 默认按创建时间降序

  const fetchPosts = useCallback(async () => {
    try {
      // 将前端排序选项映射到API参数
      let apiSortBy: 'created_at' | 'updated_at' = 'created_at';
      let apiOrder: 'DESC' | 'ASC' = 'DESC';

      switch (sortBy) {
        case 'created_desc':
          apiSortBy = 'created_at';
          apiOrder = 'DESC';
          break;
        case 'created_asc':
          apiSortBy = 'created_at';
          apiOrder = 'ASC';
          break;
        case 'updated_desc':
          apiSortBy = 'updated_at';
          apiOrder = 'DESC';
          break;
        case 'updated_asc':
          apiSortBy = 'updated_at';
          apiOrder = 'ASC';
          break;
      }

      const res = await fetch(`/api/posts?sortBy=${apiSortBy}&order=${apiOrder}`);
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    } finally {
      setLoading(false);
    }
  }, [sortBy]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // 处理排序变化
  const handleSortChange = useCallback((newSortBy: SortOption) => {
    setSortBy(newSortBy);
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // truncateContent 函数已废弃，使用 MDXRenderer 的预览模式替代

  return (
    <div className="space-y-8">
      {/* 页头 */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold">私人文章管理</h1>
          <p className="text-muted-foreground mt-2">查看和管理所有文章</p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          {/* 排序选择器 */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
              className="px-3 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="created_desc">最新创建 ↓</option>
              <option value="created_asc">最早创建 ↑</option>
              <option value="updated_desc">最近更新 ↓</option>
              <option value="updated_asc">最早更新 ↑</option>
            </select>
          </div>

          <Link
            href="/posts/new"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            创建文章
          </Link>
        </div>
      </div>

      {/* 文章列表 */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">加载中...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-12 border rounded-lg">
          <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground mb-4">暂无文章</p>
          <Link
            href="/posts/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            创建第一篇文章
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="p-6 border rounded-lg bg-card hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <Link href={`/posts/${post.id}`} className="block">
                    <h2 className="text-xl font-semibold hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                  </Link>

                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{post.author_name}</span>
                    </div>
                    <div className="flex items-center gap-1" title="创建时间">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(post.created_at)}</span>
                    </div>
                    {post.updated_at !== post.created_at && (
                      <div className="flex items-center gap-1" title="更新时间">
                        <Edit className="h-4 w-4" />
                        <span>{formatDate(post.updated_at)}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3">
                    <MDXPreview source={post.content} maxLength={150} />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/posts/${post.id}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-sm border rounded-md hover:bg-accent transition-colors"
                  >
                    <FileText className="h-4 w-4" />
                    查看
                  </Link>
                  <Link
                    href={`/posts/${post.id}/edit`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-sm border rounded-md hover:bg-accent transition-colors"
                  >
                    编辑
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
