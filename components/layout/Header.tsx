"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Search,
  Home,
  LayoutDashboard,
  Menu,
  X,
  LogIn,
  LogOut,
  FileText,
  User,
  Moon,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

/**
 * 顶部导航栏组件
 *
 * @description
 * 包含：
 * - 响应式导航菜单（桌面端水平布局，移动端折叠菜单）
 * - Logo 和品牌标识
 * - 导航链接配置
 * - 登录/登出功能
 * - 主题切换功能
 */
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<{ id: number; username: string } | null>(
    null,
  );
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  const fetchUser = () => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data.user))
      .catch((error) => {
        console.error("Failed to fetch user:", error);
        setUser(null);
      });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    // 初始获取用户信息
    fetchUser();
  }, []);

  // 监听路由变化，重新获取用户信息（防抖处理）
  useEffect(() => {
    // 只在特定路由变化时重新获取用户信息
    const shouldRefresh = pathname && !pathname.startsWith("/api");
    if (shouldRefresh) {
      const timer = setTimeout(() => {
        fetchUser();
      }, 100); // 100ms 防抖

      return () => clearTimeout(timer);
    }
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/";
  };

  const navItems = [
    { href: "/", label: "首页", icon: Home },
    { href: "/knowledge", label: "知识库", icon: BookOpen },
    { href: "/dashboard", label: "仪表盘", icon: LayoutDashboard },
    { href: "/search", label: "搜索", icon: Search },
    { href: "/posts", label: "私人文章", icon: FileText },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <BookOpen className="h-6 w-6" />
            <span>KnowledgeHub</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {/* 主题切换按钮 */}
          {mounted && (
            <button
              className="p-2 rounded-md hover:bg-accent transition-colors"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          )}

          {/* 用户信息或登录按钮 */}
          {user ? (
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span className="text-sm font-medium">{user.username}</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 rounded-md hover:bg-accent transition-colors"
                aria-label="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <LogIn className="h-4 w-4" />
              登录
            </Link>
          )}

          <button
            className="md:hidden p-2 rounded-md hover:bg-accent transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden border-t",
          mobileMenuOpen ? "block" : "hidden",
        )}
      >
        <nav className="container py-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-md hover:bg-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}

          {/* 移动端用户信息 */}
          {user ? (
            <div className="px-4 py-3 border-t mt-2">
              <div className="flex items-center gap-2 mb-2">
                <User className="h-4 w-4" />
                <span className="font-medium">{user.username}</span>
              </div>
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-md hover:bg-accent transition-colors text-sm"
              >
                <LogOut className="h-4 w-4" />
                登出
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-3 px-4 py-3 rounded-md hover:bg-accent transition-colors border-t mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <LogIn className="h-5 w-5" />
              <span className="font-medium">登录</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
