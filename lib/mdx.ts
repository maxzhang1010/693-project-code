import { compile } from '@mdx-js/mdx';

/**
 * 编译 MDX 内容
 * 
 * @param content - 原始 MDX 字符串内容
 * @returns 编译后的 JavaScript 代码字符串（函数体格式）
 * 
 * @description
 * 使用 @mdx-js/mdx 将 MDX 字符串编译为可以在运行时执行的 JavaScript 代码。
 * 输出格式为 'function-body'，方便后续通过 new Function() 执行。
 */
export async function compileMDX(content: string) {
  const code = String(
    await compile(content, {
      outputFormat: 'function-body',
    })
  );
  return code;
}
