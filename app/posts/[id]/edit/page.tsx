"use client";

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';

interface Post {
  id: number;
  title: string;
  content: string;
  author_id: number;
  author_name: string;
  created_at: string;
  updated_at: string;
}

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const post_id = params.id as string;

  const [post, setPost] = useState<Post | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [canEdit, setCanEdit] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [post_id]);

  const fetchPost = async () => {
    try {
      const res = await fetch(`/api/posts/${post_id}`);
      const data = await res.json();

      if (res.ok) {
        setPost(data.post);
        setTitle(data.post.title);
        setContent(data.post.content);

        // 检查是否可以编辑
        const meRes = await fetch('/api/auth/me');
        const meData = await meRes.json();
        if (meData.user && meData.user.id === data.post.author_id) {
          setCanEdit(true);
        } else {
          setError('您没有权限编辑此文章');
        }
      } else {
        setError(data.error || '加载文章失败');
      }
    } catch (err) {
      setError('加载文章失败，请稍后重试');
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('标题和内容不能为空');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/posts/${post_id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push(`/posts/${post_id}`);
      } else {
        setError(data.error || '更新失败');
      }
    } catch (err) {
      setError('更新失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">加载中...</p>
      </div>
    );
  }

  if (!canEdit || error && !title) {
    return (
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center py-12 border rounded-lg">
          <p className="text-red-600 mb-4">{error}</p>
          <Link
            href="/posts"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            返回文章列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* 页头 */}
      <div className="flex items-center gap-4">
        <Link
          href={`/posts/${post_id}`}
          className="p-2 rounded-md hover:bg-accent transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold">编辑文章</h1>
          <p className="text-muted-foreground mt-1">
            修改文章内容
          </p>
        </div>
      </div>

      {/* 表单 */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2">
            标题
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="输入文章标题"
            required
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium mb-2">
            内容 <span className="text-muted-foreground text-xs">(支持 Markdown)</span>
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={20}
            className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
            placeholder="输入文章内容，支持 Markdown 语法..."
            required
          />
          <p className="mt-2 text-xs text-muted-foreground">
            提示：可以使用 # 标题、**粗体**、*斜体* 等 Markdown 语法
          </p>
        </div>

        {error && (
          <div className="p-4 text-sm text-red-600 bg-red-50 dark:bg-red-950 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-md">
            {error}
          </div>
        )}

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="h-4 w-4" />
            {loading ? '保存中...' : '保存更改'}
          </button>
          <Link
            href={`/posts/${post_id}`}
            className="inline-flex items-center gap-2 px-6 py-3 border rounded-md hover:bg-accent transition-colors"
          >
            取消
          </Link>
        </div>
      </form>
    </div>
  );
}
