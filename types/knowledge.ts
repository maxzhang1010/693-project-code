/**
 * 知识文章元数据接口
 * 定义知识文章的基本信息结构
 */
export interface KnowledgeMeta {
  /** 文章标题 */
  title: string;
  /** 文章描述/摘要 */
  description: string;
  /** 发布日期（ISO 8601格式） */
  date: string;
  /** 文章标签列表 */
  tags: string[];
  /** 文章分类（可选） */
  category?: string;
  /** 作者名称（可选） */
  author?: string;
  /** 是否已发布（默认true） */
  published?: boolean;
  /** URL slug（可选，默认使用文件名） */
  slug?: string;
}

/**
 * 知识文章完整接口
 * 继承元数据并包含文章内容
 */
export interface Knowledge extends KnowledgeMeta {
  /** 文章内容（Markdown/MDX格式） */
  content: string;
  /** 文章的唯一标识符 */
  slug: string;
}
