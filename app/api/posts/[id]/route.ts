/**
 * 单个文章管理 API 路由
 * 路径: /api/posts/[id]
 * 方法: GET - 获取单个文章详情
 *       PUT - 更新文章（需要登录且是作者）
 *       DELETE - 删除文章（需要登录且是作者）
 */
import { NextRequest, NextResponse } from 'next/server';
import { postDb } from '@/lib/db';

/**
 * GET /api/posts/[id]
 * 功能: 根据文章 ID 获取单个文章详情（公开接口）
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. 从路由参数中获取文章 ID
    const { id } = await params;

    // 2. 根据 ID 查找文章（需要转换为数字类型）
    const post = postDb.findById(parseInt(id));

    // 3. 检查文章是否存在
    if (!post) {
      return NextResponse.json(
        { error: '文章不存在' },
        { status: 404 }
      );
    }

    // 4. 返回文章详情
    return NextResponse.json({ post });
  } catch (error) {
    console.error('Get post error:', error);
    return NextResponse.json(
      { error: '获取文章失败' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/posts/[id]
 * 功能: 更新指定文章（需要登录且是文章作者）
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. 获取文章 ID 和会话信息
    const { id } = await params;
    const sessionId = request.cookies.get('session')?.value;

    // 2. 验证用户是否登录
    if (!sessionId) {
      return NextResponse.json(
        { error: '请先登录' },
        { status: 401 }
      );
    }

    // 3. 动态导入数据库模块（避免循环依赖）
    const { sessionDb, userDb } = await import('@/lib/db');
    const session = sessionDb.findById(sessionId);

    // 4. 验证会话有效性
    if (!session) {
      return NextResponse.json(
        { error: '会话已过期，请重新登录' },
        { status: 401 }
      );
    }

    // 5. 解析更新数据
    const body = await request.json();
    const { title, content } = body;

    // 6. 验证输入数据
    if (!title || !content) {
      return NextResponse.json(
        { error: '标题和内容不能为空' },
        { status: 400 }
      );
    }

    // 7. 查找要更新的文章
    const post = postDb.findById(parseInt(id));

    if (!post) {
      return NextResponse.json(
        { error: '文章不存在' },
        { status: 404 }
      );
    }

    // 8. 权限检查：只有文章作者可以修改
    if (post.author_id !== session.user_id) {
      return NextResponse.json(
        { error: '无权限修改此文章' },
        { status: 403 }
      );
    }

    // 9. 执行更新操作
    const updatedPost = postDb.update(parseInt(id), title, content);

    // 10. 返回更新成功的响应
    return NextResponse.json({
      success: true,
      post: updatedPost
    });
  } catch (error) {
    console.error('Update post error:', error);
    return NextResponse.json(
      { error: '更新文章失败' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/posts/[id]
 * 功能: 删除指定文章（需要登录且是文章作者）
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. 获取文章 ID 和会话信息
    const { id } = await params;
    const sessionId = request.cookies.get('session')?.value;

    // 2. 验证用户是否登录
    if (!sessionId) {
      return NextResponse.json(
        { error: '请先登录' },
        { status: 401 }
      );
    }

    // 3. 动态导入数据库模块（避免循环依赖）
    const { sessionDb } = await import('@/lib/db');
    const session = sessionDb.findById(sessionId);

    // 4. 验证会话有效性
    if (!session) {
      return NextResponse.json(
        { error: '会话已过期，请重新登录' },
        { status: 401 }
      );
    }

    // 5. 查找要删除的文章
    const post = postDb.findById(parseInt(id));

    if (!post) {
      return NextResponse.json(
        { error: '文章不存在' },
        { status: 404 }
      );
    }

    // 6. 权限检查：只有文章作者可以删除
    if (post.author_id !== session.user_id) {
      return NextResponse.json(
        { error: '无权限删除此文章' },
        { status: 403 }
      );
    }

    // 7. 执行删除操作
    postDb.delete(parseInt(id));

    // 8. 返回删除成功的响应
    return NextResponse.json({
      success: true
    });
  } catch (error) {
    console.error('Delete post error:', error);
    return NextResponse.json(
      { error: '删除文章失败' },
      { status: 500 }
    );
  }
}
