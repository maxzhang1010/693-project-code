import { notFound } from 'next/navigation';
import { getKnowledgeByTag, getAllTags } from '@/lib/files';
import KnowledgeList from '@/components/knowledge/KnowledgeList';

interface TagPageProps {
  params: Promise<{
    tag: string;
  }>;
}

export function generateStaticParams() {
  const tags = getAllTags();
  return tags.map(tag => ({
    tag: tag,
  }));
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const knowledge = getKnowledgeByTag(tag);

  if (knowledge.length === 0) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">
          标签: <span className="text-primary">#{tag}</span>
        </h1>
        <p className="text-muted-foreground text-lg">
          找到 {knowledge.length} 篇相关文章
        </p>
      </div>

      <KnowledgeList knowledge={knowledge} />
    </div>
  );
}
