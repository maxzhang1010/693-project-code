/**
 * 用户登出 API 路由
 * 路径: /api/auth/logout
 * 方法: POST
 * 功能: 销毁用户会话并清除 cookie
 */
import { NextRequest, NextResponse } from 'next/server';
import { sessionDb } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    // 从 cookie 中获取会话 ID
    const sessionId = request.cookies.get('session')?.value;

    // 如果存在会话，从数据库中删除
    if (sessionId) {
      sessionDb.delete(sessionId);
    }

    // 构建成功响应并清除客户端 cookie
    const response = NextResponse.json({ success: true });
    response.cookies.delete('session'); // 清除会话 cookie

    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { error: '登出失败' },
      { status: 500 }
    );
  }
}
