/**
 * 用户登录 API 路由
 * 路径: /api/auth/login
 * 方法: POST
 * 功能: 验证用户凭证并创建会话
 */
import { NextRequest, NextResponse } from 'next/server';
import { userDb, sessionDb } from '@/lib/db';
import bcrypt from 'bcrypt';

export async function POST(request: NextRequest) {
  try {
    // 解析请求体中的用户名和密码
    const body = await request.json();
    const { username, password } = body;

    // 验证输入参数
    if (!username || !password) {
      return NextResponse.json(
        { error: '用户名和密码不能为空' },
        { status: 400 }
      );
    }

    // 1. 根据用户名查找用户
    const user = userDb.findByUsername(username);
    if (!user) {
      // 用户不存在时返回统一的错误信息，避免泄露用户存在性
      return NextResponse.json(
        { error: '用户名或密码错误' },
        { status: 401 }
      );
    }

    // 2. 使用 bcrypt 验证密码哈希
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { error: '用户名或密码错误' },
        { status: 401 }
      );
    }

    // 3. 创建会话 (session)，设置7天后过期
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);
    const sessionId = sessionDb.create(user.id, expiresAt);

    // 4. 构建成功响应并设置会话 cookie
    const response = NextResponse.json({
      success: true,
      user: { id: user.id, username: user.username } // 不返回密码等敏感信息
    });

    // 设置 HTTP-only cookie，增强安全性
    response.cookies.set('session', sessionId, {
      httpOnly: true,      // 防止 JavaScript 访问
      secure: process.env.NODE_ENV === 'production', // 生产环境启用 HTTPS
      sameSite: 'lax',     // 防止 CSRF 攻击
      expires: expiresAt,  // 设置过期时间
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: '登录失败' },
      { status: 500 }
    );
  }
}
