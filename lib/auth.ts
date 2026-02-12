/**
 * 认证工具库
 * 功能: 提供用户认证相关的工具函数，用于服务端组件和 API 路由
 */
import { cookies } from 'next/headers';
import { userDb, sessionDb } from './db';

/**
 * 用户接口定义
 */
export interface User {
  id: number;        // 用户ID
  username: string;  // 用户名
}

/**
 * 获取当前登录用户信息
 * 功能: 从 cookie 中读取会话信息，验证并返回当前用户
 * @returns 当前用户对象（如果已登录）或 null（如果未登录）
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    // 1. 从请求的 cookie 中获取会话 ID
    const cookieStore = await cookies();
    const sessionId = cookieStore.get('session')?.value;

    // 2. 检查是否存在会话 cookie
    if (!sessionId) {
      return null; // 未登录
    }

    // 3. 验证会话有效性（检查是否过期）
    const session = sessionDb.findById(sessionId);
    if (!session) {
      return null; // 会话无效或已过期
    }

    // 4. 根据会话中的用户ID查找用户信息
    const user = userDb.findById(session.user_id);
    if (!user) {
      return null; // 用户不存在（可能已被删除）
    }

    // 5. 返回用户信息（不包含敏感数据）
    return {
      id: user.id,
      username: user.username,
    };
  } catch (error) {
    console.error('Error getting current user:', error);
    return null; // 发生错误时返回 null
  }
}

/**
 * 要求用户必须登录的验证函数
 * 功能: 如果用户未登录，则抛出错误
 * @returns 当前用户对象
 * @throws 如果用户未登录，抛出 'Authentication required' 错误
 */
export async function requireAuth(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Authentication required');
  }
  return user;
}

/**
 * 用户登录函数
 * 功能: 验证用户凭证并创建会话
 * @param username - 用户名
 * @param password - 密码
 * @returns 登录成功返回用户信息和会话ID，失败返回 null
 */
export async function login(username: string, password: string): Promise<{ user: User; sessionId: string } | null> {
  try {
    // 1. 根据用户名查找用户
    const user = userDb.findByUsername(username);
    if (!user) {
      return null; // 用户不存在
    }

    // 2. 动态导入 bcrypt 模块（减少初始包大小）
    const bcrypt = await import('bcrypt');
    // 验证密码哈希
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return null; // 密码错误
    }

    // 3. 创建新会话，设置7天有效期
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);
    const sessionId = sessionDb.create(user.id, expiresAt);

    // 4. 返回用户信息和会话ID
    return {
      user: {
        id: user.id,
        username: user.username,
      },
      sessionId, // 会话ID需要由调用者设置到 cookie 中
    };
  } catch (error) {
    console.error('Error during login:', error);
    return null;
  }
}

/**
 * 用户登出函数
 * 功能: 销毁当前用户的会话
 */
export async function logout(): Promise<void> {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get('session')?.value;

    // 如果存在会话，从数据库中删除
    if (sessionId) {
      sessionDb.delete(sessionId);
    }
    // 注意: 这里只删除数据库中的会话记录
    // 客户端 cookie 的清除需要在响应中设置
  } catch (error) {
    console.error('Error during logout:', error);
  }
}