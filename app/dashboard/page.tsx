import { getDashboardStats, getTagDistribution, getCategoryDistribution } from '@/lib/dashboard-stats';
import StatCard from '@/components/dashboard/StatCard';
import SimplePieChart from '@/components/dashboard/PieChart';
import { BookOpen, Tag, Folder, FileText, TrendingUp, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export default function DashboardPage() {
  const stats = getDashboardStats();
  const tagDistribution = getTagDistribution();
  const categoryDistribution = getCategoryDistribution();

  // 准备图表数据
  const tagChartData = tagDistribution.slice(0, 6).map(item => ({
    name: item.tag,
    value: item.count,
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">数据仪表盘</h1>
        <p className="text-muted-foreground text-lg">
          查看知识库的统计信息和数据分析
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="总文章数"
          value={stats.totalArticles}
          icon={BookOpen}
          description="已发布的知识文章"
        />
        <StatCard
          title="标签数量"
          value={stats.totalTags}
          icon={Tag}
          description="用于分类的标签"
        />
        <StatCard
          title="分类数量"
          value={stats.totalCategories}
          icon={Folder}
          description="内容分类"
        />
        <StatCard
          title="总字数"
          value={stats.totalWords.toLocaleString()}
          icon={FileText}
          description="所有文章的字数总和"
        />
        <StatCard
          title="平均字数"
          value={stats.averageWordsPerArticle.toLocaleString()}
          icon={TrendingUp}
          description="每篇文章的平均字数"
        />
        <StatCard
          title="最新文章"
          value={stats.mostRecentArticle ? format(new Date(stats.mostRecentArticle.date), 'MM/dd', { locale: zhCN }) : 'N/A'}
          icon={Clock}
          description={stats.mostRecentArticle ? stats.mostRecentArticle.title : '暂无文章'}
        />
      </div>

      {/* Charts */}
      <div className="border rounded-lg p-6 max-w-2xl mx-auto">
        <SimplePieChart data={tagChartData} title="热门标签分布" />
      </div>

      {/* Detailed Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Tags */}
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">热门标签</h3>
          <div className="space-y-3">
            {tagDistribution.slice(0, 5).map((item, index) => (
              <div key={item.tag} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
                  <span className="font-medium">#{item.tag}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{item.count} 篇</span>
                  <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Categories */}
        {categoryDistribution.length > 0 && (
          <div className="border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">文章分类</h3>
            <div className="space-y-3">
              {categoryDistribution.slice(0, 5).map((item, index) => (
                <div key={item.category} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
                    <span className="font-medium">{item.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{item.count} 篇</span>
                    <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
