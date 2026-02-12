'use client';

import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

// 自定义组件可以在这里定义
const customComponents = {
  // 可以添加自定义的 MDX 组件
  // 例如：CodeBlock, Callout, Image 等
};

interface MDXRendererProps {
  source: string;
  preview?: boolean;
  maxPreviewLength?: number;
  components?: Record<string, React.ComponentType>;
}

// 客户端渲染的 MDX 组件
export function MDXRenderer({
  source,
  preview = false,
  maxPreviewLength = 150,
  components = {},
}: MDXRendererProps) {
  const [MDXContent, setMDXContent] = useState<React.ReactNode>(null);
  const [loading, setLoading] = useState(!preview); // 预览模式不需要加载

  useEffect(() => {
    if (preview) {
      // 预览模式直接渲染纯文本
      setLoading(false);
      return;
    }

    // 动态导入并编译 MDX
    const compileMDX = async () => {
      try {
        // 动态导入 next-mdx-remote
        const { MDXRemote } = await import('next-mdx-remote/rsc');
        const allComponents = { ...customComponents, ...components };

        setMDXContent(
          <div className="prose dark:prose-invert max-w-none">
            <MDXRemote source={source} components={allComponents} />
          </div>
        );
      } catch (error) {
        console.error('Failed to compile MDX:', error);
        // 回退到纯文本显示
        setMDXContent(
          <div className="prose dark:prose-invert max-w-none">
            <pre className="whitespace-pre-wrap">{source}</pre>
          </div>
        );
      } finally {
        setLoading(false);
      }
    };

    compileMDX();
  }, [source, preview, components]);

  // 如果是预览模式，截取纯文本内容
  if (preview) {
    const plainText = source.replace(/[#*`\[\]()]/g, ' ').replace(/\s+/g, ' ');
    const displayText = plainText.length > maxPreviewLength
      ? plainText.substring(0, maxPreviewLength) + '...'
      : plainText;

    return <p className="text-muted-foreground">{displayText}</p>;
  }

  // 加载状态
  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <span className="ml-2 text-muted-foreground">渲染中...</span>
      </div>
    );
  }

  return MDXContent;
}

// 简单的纯文本预览组件（不依赖 MDX 编译）
export function MDXPreview({ source, maxLength = 150 }: { source: string; maxLength?: number }) {
  const plainText = source.replace(/[#*`\[\]()]/g, ' ').replace(/\s+/g, ' ');
  const displayText = plainText.length > maxLength
    ? plainText.substring(0, maxLength) + '...'
    : plainText;

  return <p className="text-muted-foreground">{displayText}</p>;
}