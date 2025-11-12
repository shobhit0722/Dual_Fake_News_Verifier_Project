"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { Book } from "lucide-react";
import Navbar from "@/components/home/Navbar";

export default function NotFound() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const router = useRouter();

  function handleRedirect() {
    router.push("/");
  }

  return (
    <section
      className={cn(
        "relative flex flex-col items-center justify-center min-h-screen px-6 text-center transition-colors duration-500 overflow-hidden",
        isDark ? "bg-[#0d0d0d] text-white" : "bg-gray-50 text-gray-800"
      )}
    >
      <div className="relative z-30 w-full">
        <Navbar />
      </div>

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(${
              isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.05)"
            } 1px, transparent 1px),
            linear-gradient(90deg, ${
              isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.05)"
            } 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />
      <div
        className={cn(
          "absolute w-[400px] h-[400px] rounded-full blur-3xl opacity-30",
          isDark ? "bg-gray-500/40" : "bg-black/30"
        )}
      ></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="z-10 space-y-8"
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center space-y-4"
        >
          <Book
            className={cn(
              "w-16 h-16 duration-300",
              isDark ? "text-white" : "text-black"
            )}
          />
          <h1 className="text-6xl font-bold tracking-tight">404</h1>
          <p
            className={cn(
              "text-lg max-w-md leading-relaxed",
              isDark ? "text-gray-400" : "text-gray-600"
            )}
          >
            You&apos;ve drifted beyond verified reality.
            <br /> Let&apos;s take you back to truth.
          </p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={handleRedirect}
            size="lg"
            className={cn(
              "rounded-full px-6 py-3 font-semibold duration-100 border",
              isDark
                ? "bg-white text-black border-white hover:bg-gray-200"
                : "bg-black text-white border-black hover:bg-gray-800"
            )}
          >
            Return to Landing Page
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
