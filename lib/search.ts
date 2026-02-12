import Fuse from 'fuse.js';
import type { KnowledgeMeta } from '@/types/knowledge';
import { getAllKnowledgeFiles } from './files';

/**
 * 搜索选项接口
 */
interface SearchOptions {
  /** 返回结果的最大数量 */
  limit?: number;
  /** 模糊匹配的阈值 (0.0 表示完全匹配，1.0 表示匹配任何内容) */
  threshold?: number;
}

/**
 * 搜索知识库文章
 * 
 * @param query - 搜索关键词
 * @param options - 搜索配置选项
 * @returns 匹配的文章元数据列表
 * 
 * @description
 * 使用 Fuse.js 进行模糊搜索。
 * 搜索字段包括：标题(权重最高)、描述、标签、分类。
 */
export async function searchKnowledge(
  query: string,
  options: SearchOptions = {}
): Promise<KnowledgeMeta[]> {
  const { limit = 10, threshold = 0.3 } = options;

  if (!query.trim()) {
    return getAllKnowledgeFiles().slice(0, limit);
  }

  const allKnowledge = getAllKnowledgeFiles();

  const fuse = new Fuse(allKnowledge, {
    keys: [
      { name: 'title', weight: 3 },
      { name: 'description', weight: 2 },
      { name: 'tags', weight: 1.5 },
      { name: 'category', weight: 1 },
    ],
    includeScore: true,
    threshold,
    ignoreLocation: true,
  });

  const results = fuse.search(query);
  return results.slice(0, limit).map(result => result.item);
}

/**
 * 获取搜索建议
 * 
 * @param query - 当前输入的关键词
 * @param limit - 返回建议的最大数量
 * @returns 建议关键词列表
 * 
 * @description
 * 根据当前输入，从文章标题和标签中查找匹配项作为搜索建议。
 */
export function getSuggestions(query: string, limit: number = 5): string[] {
  const allKnowledge = getAllKnowledgeFiles();
  const suggestions = new Set<string>();

  // 添加标题建议
  allKnowledge.forEach(item => {
    if (item.title.toLowerCase().includes(query.toLowerCase())) {
      suggestions.add(item.title);
    }
  });

  // 添加标签建议
  allKnowledge.forEach(item => {
    item.tags.forEach(tag => {
      if (tag.toLowerCase().includes(query.toLowerCase())) {
        suggestions.add(tag);
      }
    });
  });

  return Array.from(suggestions).slice(0, limit);
}
