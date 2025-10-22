import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";

const Hero = () => {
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
        <div className="max-w-3xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="font-semibold">Fake News</span>
            <ArrowRight className="w-3 h-3" />
            <span className="font-semibold">Deep Research</span>
          </div>

          <p className="text-sm tracking-wider text-muted-foreground uppercase">
            Dual Verfication News Verfication Platform
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
            The reasoning infrastructure for your next strategic breakthrough.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Lorem Lorem is a product and intelligence company focusing on
            building the decision layer for the enterprise, empowering product
            teams to make confident, market-shaping decisions by turning
            fragmented knowledge into a single source of truth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="rounded-full px-8">
              Explore Research
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8">
              Explore ML-Verification
            </Button>
          </div>
        </div>

        <div className="relative mt-20 max-w-5xl mx-auto">
          <Image
            src="/images/newspaper.jpg"
            alt="3D Wireframe Infrastructure Visualization"
            width={1000}
            height={1000}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
