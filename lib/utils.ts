import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * 合并 Tailwind CSS 类名的工具函数
 * 自动处理类名冲突，确保后面的类名优先
 *
 * @param inputs - 类名数组，可以是字符串、对象或数组
 * @returns 合并后的类名字符串
 *
 * @example
 * cn('px-2 py-1', 'px-4') // 返回 'py-1 px-4' (px-4 会覆盖 px-2)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
