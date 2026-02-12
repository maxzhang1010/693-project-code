import Link from 'next/link';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import type { KnowledgeMeta } from '@/types/knowledge';
import Tag from '@/components/ui/Tag';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Calendar, User, Folder } from 'lucide-react';

interface KnowledgeCardProps {
  /** 知识文章元数据 */
  knowledge: KnowledgeMeta;
}

/**
 * 知识文章卡片组件
 * 
 * @description
 * 展示单篇知识文章的摘要信息卡片。
 * 包含：
 * - 标题和描述
 * - 标签列表
 * - 作者、日期和分类信息
 * - 点击标题可跳转到文章详情页
 */
export default function KnowledgeCard({ knowledge }: KnowledgeCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader>
        <Link href={`/knowledge/${knowledge.slug}`} className="block">
          <CardTitle className="group-hover:text-primary transition-colors">
            {knowledge.title}
          </CardTitle>
        </Link>
        <CardDescription>{knowledge.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {knowledge.tags.map(tag => (
            <Tag key={tag} tag={tag} />
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between text-sm text-muted-foreground">
        <div className="flex items-center gap-4">
          {knowledge.author && (
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{knowledge.author}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{format(new Date(knowledge.date), 'yyyy-MM-dd', { locale: zhCN })}</span>
          </div>
        </div>
        {knowledge.category && (
          <div className="flex items-center gap-1">
            <Folder className="h-4 w-4" />
            <span>{knowledge.category}</span>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
