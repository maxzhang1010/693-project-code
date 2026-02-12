import Link from 'next/link';
import { getAllTags, getKnowledgeByTag } from '@/lib/files';

interface TagCloudProps {
  /** 显示标签的最大数量（可选） */
  limit?: number;
}

/**
 * 标签云组件
 * 
 * @description
 * 展示标签列表，包含每个标签关联的文章数量。
 * 标签按文章数量降序排列。
 */
export default function TagCloud({ limit }: TagCloudProps) {
  const allTags = getAllTags();

  // 计算每个标签的文章数量
  const tagsWithCount = allTags.map(tag => ({
    name: tag,
    count: getKnowledgeByTag(tag).length,
  }));

  // 按文章数量排序
  const sortedTags = tagsWithCount.sort((a, b) => b.count - a.count);
  const displayTags = limit ? sortedTags.slice(0, limit) : sortedTags;

  return (
    <div className="flex flex-wrap gap-2">
      {displayTags.map(tag => (
        <Link
          key={tag.name}
          href={`/knowledge/tags/${tag.name}`}
          className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm"
        >
          <span>#{tag.name}</span>
          <span className="text-xs text-muted-foreground group-hover:text-primary">
            ({tag.count})
          </span>
        </Link>
      ))}
    </div>
  );
}
