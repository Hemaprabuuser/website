"use client";

import { useEffect, useState, useCallback, useRef } from "react";

interface ChiliParticle {
  id: number;
  x: number;
  y: number;
  angle: number;
  speed: number;
  rotation: number;
  rotationSpeed: number;
  scale: number;
  opacity: number;
  type: "flake" | "seed" | "powder";
}

export function CursorChiliTrail() {
  const [particles, setParticles] = useState<ChiliParticle[]>([]);
  const [isClient, setIsClient] = useState(false);
  const particleIdRef = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const lastSpawnTime = useRef(0);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const spawnParticles = useCallback((x: number, y: number, count: number) => {
    const newParticles: ChiliParticle[] = [];
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const types: Array<"flake" | "seed" | "powder"> = ["flake", "seed", "powder"];
      
      newParticles.push({
        id: particleIdRef.current++,
        x,
        y,
        angle,
        speed: 2 + Math.random() * 4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 20,
        scale: 0.3 + Math.random() * 0.7,
        opacity: 1,
        type: types[Math.floor(Math.random() * types.length)],
      });
    }
    
    setParticles(prev => [...prev.slice(-50), ...newParticles]);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      const dx = e.clientX - lastMousePos.current.x;
      const dy = e.clientY - lastMousePos.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // Spawn particles based on movement speed
      if (distance > 5 && now - lastSpawnTime.current > 30) {
        const particleCount = Math.min(Math.floor(distance / 10) + 1, 5);
        spawnParticles(e.clientX, e.clientY, particleCount);
        lastSpawnTime.current = now;
      }
      
      lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleClick = (e: MouseEvent) => {
      // Burst effect on click
      spawnParticles(e.clientX, e.clientY, 15);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, [isClient, spawnParticles]);

  // Animation loop for particles
  useEffect(() => {
    if (!isClient) return;

    const animate = () => {
      setParticles(prev => 
        prev
          .map(particle => ({
            ...particle,
            x: particle.x + Math.cos(particle.angle) * particle.speed,
            y: particle.y + Math.sin(particle.angle) * particle.speed + 1, // gravity
            rotation: particle.rotation + particle.rotationSpeed,
            speed: particle.speed * 0.96,
            opacity: particle.opacity - 0.02,
          }))
          .filter(particle => particle.opacity > 0)
      );
      
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isClient]);

  if (!isClient) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute"
          style={{
            left: particle.x,
            top: particle.y,
            transform: `translate(-50%, -50%) rotate(${particle.rotation}deg) scale(${particle.scale})`,
            opacity: particle.opacity,
            transition: "none",
          }}
        >
          {particle.type === "flake" && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C12 2 8 6 8 12C8 18 12 22 12 22C12 22 16 18 16 12C16 6 12 2 12 2Z"
                fill="#DC2626"
                stroke="#991B1B"
                strokeWidth="0.5"
              />
              <path
                d="M12 6V18"
                stroke="#7F1D1D"
                strokeWidth="0.5"
              />
            </svg>
          )}
          {particle.type === "seed" && (
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <ellipse
                cx="6"
                cy="6"
                rx="4"
                ry="2"
                fill="#FCD34D"
                stroke="#F59E0B"
                strokeWidth="0.3"
              />
            </svg>
          )}
          {particle.type === "powder" && (
            <div 
              className="w-2 h-2 rounded-full"
              style={{
                background: Math.random() > 0.5 
                  ? "radial-gradient(circle, #EF4444 0%, #DC2626 100%)"
                  : "radial-gradient(circle, #F97316 0%, #EA580C 100%)",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
