import { BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container py-8 md:py-12">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2 font-semibold">
            <BookOpen className="h-5 w-5" />
            <span>KnowledgeHub</span>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            基于 Next.js 16 + MDX + Tailwind CSS 构建的现代化知识管理平台
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              关于
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              文档
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              GitHub
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} KnowledgeHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
