"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { redirect } from "next/navigation";

function handleClickOnRoom () {
 redirect("/home")
}

const Hero = () => {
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
    <section className="relative min-h-screen pt-32 pb-20">
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
            `,
          backgroundSize: "50px 50px",
        }}
      />

      <Navbar />
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-3xl mx-auto text-center space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="flex items-center justify-center gap-2 text-sm text-muted-foreground"
            variants={itemVariants}
          >
            <span className="font-semibold">Fake News</span>
            <ArrowRight className="w-3 h-3" />
            <span className="font-semibold">Deep Research</span>
          </motion.div>

          <motion.p
            className="text-sm tracking-wider text-muted-foreground lowercase"
            variants={itemVariants}
          >
            haaaaawwwwww
          </motion.p>

          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
            variants={itemVariants}
          >
            Unlocking the Power of AI in Content Authenticity.
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Unmask misinformation instantly with the worlds most transparent and
            accurate detection platform. We leverage a sophisticated Dual
            Verification approach that combines cutting-edge machine learning
            with real-time fact-checking, exactly as requested.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" className="rounded-full px-8" onClick={handleClickOnRoom}>
                Explore Research
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="outline" size="lg" className="rounded-full px-8" onClick={handleClickOnRoom}>
                Explore ML-Verification
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mt-20 max-w-5xl mx-auto"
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
              alt="3D Wireframe Infrastructure Visualization"
              width={1000}
              height={1000}
              className="rounded-lg shadow-2xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;