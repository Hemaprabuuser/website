"use client";

import { useEffect, useRef, useState } from "react";
import { ProductCard } from "./product-card";

const products = [
  {
    name: "Super Garam Masala",
    tamilName: "சூப்பர் கரம் மசாலா",
    description:
      "A premium blend of aromatic spices perfect for curries, biryanis, and gravies. Made from hand-picked whole spices.",
    price: "₹85",
    weight: "100g",
    image:
      "/images/images.jpg",
    color: "#2E7D32",
  },
  {
    name: "Garam Masala",
    tamilName: "கரம் மசாலா",
    description:
      "Traditional spice blend with the authentic taste of India. Perfect for adding warmth and depth to any dish.",
    price: "₹75",
    weight: "100g",
    image:
      "/images/sakthi-masala-garam-masala-1000x1000.png",
    color: "#C62828",
  },
  {
    name: "Super Garam Masala Premium",
    tamilName: "சூப்பர் கரம் மசாலா பிரீமியம்",
    description:
      "Our finest garam masala blend with extra cardamom and cinnamon. For those who appreciate premium quality.",
    price: "₹120",
    weight: "200g",
    image:
      "/images/super-garam-masala.jpg",
    color: "#1B5E20",
  },
  {
    name: "Biriyani Masala",
    tamilName: "பிரியாணி மசாலா",
    description:
      "The secret to perfect biryani. A special blend that brings out the authentic Hyderabadi and Lucknowi flavors.",
    price: "₹65",
    weight: "50g",
    image:
      "/images/100286350-4-sakthi-masala-biriyani.webp",
    color: "#1565C0",
  },
];

export function ProductsSection() {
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

  return (
    <section
      id="products"
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-white to-[#FEF3E7]"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-[#D4451C] bg-[#FF6B35]/10 rounded-full">
            Our Collection
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D1810] mb-4">
            Premium Spice Blends
          </h2>
          <p className="text-[#8B5A3C] max-w-2xl mx-auto text-lg">
            Each blend is crafted with love, using recipes passed down through
            generations. Taste the difference of authentic homemade masalas.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.name}
              className={`transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <ProductCard {...product} delay={index * 150} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-16 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-[#8B5A3C] mb-4">
            Can{"'"}t find what you{"'"}re looking for?
          </p>
          <a
            href="https://wa.me/919876543210?text=Hi!%20I%20would%20like%20to%20know%20more%20about%20your%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Ask Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
