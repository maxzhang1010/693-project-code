/**
 * 仪表盘统计数据接口
 * 包含知识库的整体统计信息
 */
export interface DashboardStats {
  /** 总文章数量 */
  totalArticles: number;
  /** 总标签数量 */
  totalTags: number;
  /** 总分类数量 */
  totalCategories: number;
  /** 总字数（粗略估计） */
  totalWords: number;
  /** 每篇文章的平均字数 */
  averageWordsPerArticle: number;
  /** 最新文章信息 */
  mostRecentArticle: {
    /** 文章标题 */
    title: string;
    /** 发布日期 */
    date: string;
    /** 文章slug */
    slug: string;
  } | null;
}

/**
 * 标签分布数据接口
 */
export interface TagDistribution {
  /** 标签名称 */
  tag: string;
  /** 使用该标签的文章数量 */
  count: number;
  /** 占总文章的百分比 */
  percentage: number;
}

/**
 * 分类分布数据接口
 */
export interface CategoryDistribution {
  /** 分类名称 */
  category: string;
  /** 该分类下的文章数量 */
  count: number;
  /** 占总文章的百分比 */
  percentage: number;
}

/**
 * 月度活跃度数据接口
 */
export interface MonthlyActivity {
  /** 月份（格式：YYYY-MM） */
  month: string;
  /** 该月发布的文章数量 */
  count: number;
}
