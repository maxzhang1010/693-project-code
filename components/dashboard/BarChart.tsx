'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SimpleBarChartProps {
  /** 图表数据数组 */
  data: Array<{ name: string; value: number }>;
  /** 图表标题（可选） */
  title?: string;
}

/**
 * 简单柱状图组件
 * 
 * @description
 * 基于 Recharts 封装的响应式柱状图组件。
 * 包含：
 * - X轴、Y轴
 * - 网格线
 * - 悬停提示
 * - 自动适应容器宽度
 */
export default function SimpleBarChart({ data, title }: SimpleBarChartProps) {
  return (
    <div className="space-y-4">
      {title && <h3 className="text-lg font-semibold">{title}</h3>}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="var(--color-primary)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
