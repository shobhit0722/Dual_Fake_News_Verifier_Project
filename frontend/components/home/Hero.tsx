"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import Image from "next/image";
import Navbar from "./Navbar";
import { useRouter } from "next/navigation";

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const router = useRouter();

  function handleHeroButtonsClick() {
    router.push("/home");
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const imageVariants = {
    hover: {
      scale: 1.05,
      rotateY: 5,
      rotateX: 2,
    },
  };

  return (
    <section
      className={cn(
        "relative min-h-screen pt-32 pb-20 transition-colors duration-500 overflow-hidden",
        isDark ? "bg-[#141414]" : "bg-gray-50"
      )}
    >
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

      <div className="relative z-30">
        <Navbar />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className={cn(
              "flex items-center justify-center gap-2 text-sm transition-colors",
              isDark ? "text-gray-400" : "text-gray-600"
            )}
            variants={itemVariants}
          >
            <span className="font-semibold">Fake News</span>
            <ArrowRight className="w-3 h-3" />
            <span className="font-semibold">Deep Research</span>
          </motion.div>

          <motion.p
            className={cn(
              "text-sm tracking-wider lowercase transition-colors",
              isDark ? "text-gray-500" : "text-gray-500"
            )}
            variants={itemVariants}
          >
            haaaaawwwwww
          </motion.p>

          <motion.h1
            className={cn(
              "text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight transition-colors",
              isDark ? "text-white" : "text-black"
            )}
            variants={itemVariants}
          >
            Unlocking the Power of AI in Content Authenticity.
          </motion.h1>

          <motion.p
            className={cn(
              "text-lg md:text-xl max-w-2xl mx-auto leading-relaxed transition-colors",
              isDark ? "text-gray-300" : "text-gray-600"
            )}
            variants={itemVariants}
          >
            Unmask misinformation instantly with the world&apos;s most transparent and
            accurate detection platform. We leverage a sophisticated Dual
            Verification approach combining machine learning with real-time
            fact-checking.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            variants={itemVariants}
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                className="rounded-full border border-white"
                onClick={handleHeroButtonsClick}
              >
                Explore Research
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button variant="outline" 
                size="lg" 
                className="rounded-full"
                onClick={handleHeroButtonsClick}>
                Explore ML-Verification
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* 🖼️ Foreground Image */}
        <motion.div
          className="relative mt-20 max-w-5xl mx-auto z-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.div
            whileHover="hover"
            variants={imageVariants}
            style={{ perspective: 1000 }}
          >
            <Image
              src="/images/newspaper.jpg"
              alt="Newspaper illustration"
              width={1200}
              height={600}
              className={cn(
                "rounded-lg shadow-2xl w-full h-auto transition-shadow duration-300",
                isDark ? "shadow-black/50" : "shadow-black/20"
              )}
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
