import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { ArrowLeft, Edit } from "lucide-react";
import { DeleteButton } from "./DeleteButton";
import { ExportPDFButton } from "./ExportPDFButton";
import { getPost } from "@/lib/posts";
import { getCurrentUser } from "@/lib/auth";

interface PostDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { id } = await params;
  const post = await getPost(parseInt(id));
  const currentUser = await getCurrentUser();

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center py-12 border rounded-lg">
          <p className="text-red-600 mb-4">文章不存在或已被删除</p>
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

  const canEdit = currentUser?.id === post.author_id;
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* 操作栏 */}
      <div className="flex items-center justify-between">
        <Link
          href="/posts"
          className="inline-flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-accent transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          返回列表
        </Link>

        <div className="flex items-center gap-2">
          <ExportPDFButton post={post} />
          {canEdit && (
            <>
              <Link
                href={`/posts/${post.id}/edit`}
                className="inline-flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-accent transition-colors"
              >
                <Edit className="h-4 w-4" />
                编辑
              </Link>
              <DeleteButton postId={post.id} />
            </>
          )}
        </div>
      </div>

      {/* 文章内容 */}
      <article id="post-content" className="space-y-6">
        <div className="border-b pb-6">
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground pdf-meta-info">
            <div className="flex items-center gap-2 pdf-meta-item">
              <span className="pdf-text">{post.author_name}</span>
            </div>
            <div className="flex items-center gap-2 pdf-meta-item">
              <span className="pdf-text">
                创建于 {formatDate(post.created_at)}
              </span>
            </div>
            {post.updated_at !== post.created_at && (
              <div className="flex items-center gap-2 pdf-meta-item">
                <span className="pdf-text">
                  更新于 {formatDate(post.updated_at)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <MDXRemote source={post.content} />
        </div>
      </article>
    </div>
  );
}
