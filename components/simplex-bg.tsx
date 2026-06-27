"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { createNoise3D } from "simplex-noise";

export function SimplexBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    
    const noise3D = createNoise3D();
    
    const map = (n: number, start1: number, stop1: number, start2: number, stop2: number) => 
      ((n - start1) / (stop1 - start1)) * (stop2 - start2) + start2;
    const cos = Math.cos;
    const floor = Math.floor;
    const TAU = Math.PI * 2;
    const THIRD = 1/3;
    const TWO_THIRDS = 2/3;
    const ZERO = 0;
    const ONE = 1;
    const hsl = (h: number, s: number, l: number, a = 1) => `hsla(${h}, ${s}%, ${l}%, ${a})`;
    
    let timeRaw = 0;
    let mouseOffset = 0;
    
    const draw = () => {
      // Mouse tracking interpolation
      mouseOffset += ((mouseRef.current.x / width) - mouseOffset) * 0.05;
      
      const xCount = 40;
      const yCount = 60;
      const iXCount = 1 / (xCount - 1);
      const iYCount = 1 / (yCount - 1);
      
      timeRaw += 1;
      const time = timeRaw * 0.005 + mouseOffset * 2; // adjust speed and mouse influence
      const timeStep = 0.01;
      
      const width_half = width / 2;
      const height_half = height / 2;
      
      ctx.clearRect(0, 0, width, height);
      
      const isDark = resolvedTheme === "dark";
      
      const grad = ctx.createLinearGradient(-width, 0, width, height);
      const t = time % 1;
      const tSide = floor(time % 2) === 0;
      
      // Adapted hues for ULockAI theme
      const hueA = tSide ? (isDark ? 240 : 220) : (isDark ? 280 : 210);
      const hueB = !tSide ? (isDark ? 240 : 220) : (isDark ? 280 : 210);
      
      const colorA = hsl(hueA, 80, isDark ? 20 : 95);
      const colorB = hsl(hueB, 80, isDark ? 20 : 95);
      
      grad.addColorStop(map(t, 0, 1, THIRD, ZERO), colorA);
      grad.addColorStop(map(t, 0, 1, TWO_THIRDS, THIRD), colorB);
      grad.addColorStop(map(t, 0, 1, ONE, TWO_THIRDS), colorA);
      
      // Draw background gradient
      ctx.globalAlpha = map(cos(time), -1, 1, 0.4, 0.8);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      
      ctx.save();
      ctx.translate(width_half, height_half);
      ctx.beginPath();
      
      let waveTime = time;
      for(let j = 0; j < yCount; j++) {
        const tj = j * iYCount;
        const c = cos(tj * TAU + waveTime) * 0.1;
        for(let i = 0; i < xCount; i++) {
          const t = i * iXCount;
          // Add a subtle y-offset from mouse
          const mouseInfluenceY = ((mouseRef.current.y / height) - 0.5) * 50;
          const n = noise3D(t, waveTime, c);
          const y = n * height_half + mouseInfluenceY;
          const x = t * (width + 100) - width_half - 50;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        waveTime += timeStep;
      }
      
      ctx.globalCompositeOperation = isDark ? "lighter" : "multiply";
      ctx.filter = 'blur(10px)';
      ctx.strokeStyle = grad;
      ctx.lineWidth = 5;
      ctx.stroke();
      
      ctx.filter = 'none';
      ctx.strokeStyle = isDark ? hsl(220, 80, 70, 0.15) : hsl(220, 80, 40, 0.15);
      ctx.lineWidth = 1;
      ctx.stroke();
      
      ctx.restore();
      ctx.globalCompositeOperation = "source-over";
      
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mounted, resolvedTheme]);

  if (!mounted) return <div className="fixed inset-0 z-[-1] bg-background" />;

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-[-1] pointer-events-none transition-opacity duration-1000" 
    />
  );
}
