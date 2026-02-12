import type { KnowledgeMeta } from '@/types/knowledge';
import KnowledgeCard from './KnowledgeCard';

interface KnowledgeListProps {
  /** 知识文章元数据列表 */
  knowledge: KnowledgeMeta[];
}

/**
 * 知识文章列表组件
 * 
 * @description
 * 以网格布局展示知识文章卡片。
 * 如果没有文章，显示空状态提示。
 */
export default function KnowledgeList({ knowledge }: KnowledgeListProps) {
  if (knowledge.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">暂无知识文章</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {knowledge.map(item => (
        <KnowledgeCard key={item.slug} knowledge={item} />
      ))}
    </div>
  );
}
