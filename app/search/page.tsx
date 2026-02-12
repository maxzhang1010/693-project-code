import { getAllKnowledge } from '@/lib/get-knowledge';
import KnowledgeCard from '@/components/knowledge/KnowledgeCard';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q || '';
  const allKnowledge = getAllKnowledge();

  // 简单的搜索
  const results = query
    ? allKnowledge.filter(
        item =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
          item.category?.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">搜索知识</h1>
        <p className="text-muted-foreground text-lg">
          在知识库中查找您需要的内容
        </p>
      </div>

      {/* Search Input Form */}
      <form action="/search" method="get" className="relative">
        <input
          type="text"
          name="q"
          defaultValue={query}
          placeholder="搜索标题、描述、标签或分类..."
          className="w-full pl-12 pr-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          autoFocus
        />
        <svg
          className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </form>

      {/* Search Results */}
      <div className="space-y-4">
        {query && results.length > 0 ? (
          <>
            <p className="text-muted-foreground">
              找到 <span className="font-semibold text-foreground">{results.length}</span> 篇相关文章
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map(item => (
                <KnowledgeCard key={item.slug} knowledge={item} />
              ))}
            </div>
          </>
        ) : query && results.length === 0 ? (
          <div className="text-center py-12 border rounded-lg">
            <p className="text-muted-foreground text-lg">
              未找到与 &quot;<span className="font-semibold">{query}</span>&quot; 相关的内容
            </p>
            <p className="text-muted-foreground mt-2">
              试试其他关键词或浏览标签
            </p>
          </div>
        ) : (
          <div className="text-center py-12 border rounded-lg">
            <svg
              className="h-16 w-16 mx-auto text-muted-foreground mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <p className="text-muted-foreground text-lg">
              输入关键词开始搜索
            </p>
            <p className="text-muted-foreground mt-2">
              支持搜索标题、描述、标签和分类
            </p>
          </div>
        )}
      </div>

      {/* Search Tips */}
      {query === '' && (
        <div className="border rounded-lg p-6 space-y-3">
          <h3 className="font-semibold text-lg">搜索提示</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li>• 使用具体的关键词可以获得更精确的结果</li>
            <li>• 搜索标签可以找到相关主题的文章</li>
            <li>• 支持模糊搜索，不必输入完整内容</li>
          </ul>
        </div>
      )}
    </div>
  );
}
