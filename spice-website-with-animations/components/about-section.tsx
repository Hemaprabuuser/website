"use client";

import { useEffect, useRef, useState } from "react";

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
      title: "Made with Love",
      description:
        "Every blend is crafted with the same love and care that our grandmother put into her recipes.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
      title: "100% Natural",
      description:
        "No artificial colors, preservatives, or additives. Just pure, natural spices.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: "Fresh & Aromatic",
      description:
        "Ground fresh in small batches to preserve the authentic aroma and flavor.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
      title: "Family Recipe",
      description:
        "Recipes passed down through 3 generations, preserving authentic flavors.",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 bg-[#2D1810] text-white relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B35]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4451C]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-[#FF6B35] bg-[#FF6B35]/10 rounded-full border border-[#FF6B35]/20">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
              From Ammi{"'"}s Kitchen
              <br />
              <span className="text-[#FF6B35]">To Your Home</span>
            </h2>
            <p className="text-[#C9A88C] text-lg leading-relaxed mb-6">
              It all started in a small kitchen in Tamil Nadu, where our
              grandmother (Ammi) would carefully blend spices for her family.
              The aroma would fill the entire neighborhood, and neighbors would
              often ask for her secret blends.
            </p>
            <p className="text-[#C9A88C] text-lg leading-relaxed mb-8">
              Today, we continue her legacy, bringing those same authentic
              flavors to kitchens across India. Every packet of Ammi{"'"}s
              Masala carries the warmth of a mother{"'"}s love and the richness
              of traditional recipes.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#FF6B35]">
                  40+
                </div>
                <div className="text-sm text-[#C9A88C]">Years of Trust</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#FF6B35]">
                  50K+
                </div>
                <div className="text-sm text-[#C9A88C]">Happy Families</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#FF6B35]">
                  25+
                </div>
                <div className="text-sm text-[#C9A88C]">Spice Blends</div>
              </div>
            </div>
          </div>

          {/* Right Content - Features */}
          <div
            className={`grid grid-cols-2 gap-6 transition-all duration-700 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-[#3D2518] p-6 rounded-2xl border border-[#4D352A] hover:border-[#FF6B35]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#FF6B35]/10"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-[#FF6B35]/10 rounded-xl flex items-center justify-center text-[#FF6B35] mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-[#C9A88C]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
