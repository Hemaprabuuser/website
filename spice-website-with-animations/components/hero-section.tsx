"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChiliParticles } from "@/components/chili-particles";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFFAF5] via-[#FFF5EB] to-[#FEF3E7]">
      <ChiliParticles />

      {/* Decorative spice bowls */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-[#FF6B35]/10 rounded-full blur-2xl" />
      <div className="absolute bottom-32 right-20 w-32 h-32 bg-[#D4451C]/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-10 w-20 h-20 bg-[#F59E0B]/10 rounded-full blur-xl" />

      <div className="container mx-auto px-4 z-10 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Tagline */}
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-[#D4451C] bg-[#FF6B35]/10 rounded-full border border-[#FF6B35]/20">
            Authentic Indian Spices Since 1985
          </span>

          {/* Main Heading */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-[#2D1810] mb-6 leading-tight">
            <span className="block">Ammi{"'"}s</span>
            <span className="text-[#FF6B35] relative">
              Masala
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path
                  d="M2 8C50 2 150 2 198 8"
                  stroke="#FF6B35"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-[#8B5A3C] max-w-2xl mx-auto mb-8 leading-relaxed">
            Experience the warmth of a mother{"'"}s kitchen with our handcrafted
            spice blends. Made with love, tradition, and the finest ingredients.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={scrollToProducts}
              size="lg"
              className="bg-[#FF6B35] hover:bg-[#D4451C] text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow"
            >
              Explore Our Spices
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35] hover:text-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 bg-transparent"
              onClick={() =>
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Our Story
            </Button>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-[#8B5A3C]">
            <div className="flex items-center gap-2">
              <svg
                className="w-6 h-6 text-[#FF6B35]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">100% Natural</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-6 h-6 text-[#FF6B35]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">No Preservatives</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-6 h-6 text-[#FF6B35]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">Family Recipes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-[#FF6B35]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
