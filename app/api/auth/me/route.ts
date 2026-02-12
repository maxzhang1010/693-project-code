/**
 * 获取当前用户信息 API 路由
 * 路径: /api/auth/me
 * 方法: GET
 * 功能: 根据会话 cookie 获取当前登录用户信息
 */
import { NextRequest, NextResponse } from 'next/server';
import { sessionDb, userDb } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // 1. 从 cookie 中获取会话 ID
    const sessionId = request.cookies.get('session')?.value;

    // 2. 检查是否存在会话 cookie
    if (!sessionId) {
      return NextResponse.json(
        { user: null }, // 未登录状态
        { status: 200 }
      );
    }

    // 3. 根据会话 ID 查找会话记录
    const session = sessionDb.findById(sessionId);
    if (!session) {
      // 会话不存在或已过期
      return NextResponse.json(
        { user: null },
        { status: 200 }
      );
    }

    // 4. 根据会话中的用户 ID 查找用户信息
    const user = userDb.findById(session.user_id);
    if (!user) {
      // 用户已被删除但会话仍存在
      return NextResponse.json(
        { user: null },
        { status: 200 }
      );
    }

    // 5. 返回用户信息（不包含敏感数据）
    return NextResponse.json({
      user: { id: user.id, username: user.username }
    });
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { user: null },
      { status: 200 }
    );
  }
}
