import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, Folder } from 'lucide-react';
import { getAllKnowledgeFiles, getKnowledgeBySlug } from '@/lib/files';
import Tag from '@/components/ui/Tag';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';

interface KnowledgePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  const knowledge = getAllKnowledgeFiles();
  return knowledge.map(item => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: KnowledgePageProps) {
  const { slug } = await params;
  const knowledge = getKnowledgeBySlug(slug);

  if (!knowledge) {
    return {
      title: '文章未找到',
    };
  }

  return {
    title: knowledge.title,
    description: knowledge.description,
  };
}

export default async function KnowledgePage({ params }: KnowledgePageProps) {
  const { slug } = await params;
  const knowledge = getKnowledgeBySlug(slug);

  if (!knowledge) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back Button */}
      <Link
        href="/knowledge"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        返回知识库
      </Link>

      {/* Article Header */}
      <article className="space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">{knowledge.title}</h1>
          <p className="text-xl text-muted-foreground">{knowledge.description}</p>
        </div>

        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground border-y py-4">
          {knowledge.author && (
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{knowledge.author}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{format(new Date(knowledge.date), 'yyyy年MM月dd日', { locale: zhCN })}</span>
          </div>
          {knowledge.category && (
            <div className="flex items-center gap-2">
              <Folder className="h-4 w-4" />
              <span>{knowledge.category}</span>
            </div>
          )}
        </div>

        {/* Tags */}
        {knowledge.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {knowledge.tags.map(tag => (
              <Tag key={tag} tag={tag} />
            ))}
          </div>
        )}
      </article>

      {/* MDX Content */}
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
        >
          {knowledge.content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
