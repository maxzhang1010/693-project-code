'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface Post {
  id: number;
  title: string;
  content: string;
  author_id: number;
  author_name: string;
  created_at: string;
  updated_at: string;
}

interface ExportPDFButtonProps {
  post: Post;
}

export function ExportPDFButton({ post }: ExportPDFButtonProps) {
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState('');

  const handleExportPDF = async () => {
    if (exporting) return;

    setExporting(true);
    setError('');

    try {
      // 获取文章内容元素
      const contentElement = document.getElementById('post-content');
      if (!contentElement) {
        throw new Error('找不到文章内容');
      }

      // 临时添加打印样式，优化PDF显示
      const originalStyles = contentElement.getAttribute('style') || '';
      const originalClasses = contentElement.getAttribute('class') || '';

      // 添加打印优化样式
      contentElement.setAttribute('style',
        originalStyles + '; padding: 20px; background: white; color: black;'
      );

      // 添加打印优化类名
      contentElement.setAttribute('class',
        originalClasses + ' print-optimized'
      );

      const canvas = await html2canvas(contentElement, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc) => {
          // 在克隆的文档中添加打印样式
          const clonedElement = clonedDoc.getElementById('post-content');
          if (clonedElement) {
            clonedElement.setAttribute('style',
              'padding: 20px; background: white; color: black;'
            );
            clonedElement.setAttribute('class',
              clonedElement.getAttribute('class') + ' print-optimized'
            );

            // 添加内联样式确保对齐和文本完整显示
            const style = clonedDoc.createElement('style');
            style.textContent = `
              /* 基础布局样式 */
              .print-optimized .flex { display: flex !important; }
              .print-optimized .items-center { align-items: center !important; }
              .print-optimized .gap-2 { gap: 0.5rem !important; }
              .print-optimized .gap-x-6 { column-gap: 1.5rem !important; }
              .print-optimized .gap-y-2 { row-gap: 0.5rem !important; }
              .print-optimized .shrink-0 { flex-shrink: 0 !important; }

              /* 确保文本完整显示，移除所有截断限制 */
              .print-optimized * {
                overflow: visible !important;
                text-overflow: clip !important;
                white-space: normal !important;
                max-width: none !important;
                min-width: auto !important;
              }

              .print-optimized .h-4 { height: 1rem !important; }
              .print-optimized .w-4 { width: 1rem !important; }

              /* 专门针对PDF导出的元信息样式 */
              .print-optimized .pdf-meta-info {
                display: flex !important;
                flex-wrap: wrap !important;
                align-items: center !important;
                column-gap: 1.5rem !important;
                row-gap: 0.5rem !important;
                margin-bottom: 1rem !important;
              }
              .print-optimized .pdf-meta-item {
                display: flex !important;
                align-items: center !important;
                gap: 0.5rem !important;
                flex-shrink: 0 !important;
                margin-right: 1.5rem !important;
                margin-bottom: 0.5rem !important;
                padding: 0.25rem 0 !important;
              }
              .print-optimized .pdf-icon {
                height: 1rem !important;
                width: 1rem !important;
                flex-shrink: 0 !important;
                vertical-align: middle !important;
              }
              .print-optimized .pdf-text {
                overflow: visible !important;
                text-overflow: clip !important;
                white-space: normal !important;
                line-height: 1.5 !important;
                vertical-align: middle !important;
                max-width: none !important;
                font-size: 0.875rem !important;
                color: #666 !important;
              }

              /* 确保文章标题和内容也完整显示 */
              .print-optimized h1 {
                font-size: 2.25rem !important;
                font-weight: bold !important;
                margin-bottom: 1rem !important;
                line-height: 1.2 !important;
              }

              /* 增加内边距，给文本更多空间 */
              .print-optimized {
                padding: 20px !important;
              }
            `;
            clonedDoc.head.appendChild(style);
          }
        }
      });

      // 恢复原始样式和类名
      contentElement.setAttribute('style', originalStyles);
      contentElement.setAttribute('class', originalClasses);

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = (pdfHeight - imgHeight * ratio) / 2;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${post.title}.pdf`);
    } catch (err) {
      console.error('Export PDF error:', err);
      setError('导出失败，请稍后重试');
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      <button
        onClick={handleExportPDF}
        disabled={exporting}
        className="inline-flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Download className="h-4 w-4" />
        {exporting ? '导出中...' : '导出 PDF'}
      </button>

      {/* 错误提示 */}
      {error && (
        <div className="fixed top-4 right-4 p-4 text-sm text-red-600 bg-red-50 dark:bg-red-950 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-md z-50">
          {error}
        </div>
      )}
    </>
  );
}