import { getAllKnowledgeFiles, getAllTags } from './files';
import type { DashboardStats, TagDistribution, CategoryDistribution, MonthlyActivity } from '@/types/dashboard';

/**
 * 获取仪表盘统计数据
 *
 * @returns 包含文章总数、标签数、分类数、字数等统计信息
 *
 * @description
 * 计算并返回知识库的整体统计数据，包括：
 * - 文章总数
 * - 标签和分类数量
 * - 总字数和平均字数（基于描述字段粗略估计）
 * - 最新文章信息
 */
export function getDashboardStats(): DashboardStats {
  const knowledge = getAllKnowledgeFiles();
  const tags = getAllTags();
  const categories = [...new Set(knowledge.map(item => item.category).filter(Boolean))];

  // 计算总字数（粗略估计，基于描述字段）
  const totalWords = knowledge.reduce((sum, item) => {
    const wordCount = item.description.split(/\s+/).length;
    return sum + wordCount;
  }, 0);

  // 获取最新文章
  const mostRecentArticle = knowledge.length > 0 ? {
    title: knowledge[0].title,
    date: knowledge[0].date,
    slug: knowledge[0].slug || '',
  } : null;

  return {
    totalArticles: knowledge.length,
    totalTags: tags.length,
    totalCategories: categories.length,
    totalWords,
    averageWordsPerArticle: knowledge.length > 0 ? Math.round(totalWords / knowledge.length) : 0,
    mostRecentArticle,
  };
}

/**
 * 获取标签分布数据
 *
 * @returns 标签分布数组，按使用频率降序排序
 *
 * @description
 * 统计每个标签被使用的次数，并计算占比
 */
export function getTagDistribution(): TagDistribution[] {
  const knowledge = getAllKnowledgeFiles();
  const tagCounts = new Map<string, number>();

  // 统计每个标签出现的次数
  knowledge.forEach(item => {
    item.tags.forEach(tag => {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    });
  });

  const total = knowledge.length;
  return Array.from(tagCounts.entries())
    .map(([tag, count]) => ({
      tag,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count);
}

/**
 * 获取分类分布数据
 *
 * @returns 分类分布数组，按文章数量降序排序
 *
 * @description
 * 统计每个分类下的文章数量，并计算占比
 */
export function getCategoryDistribution(): CategoryDistribution[] {
  const knowledge = getAllKnowledgeFiles();
  const categoryCounts = new Map<string, number>();

  // 统计每个分类的文章数
  knowledge.forEach(item => {
    if (item.category) {
      categoryCounts.set(item.category, (categoryCounts.get(item.category) || 0) + 1);
    }
  });

  const total = knowledge.length;
  return Array.from(categoryCounts.entries())
    .map(([category, count]) => ({
      category,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count);
}

/**
 * 获取月度活跃度数据
 *
 * @returns 月度文章发布数据，按时间升序排序
 *
 * @description
 * 统计每个月发布的文章数量
 */
export function getMonthlyActivity(): MonthlyActivity[] {
  const knowledge = getAllKnowledgeFiles();
  const monthlyData = new Map<string, number>();

  // 按月份统计文章数
  knowledge.forEach(item => {
    const date = new Date(item.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    monthlyData.set(monthKey, (monthlyData.get(monthKey) || 0) + 1);
  });

  // 按月份排序
  return Array.from(monthlyData.entries())
    .map(([month, count]) => ({ month, count }))
    .sort((a, b) => a.month.localeCompare(b.month));
}
