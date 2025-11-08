"use client";
import { Brain, X } from "lucide-react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { useState } from "react";
import { ThemeToggleButton } from "../skiper/ModeToogle";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navItems = [
    { title: "Prices", redirect: "/prices", description: "Subscription Page" },
    { title: "Research", redirect: "/home", description: "Research Page" },
    {
      title: "Documentation",
      redirect: "https://github.com/pulkit777exe/haawww/blob/main/README.md",
      description: "Docs Page"
    },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <motion.header
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className={cn(
            "relative rounded-full backdrop-blur-md transition-all duration-300",
            isScrolled
              ? isDark
                ? "bg-white/10 shadow-lg border border-white/20 shadow-black/20"
                : "bg-white/90 shadow-lg border border-gray-200/50"
              : isDark
              ? "bg-white/5 shadow-md border border-white/10 shadow-black/10"
              : "bg-white/70 shadow-md border border-gray-200/30"
          )}
          layout
        >
          <div className="flex items-center justify-between px-6 py-3">
            <motion.a
              href="/"
              className="flex items-center gap-2 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <Brain
                className={cn(
                  "w-5 h-5 transition-colors",
                  isDark ? "text-white" : "text-black"
                )}
              />
              <span
                className={cn(
                  "font-semibold text-base sm:inline transition-colors",
                  isDark ? "text-white" : "text-black"
                )}
              >
                Haawww
              </span>
            </motion.a>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <motion.a
                  key={item.title}
                  href={item.redirect}
                  title={item.description}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-full transition-colors relative",
                    isDark
                      ? "text-gray-300 hover:text-white"
                      : "text-gray-600 hover:text-black"
                  )}
                  whileHover={{
                    backgroundColor: isDark
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.05)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.title}
                </motion.a>
              ))}
              <motion.div className="flex items-center">
                <span
                  className={cn(
                    "transition-colors",
                    isDark ? "text-gray-600" : "text-gray-400"
                  )}
                >
                  <span className="px-2">|</span>
                </span>
                <div>
                  <ThemeToggleButton />
                </div>
              </motion.div>
            </nav>

            <motion.button
              className={cn(
                "md:hidden p-2 rounded-full transition-colors",
                isDark ? "hover:bg-white/10" : "hover:bg-gray-100"
              )}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Menu"
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? (
                <X
                  className={cn(
                    "w-5 h-5",
                    isDark ? "text-white" : "text-black"
                  )}
                />
              ) : (
                <svg
                  className={cn(
                    "w-5 h-5",
                    isDark ? "text-white" : "text-black"
                  )}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </motion.button>
          </div>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className={cn(
                "fixed inset-0 backdrop-blur-sm z-40 md:hidden",
                isDark ? "bg-black/40" : "bg-black/20"
              )}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMobileMenu}
            />

            <motion.div
              className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-full max-w-xs px-4 md:hidden"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className={cn(
                  "backdrop-blur-md rounded-2xl shadow-xl border overflow-hidden",
                  isDark
                    ? "bg-slate-800/95 border-white/10 shadow-black/20"
                    : "bg-white/95 border-gray-200/50"
                )}
              >
                <nav className="py-2">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.title}
                      href={item.redirect}
                      className={cn(
                        "block px-6 py-3 text-base font-medium transition-colors",
                        isDark
                          ? "text-gray-300 hover:bg-white/10 hover:text-white"
                          : "text-gray-700 hover:bg-gray-50 hover:text-black"
                      )}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={toggleMobileMenu}
                    >
                      {item.title}
                    </motion.a>
                  ))}
                  <div className="px-6 py-3 flex items-center justify-between">
                    <span
                      className={cn(
                        "text-sm font-medium",
                        isDark ? "text-gray-400" : "text-gray-600"
                      )}
                    >
                      Theme
                    </span>
                    <ThemeToggleButton className="size-10 p-2" />
                  </div>
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
