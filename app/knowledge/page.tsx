import { getAllKnowledge, getAllTagsList, getAllCategories } from '@/lib/get-knowledge';
import KnowledgeFilter from '@/components/knowledge/KnowledgeFilter';

export default function KnowledgePage() {
  const allKnowledge = getAllKnowledge();
  const allTags = getAllTagsList();
  const categories = getAllCategories();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">知识库</h1>
        <p className="text-muted-foreground text-lg">
          浏览所有 {allKnowledge.length} 篇知识文章
        </p>
      </div>

      <KnowledgeFilter
        knowledge={allKnowledge}
        tags={allTags}
        categories={categories}
      />
    </div>
  );
}
