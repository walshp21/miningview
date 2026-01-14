"use client";

import Link from "next/link";
import { Moon, Sun, TrendingUp } from "lucide-react";
import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

export function Navigation() {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 border-b border-orange-200/50 bg-white/80 backdrop-blur-md dark:border-gray-700 dark:bg-gray-900/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold">
            <div className="rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 p-2">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <span className="hidden text-xl text-gray-900 dark:text-white sm:inline">
              Base Metals Tracker
            </span>
            <span className="text-xl text-gray-900 dark:text-white sm:hidden">
              BMT
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className={cn(
                "text-sm font-medium transition-colors hover:text-orange-600 dark:hover:text-orange-400",
                "text-gray-900 dark:text-white"
              )}
            >
              Base Metals
            </Link>
            <Link
              href="/precious-metals"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-orange-600 dark:text-gray-400 dark:hover:text-orange-400"
            >
              Precious Metals
            </Link>
            <Link
              href="/charts"
              className="hidden text-sm font-medium text-gray-600 transition-colors hover:text-orange-600 dark:text-gray-400 dark:hover:text-orange-400 sm:inline"
            >
              Charts
            </Link>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-lg p-2 transition-colors hover:bg-orange-100 dark:hover:bg-gray-800"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-amber-500" />
              ) : (
                <Moon className="h-5 w-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
