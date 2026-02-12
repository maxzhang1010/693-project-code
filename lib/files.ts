import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Knowledge, KnowledgeMeta } from '@/types/knowledge';

/** 知识内容存储目录 */
const CONTENT_DIR = path.join(process.cwd(), 'content/knowledge');

/**
 * 获取所有知识文件的元数据
 *
 * @returns 知识文章元数据数组，按发布日期降序排序
 *
 * @description
 * - 读取 content/knowledge 目录下的所有 .mdx 和 .md 文件
 * - 解析每个文件的 frontmatter 元数据
 * - 过滤掉未发布的文章（published: false）
 * - 按发布日期降序排序（最新的在前）
 */
export function getAllKnowledgeFiles(): KnowledgeMeta[] {
  // 检查目录是否存在
  if (!fs.existsSync(CONTENT_DIR)) {
    return [];
  }

  // 读取目录下所有文件
  const files = fs.readdirSync(CONTENT_DIR);
  const mdxFiles = files.filter(file => file.endsWith('.mdx') || file.endsWith('.md'));

  // 解析每个文件的元数据
  const knowledge: KnowledgeMeta[] = mdxFiles.map(file => {
    const filePath = path.join(CONTENT_DIR, file);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data } = matter(fileContent);

    return {
      title: data.title || '',
      description: data.description || '',
      date: data.date || new Date().toISOString(),
      tags: data.tags || [],
      category: data.category,
      author: data.author,
      published: data.published !== false,
      slug: file.replace(/\.mdx?$/, ''),
    };
  });

  // 过滤已发布文章并按日期排序
  return knowledge
    .filter(item => item.published !== false)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * 根据 slug 获取单篇知识文章
 *
 * @param slug - 文章的唯一标识符
 * @returns 知识文章对象（包含内容），如果不存在则返回 null
 */
export function getKnowledgeBySlug(slug: string): Knowledge | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);

  // 检查文件是否存在
  if (!fs.existsSync(filePath)) {
    return null;
  }

  // 读取并解析文件
  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(fileContent);

  return {
    title: data.title || '',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    tags: data.tags || [],
    category: data.category,
    author: data.author,
    published: data.published !== false,
    content,
    slug,
  };
}

/**
 * 根据标签获取相关文章
 *
 * @param tag - 标签名称
 * @returns 包含该标签的所有文章元数据
 */
export function getKnowledgeByTag(tag: string): KnowledgeMeta[] {
  const allKnowledge = getAllKnowledgeFiles();
  return allKnowledge.filter(item => item.tags.includes(tag));
}

/**
 * 获取所有标签列表
 *
 * @returns 所有使用过的标签，按字母顺序排序
 */
export function getAllTags(): string[] {
  const allKnowledge = getAllKnowledgeFiles();
  const tags = new Set<string>();

  // 收集所有文章的标签
  allKnowledge.forEach(item => {
    item.tags.forEach(tag => tags.add(tag));
  });

  return Array.from(tags).sort();
}

/**
 * 获取最新的几篇文章
 *
 * @param limit - 返回的文章数量，默认 5 篇
 * @returns 最新的文章元数据数组
 */
export function getRecentKnowledge(limit: number = 5): KnowledgeMeta[] {
  return getAllKnowledgeFiles().slice(0, limit);
}
