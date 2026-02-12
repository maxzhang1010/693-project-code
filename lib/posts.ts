/**
 * 文章服务库
 * 功能: 提供文章相关的业务逻辑封装，对数据库操作进行错误处理
 */
import { postDb } from './db';

/**
 * 文章接口定义
 */
export interface Post {
  id: number;           // 文章ID
  title: string;        // 文章标题
  content: string;      // 文章内容
  author_id: number;    // 作者ID
  author_name: string;  // 作者用户名（通过 JOIN 查询获得）
  created_at: string;   // 创建时间
  updated_at: string;   // 更新时间
}

/**
 * 获取单个文章
 * @param id - 文章ID
 * @returns 文章对象或 null（如果不存在或出错）
 */
export async function getPost(id: number): Promise<Post | null> {
  try {
    const post = postDb.findById(id);
    return post || null; // 确保返回 null 而不是 undefined
  } catch (error) {
    console.error('Error fetching post:', error);
    return null; // 发生错误时返回 null
  }
}

/**
 * 获取所有文章列表
 * @returns 文章数组（按创建时间倒序排列）
 */
export async function getAllPosts(): Promise<Post[]> {
  try {
    return postDb.findAll();
  } catch (error) {
    console.error('Error fetching posts:', error);
    return []; // 发生错误时返回空数组
  }
}

/**
 * 创建新文章
 * @param title - 文章标题
 * @param content - 文章内容
 * @param authorId - 作者ID
 * @returns 新创建的文章对象或 null（如果创建失败）
 */
export async function createPost(title: string, content: string, authorId: number): Promise<Post | null> {
  try {
    return postDb.create(title, content, authorId) || null;
  } catch (error) {
    console.error('Error creating post:', error);
    return null;
  }
}

/**
 * 更新文章
 * @param id - 要更新的文章ID
 * @param title - 新标题
 * @param content - 新内容
 * @returns 更新后的文章对象或 null（如果更新失败）
 */
export async function updatePost(id: number, title: string, content: string): Promise<Post | null> {
  try {
    return postDb.update(id, title, content) || null;
  } catch (error) {
    console.error('Error updating post:', error);
    return null;
  }
}

/**
 * 删除文章
 * @param id - 要删除的文章ID
 * @returns 删除成功返回 true，失败返回 false
 */
export async function deletePost(id: number): Promise<boolean> {
  try {
    postDb.delete(id);
    return true;
  } catch (error) {
    console.error('Error deleting post:', error);
    return false;
  }
}