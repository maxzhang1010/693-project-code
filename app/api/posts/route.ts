/**
 * 文章管理 API 路由
 * 路径: /api/posts
 * 方法: GET - 获取所有文章列表
 *       POST - 创建新文章（需要登录）
 */
import { NextRequest, NextResponse } from 'next/server';
import { sessionDb, postDb, userDb } from '@/lib/db';

/**
 * GET /api/posts
 * 功能: 获取所有文章列表（公开接口，无需登录，支持排序）
 * 查询参数:
 *   - sortBy: 排序字段，可选值: 'created_at', 'updated_at' (默认: 'created_at')
 *   - order: 排序顺序，可选值: 'DESC', 'ASC' (默认: 'DESC')
 */
export async function GET(request: NextRequest) {
  try {
    // 获取查询参数
    const searchParams = request.nextUrl.searchParams;
    const sortBy = (searchParams.get('sortBy') as 'created_at' | 'updated_at') || 'created_at';
    const order = (searchParams.get('order') as 'DESC' | 'ASC') || 'DESC';

    // 从数据库获取文章（支持排序）
    const posts = postDb.findAll(sortBy, order);
    return NextResponse.json({ posts });
  } catch (error) {
    console.error('Get posts error:', error);
    return NextResponse.json(
      { error: '获取文章失败' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/posts
 * 功能: 创建新文章（需要用户登录）
 */
export async function POST(request: NextRequest) {
  try {
    // 1. 验证用户身份（需要登录）
    const sessionId = request.cookies.get('session')?.value;

    if (!sessionId) {
      return NextResponse.json(
        { error: '请先登录' },
        { status: 401 }
      );
    }

    // 2. 验证会话有效性
    const session = sessionDb.findById(sessionId);
    if (!session) {
      return NextResponse.json(
        { error: '会话已过期，请重新登录' },
        { status: 401 }
      );
    }

    // 3. 获取用户信息
    const user = userDb.findById(session.user_id);
    if (!user) {
      return NextResponse.json(
        { error: '用户不存在' },
        { status: 401 }
      );
    }

    // 4. 解析请求数据
    const body = await request.json();
    const { title, content } = body;

    // 5. 验证输入数据
    if (!title || !content) {
      return NextResponse.json(
        { error: '标题和内容不能为空' },
        { status: 400 }
      );
    }

    // 6. 创建文章并关联作者 ID
    const post = postDb.create(title, content, user.id);

    // 7. 返回创建成功的响应
    return NextResponse.json({
      success: true,
      post
    });
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json(
      { error: '创建文章失败' },
      { status: 500 }
    );
  }
}
