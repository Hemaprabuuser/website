"use client";

import { useEffect, useState, useCallback } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  velocityX: number;
  velocityY: number;
  opacity: number;
  type: "chili" | "spice" | "leaf";
}

export function ChiliParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [lastScrollY, setLastScrollY] = useState(0);

  const createParticle = useCallback(
    (scrollDirection: "up" | "down"): Particle => {
      const types: ("chili" | "spice" | "leaf")[] = ["chili", "spice", "leaf"];
      return {
        id: Date.now() + Math.random(),
        x: Math.random() * window.innerWidth,
        y: scrollDirection === "down" ? -50 : window.innerHeight + 50,
        size: Math.random() * 20 + 10,
        rotation: Math.random() * 360,
        velocityX: (Math.random() - 0.5) * 4,
        velocityY: scrollDirection === "down" ? Math.random() * 3 + 2 : -(Math.random() * 3 + 2),
        opacity: 1,
        type: types[Math.floor(Math.random() * types.length)],
      };
    },
    []
  );

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const scrollDiff = Math.abs(currentScrollY - lastScrollY);

    if (scrollDiff > 10) {
      const direction = currentScrollY > lastScrollY ? "down" : "up";
      const particleCount = Math.min(Math.floor(scrollDiff / 20), 5);

      const newParticles = Array.from({ length: particleCount }, () =>
        createParticle(direction)
      );

      setParticles((prev) => [...prev.slice(-30), ...newParticles]);
      setLastScrollY(currentScrollY);
    }
  }, [lastScrollY, createParticle]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.velocityX,
            y: p.y + p.velocityY,
            rotation: p.rotation + 5,
            opacity: p.opacity - 0.02,
          }))
          .filter((p) => p.opacity > 0)
      );
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const getParticleEmoji = (type: Particle["type"]) => {
    switch (type) {
      case "chili":
        return "🌶️";
      case "spice":
        return "✨";
      case "leaf":
        return "🍃";
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute transition-none"
          style={{
            left: particle.x,
            top: particle.y,
            fontSize: particle.size,
            transform: `rotate(${particle.rotation}deg)`,
            opacity: particle.opacity,
          }}
        >
          {getParticleEmoji(particle.type)}
        </div>
      ))}
    </div>
  );
}
