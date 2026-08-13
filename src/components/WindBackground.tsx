import React, { useEffect, useRef } from "react";

interface WindParticle {
  x: number;
  y: number;
  z: number; // 3D depth (0.1 to 3)
  length: number;
  speed: number;
  thickness: number;
  direction: 1 | -1; // 1 = Left to Right, -1 = Right to Left
  amplitude: number;
  frequency: number;
  phase: number;
  opacity: number;
  color: string;
}

interface DustParticle {
  x: number;
  y: number;
  z: number;
  radius: number;
  vx: number;
  vy: number;
  opacity: number;
}

export const WindBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Handle Resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Violet & Purple color palette for wind streams
    const violetColors = [
      "rgba(196, 181, 253, ", // Violet 300
      "rgba(167, 139, 250, ", // Violet 400
      "rgba(139, 92, 246, ",  // Violet 500
      "rgba(192, 132, 252, ", // Purple 400
      "rgba(232, 121, 249, ", // Fuchsia 400
      "rgba(165, 180, 252, "  // Indigo 300
    ];

    // Create 3D Wind Lines
    const WIND_COUNT = 65;
    const windParticles: WindParticle[] = [];

    for (let i = 0; i < WIND_COUNT; i++) {
      const direction: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
      const z = Math.random() * 2.5 + 0.5; // Depth factor
      windParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        length: (Math.random() * 120 + 80) * (1 / z),
        speed: (Math.random() * 3 + 1.5) * (direction / z),
        thickness: (Math.random() * 2.5 + 0.8) / z,
        direction,
        amplitude: Math.random() * 25 + 10,
        frequency: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.45 + 0.2,
        color: violetColors[Math.floor(Math.random() * violetColors.length)]
      });
    }

    // Create 3D Dust / Air Drift Particles
    const DUST_COUNT = 80;
    const dustParticles: DustParticle[] = [];

    for (let i = 0; i < DUST_COUNT; i++) {
      const z = Math.random() * 3 + 0.3;
      dustParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        radius: (Math.random() * 2 + 0.5) / z,
        vx: (Math.random() * 1.5 - 0.75) / z,
        vy: (Math.random() * 0.6 - 0.3) / z,
        opacity: Math.random() * 0.5 + 0.1
      });
    }

    let globalTime = 0;

    const render = () => {
      globalTime += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Dynamic wind direction sway calculation
      // Periodically shifts global wind force back and forth (left-to-right & right-to-left)
      const globalWindShift = Math.sin(globalTime * 0.5) * 1.8;

      // Draw & Update 3D Wind Streams
      windParticles.forEach((p) => {
        // Effective velocity combines base speed + dynamic direction sway
        const currentVx = (p.speed + globalWindShift / p.z);
        p.x += currentVx;
        p.phase += p.frequency;

        // Wrap around boundaries
        if (currentVx > 0 && p.x - p.length > width) {
          p.x = -p.length;
          p.y = Math.random() * height;
        } else if (currentVx < 0 && p.x + p.length < 0) {
          p.x = width + p.length;
          p.y = Math.random() * height;
        }

        // Draw curved wind strand with 3D depth wave
        ctx.beginPath();
        const startX = p.x;
        const startY = p.y + Math.sin(p.phase) * p.amplitude;

        const segments = 12;
        const step = (p.length / segments) * (currentVx >= 0 ? -1 : 1);

        ctx.moveTo(startX, startY);

        for (let i = 1; i <= segments; i++) {
          const segX = startX + step * i;
          const segPhase = p.phase - (i * 0.25) * (currentVx >= 0 ? 1 : -1);
          const segY = p.y + Math.sin(segPhase) * p.amplitude;
          ctx.lineTo(segX, segY);
        }

        // Create sleek gradient fade at the tail of the wind stream
        const endX = startX + step * segments;
        const gradient = ctx.createLinearGradient(startX, startY, endX, startY);
        gradient.addColorStop(0, `${p.color}${p.opacity})`);
        gradient.addColorStop(0.7, `${p.color}${p.opacity * 0.5})`);
        gradient.addColorStop(1, `${p.color}0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = p.thickness;
        ctx.lineCap = "round";
        ctx.stroke();
      });

      // Draw & Update 3D Floating Dust Particles
      dustParticles.forEach((d) => {
        d.x += d.vx + globalWindShift * 0.4 / d.z;
        d.y += d.vy + Math.sin(globalTime + d.x * 0.01) * 0.2;

        // Wrap around edge
        if (d.x < -10) d.x = width + 10;
        if (d.x > width + 10) d.x = -10;
        if (d.y < -10) d.y = height + 10;
        if (d.y > height + 10) d.y = -10;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 181, 253, ${d.opacity * (1 / d.z)})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-55 mix-blend-screen"
      style={{ background: "transparent" }}
    />
  );
};
