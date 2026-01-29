"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Chennai",
    rating: 5,
    text: "The garam masala reminds me of my mother's cooking. Absolutely authentic taste that you can't find anywhere else!",
    avatar: "PS",
  },
  {
    name: "Rajesh Kumar",
    location: "Bangalore",
    rating: 5,
    text: "My biryani has never tasted better! The biriyani masala is perfectly balanced. My family loves it.",
    avatar: "RK",
  },
  {
    name: "Lakshmi Iyer",
    location: "Mumbai",
    rating: 5,
    text: "I've been using Ammi's Masala for 5 years now. The quality is consistent and the flavors are unmatched.",
    avatar: "LI",
  },
  {
    name: "Mohammed Ali",
    location: "Hyderabad",
    rating: 5,
    text: "As someone who grew up eating authentic Hyderabadi food, I can say this is the real deal. Highly recommended!",
    avatar: "MA",
  },
];

export function TestimonialsSection() {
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
      id="testimonials"
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-[#FEF3E7] to-white"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-[#D4451C] bg-[#FF6B35]/10 rounded-full">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D1810] mb-4">
            Loved by Thousands
          </h2>
          <p className="text-[#8B5A3C] max-w-2xl mx-auto text-lg">
            Don{"'"}t just take our word for it. Here{"'"}s what our customers
            have to say about Ammi{"'"}s Masala.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className={`bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-6">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-[#F59E0B]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[#8B5A3C] mb-6 italic">
                  {'"'}
                  {testimonial.text}
                  {'"'}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FF6B35] flex items-center justify-center text-white font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-[#2D1810]">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[#8B5A3C]">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
