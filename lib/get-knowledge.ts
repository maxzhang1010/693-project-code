import { getAllKnowledgeFiles, getAllTags } from './files';

/**
 * 获取所有知识文章
 * 
 * @returns 所有知识文件的元数据列表
 */
export function getAllKnowledge() {
  return getAllKnowledgeFiles();
}

/**
 * 获取所有标签列表
 * 
 * @returns 所有使用过的标签列表
 */
export function getAllTagsList() {
  return getAllTags();
}

/**
 * 获取所有分类列表
 * 
 * @returns 所有分类名称的列表，按字母顺序排序
 */
export function getAllCategories() {
  const knowledge = getAllKnowledgeFiles();
  const categorySet = new Set<string>();
  knowledge.forEach(item => {
    if (item.category) {
      categorySet.add(item.category);
    }
  });
  return Array.from(categorySet).sort();
}
