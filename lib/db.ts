/**
 * 数据库核心模块
 * 功能: 提供 SQLite 数据库连接和 CRUD 操作
 * 使用 better-sqlite3 作为数据库驱动
 */
import Database from 'better-sqlite3';
import bcrypt from 'bcrypt';
import path from 'path';

// 数据库文件路径 - 存储在项目根目录的 data 文件夹中
const dbPath = path.join(process.cwd(), 'data', 'app.db');

// 确保数据目录存在（使用 CommonJS 的 fs 模块）
import fs from 'fs';
const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true }); // 递归创建目录
}

// 创建数据库连接实例
const db = new Database(dbPath);
// 启用 WAL (Write-Ahead Logging) 模式，提高并发性能
db.pragma('journal_mode = WAL');

/**
 * 初始化数据库表结构
 * 功能: 创建应用所需的所有数据表（如果不存在）
 */
export function initDatabase() {
  // 1. 创建用户表 - 存储用户账户信息
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,      -- 用户ID，自增主键
      username TEXT UNIQUE NOT NULL,             -- 用户名，唯一且不能为空
      password TEXT NOT NULL,                    -- 密码哈希值
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP -- 创建时间
    )
  `);

  // 2. 创建文章表 - 存储文章内容
  db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,      -- 文章ID，自增主键
      title TEXT NOT NULL,                       -- 文章标题
      content TEXT NOT NULL,                     -- 文章内容
      author_id INTEGER NOT NULL,                -- 作者ID，外键关联用户表
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP, -- 创建时间
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP, -- 更新时间
      FOREIGN KEY (author_id) REFERENCES users(id) -- 外键约束
    )
  `);

  // 3. 创建会话表 - 存储用户登录会话
  db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,                       -- 会话ID，使用base64编码的字符串
      user_id INTEGER NOT NULL,                  -- 用户ID，外键关联用户表
      expires_at DATETIME NOT NULL,              -- 过期时间
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP, -- 创建时间
      FOREIGN KEY (user_id) REFERENCES users(id) -- 外键约束
    )
  `);

  // 4. 创建默认管理员账户（如果不存在）
  const defaultAdmin = db.prepare('SELECT * FROM users WHERE username = ?').get('admin');
  if (!defaultAdmin) {
    // 使用 bcrypt 对默认密码进行哈希处理
    const passwordHash = bcrypt.hashSync('111111', 10);
    db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run('admin', passwordHash);
    console.log('Default admin user created: admin / 111111');
  }
}

// 应用启动时自动初始化数据库
initDatabase();

/**
 * 用户相关数据库操作
 * 提供对 users 表的 CRUD 操作
 */
export const userDb = {
  /**
   * 根据用户名查找用户
   * @param username - 用户名
   * @returns 用户对象（包含密码哈希）或 undefined
   */
  findByUsername: (username: string) => {
    return db.prepare('SELECT * FROM users WHERE username = ?').get(username) as {
      id: number;
      username: string;
      password: string;  // 密码哈希值
      created_at: string;
    } | undefined;
  },

  /**
   * 根据用户ID查找用户（不返回密码）
   * @param id - 用户ID
   * @returns 用户对象（不包含密码）或 undefined
   */
  findById: (id: number) => {
    return db.prepare('SELECT id, username, created_at FROM users WHERE id = ?').get(id) as {
      id: number;
      username: string;
      created_at: string;
    } | undefined;
  },

  /**
   * 创建新用户
   * @param username - 用户名
   * @param password - 明文密码（会自动哈希）
   * @returns 新创建的用户对象
   */
  create: (username: string, password: string) => {
    // 使用 bcrypt 对密码进行哈希处理（盐值轮数: 10）
    const passwordHash = bcrypt.hashSync(password, 10);
    const result = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run(username, passwordHash);
    // 返回新创建的用户信息
    return userDb.findById(result.lastInsertRowid as number);
  },
};

/**
 * 会话 (Session) 相关数据库操作
 * 提供对 sessions 表的 CRUD 操作，用于用户登录状态管理
 */
export const sessionDb = {
  /**
   * 创建新的用户会话
   * @param userId - 用户ID
   * @param expiresAt - 会话过期时间
   * @returns 生成的会话ID
   */
  create: (userId: number, expiresAt: Date) => {
    // 生成唯一的会话ID：用户ID + 时间戳 + 随机数，然后进行base64编码
    const sessionId = Buffer.from(`${userId}-${Date.now()}-${Math.random()}`).toString('base64');
    db.prepare('INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)').run(
      sessionId,
      userId,
      expiresAt.toISOString() // 存储为 ISO 格式字符串
    );
    return sessionId;
  },

  /**
   * 根据会话ID查找有效的会话
   * @param sessionId - 会话ID
   * @returns 会话对象（如果存在且未过期）或 undefined
   */
  findById: (sessionId: string) => {
    const now = new Date().toISOString(); // 当前时间
    return db.prepare('SELECT * FROM sessions WHERE id = ? AND expires_at > ?').get(sessionId, now) as {
      id: string;
      user_id: number;
      expires_at: string;
      created_at: string;
    } | undefined;
  },

  /**
   * 删除指定会话
   * @param sessionId - 要删除的会话ID
   */
  delete: (sessionId: string) => {
    db.prepare('DELETE FROM sessions WHERE id = ?').run(sessionId);
  },

  /**
   * 删除用户的所有会话（用于强制登出等场景）
   * @param userId - 用户ID
   */
  deleteByUserId: (userId: number) => {
    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(userId);
  },
};

/**
 * 文章相关数据库操作
 * 提供对 posts 表的 CRUD 操作，支持关联查询作者信息
 */
export const postDb = {
  /**
   * 获取所有文章（支持多种排序方式）
   * @param sortBy - 排序字段，可选值: 'created_at', 'updated_at'
   * @param order - 排序顺序，可选值: 'DESC' (降序), 'ASC' (升序)
   * @returns 文章数组，包含作者用户名
   */
  findAll: (sortBy: 'created_at' | 'updated_at' = 'created_at', order: 'DESC' | 'ASC' = 'DESC') => {
    // 验证排序参数
    const validSortFields = ['created_at', 'updated_at'];
    const validOrders = ['DESC', 'ASC'];

    const sortField = validSortFields.includes(sortBy) ? sortBy : 'created_at';
    const sortOrder = validOrders.includes(order) ? order : 'DESC';

    return db.prepare(`
      SELECT p.*, u.username as author_name
      FROM posts p
      JOIN users u ON p.author_id = u.id  -- 关联用户表获取作者名
      ORDER BY p.${sortField} ${sortOrder} -- 动态排序
    `).all() as Array<{
      id: number;
      title: string;
      content: string;
      author_id: number;
      author_name: string;  // 通过 JOIN 获取的作者用户名
      created_at: string;
      updated_at: string;
    }>;
  },

  /**
   * 根据文章ID查找单个文章
   * @param id - 文章ID
   * @returns 文章对象（包含作者信息）或 undefined
   */
  findById: (id: number) => {
    return db.prepare(`
      SELECT p.*, u.username as author_name
      FROM posts p
      JOIN users u ON p.author_id = u.id
      WHERE p.id = ?
    `).get(id) as {
      id: number;
      title: string;
      content: string;
      author_id: number;
      author_name: string;
      created_at: string;
      updated_at: string;
    } | undefined;
  },

  /**
   * 创建新文章
   * @param title - 文章标题
   * @param content - 文章内容
   * @param authorId - 作者ID
   * @returns 新创建的文章对象
   */
  create: (title: string, content: string, authorId: number) => {
    const result = db.prepare('INSERT INTO posts (title, content, author_id) VALUES (?, ?, ?)').run(
      title,
      content,
      authorId
    );
    // 返回新创建的文章详情
    return postDb.findById(result.lastInsertRowid as number);
  },

  /**
   * 更新文章
   * @param id - 要更新的文章ID
   * @param title - 新标题
   * @param content - 新内容
   * @returns 更新后的文章对象
   */
  update: (id: number, title: string, content: string) => {
    db.prepare('UPDATE posts SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(
      title,
      content,
      id
    );
    // 返回更新后的文章详情
    return postDb.findById(id);
  },

  /**
   * 删除文章
   * @param id - 要删除的文章ID
   * @returns SQLite 执行结果
   */
  delete: (id: number) => {
    return db.prepare('DELETE FROM posts WHERE id = ?').run(id);
  },
};

// 导出数据库连接实例（供其他模块使用）
export default db;
