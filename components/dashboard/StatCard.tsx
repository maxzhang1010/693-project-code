import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  /** 卡片标题 */
  title: string;
  /** 显示的数值 */
  value: string | number;
  /** Lucide 图标组件 */
  icon: LucideIcon;
  /** 描述信息（可选） */
  description?: string;
}

/**
 * 仪表盘统计卡片组件
 * 
 * @description
 * 展示单个统计指标的卡片组件，包含图标、标题、数值和可选的描述。
 * 带有悬停阴影效果。
 */
export default function StatCard({ title, value, icon: Icon, description }: StatCardProps) {
  return (
    <div className="rounded-lg border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </div>
    </div>
  );
}
