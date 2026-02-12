import Link from 'next/link';
import { cn } from '@/lib/utils';

interface TagProps {
  /** 标签名称 */
  tag: string;
  /** 标签计数（可选） */
  count?: number;
  /** 自定义样式类名 */
  className?: string;
}

/**
 * 标签组件
 * 
 * @description
 * 渲染一个带有链接的标签。
 * 点击标签可跳转到对应的标签聚合页。
 * 样式：圆角胶囊状，带有背景色。
 */
export default function Tag({ tag, count, className }: TagProps) {
  return (
    <Link
      href={`/knowledge/tags/${tag}`}
      className={cn(
        'inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors',
        className
      )}
    >
      #{tag}
      {count !== undefined && (
        <span className="text-xs text-muted-foreground">({count})</span>
      )}
    </Link>
  );
}
