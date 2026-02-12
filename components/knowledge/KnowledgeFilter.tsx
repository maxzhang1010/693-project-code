'use client';

import { useState, useMemo } from 'react';
import type { KnowledgeMeta } from '@/types/knowledge';
import KnowledgeList from './KnowledgeList';
import { Filter } from 'lucide-react';

interface KnowledgeFilterProps {
  /** 所有的知识文章列表 */
  knowledge: KnowledgeMeta[];
  /** 可用的标签列表 */
  tags: string[];
  /** 可用的分类列表 */
  categories: string[];
}

/**
 * 知识库筛选组件
 * 
 * @description
 * 提供知识库文章的筛选功能，包括：
 * - 按分类筛选
 * - 按标签筛选
 * - 显示当前筛选状态
 * - 实时更新文章列表
 */
export default function KnowledgeFilter({ knowledge, tags, categories }: KnowledgeFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('');

  const filteredKnowledge = useMemo(() => {
    return knowledge.filter(item => {
      const matchCategory = !selectedCategory || item.category === selectedCategory;
      const matchTag = !selectedTag || item.tags.includes(selectedTag);
      return matchCategory && matchTag;
    });
  }, [knowledge, selectedCategory, selectedTag]);

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="border rounded-lg p-6 space-y-6">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-muted-foreground" />
          <h2 className="font-semibold">筛选</h2>
        </div>

        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground">分类</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('')}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  !selectedCategory
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                全部
              </button>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tag Filter */}
        {tags.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground">标签</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTag('')}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  !selectedTag
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                全部
              </button>
              {tags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                    selectedTag === tag
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Active Filters */}
        {(selectedCategory || selectedTag) && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">当前筛选:</span>
            {selectedCategory && (
              <span className="px-2 py-1 rounded bg-primary/10 text-primary">
                {selectedCategory}
              </span>
            )}
            {selectedTag && (
              <span className="px-2 py-1 rounded bg-primary/10 text-primary">
                #{selectedTag}
              </span>
            )}
            <button
              onClick={() => {
                setSelectedCategory('');
                setSelectedTag('');
              }}
              className="text-primary hover:underline"
            >
              清除筛选
            </button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="text-muted-foreground">
        显示 {filteredKnowledge.length} 篇文章
        {selectedCategory && ` · 分类: ${selectedCategory}`}
        {selectedTag && ` · 标签: ${selectedTag}`}
      </div>

      {/* Knowledge List */}
      <KnowledgeList knowledge={filteredKnowledge} />
    </div>
  );
}
