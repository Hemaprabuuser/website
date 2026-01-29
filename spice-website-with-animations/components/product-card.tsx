"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ProductCardProps {
  name: string;
  tamilName: string;
  description: string;
  price: string;
  weight: string;
  image: string;
  color: string;
  delay?: number;
}

export function ProductCard({
  name,
  tamilName,
  description,
  price,
  weight,
  image,
  color,
  delay = 0,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi! I would like to order:\n\nProduct: ${name}\nWeight: ${weight}\nPrice: ${price}\n\nPlease confirm availability.`
    );
    window.open(`https://wa.me/919876543210?text=${message}`, "_blank");
  };

  return (
    <Card
      className={`group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white`}
      style={{
        animationDelay: `${delay}ms`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Color accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: color }}
      />

      <CardContent className="p-0">
        {/* Image container */}
        <div className="relative h-64 overflow-hidden bg-gradient-to-b from-[#FEF3E7] to-white">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            className={`object-contain p-4 transition-transform duration-500 ${
              isHovered ? "scale-110" : "scale-100"
            }`}
          />

          {/* Hover overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Quick order button on hover */}
          <Button
            onClick={handleWhatsAppOrder}
            className={`absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold rounded-full px-6 transition-all duration-300 ${
              isHovered
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Order Now
          </Button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#2D1810]">
                {name}
              </h3>
              <p className="text-sm text-[#8B5A3C] font-medium">{tamilName}</p>
            </div>
            <span
              className="text-lg font-bold px-3 py-1 rounded-full"
              style={{ backgroundColor: `${color}20`, color: color }}
            >
              {price}
            </span>
          </div>

          <p className="text-[#8B5A3C] text-sm mb-4 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-xs text-[#8B5A3C] bg-[#FEF3E7] px-3 py-1 rounded-full">
              {weight}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleWhatsAppOrder}
              className="text-[#FF6B35] hover:text-[#D4451C] hover:bg-[#FF6B35]/10 font-semibold"
            >
              View Details
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
