'use client';

import React, { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

type ParticlesProps = {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
  refresh?: boolean;
  color?: string;
};

// Helper to parse HSL string
const parseHsl = (hslStr: string | undefined) => {
  if (!hslStr) return { h: 0, s: 0, l: 0 };
  const [h, s, l] = hslStr.match(/\d+/g)?.map(Number) || [0, 0, 0];
  return { h, s, l };
};

// Helper to convert HSL to RGB
const hslToRgb = (h: number, s: number, l: number) => {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return [255 * f(0), 255 * f(8), 255 * f(4)];
};


export function Particles({
  className,
  quantity = 30,
  staticity = 50,
  ease = 50,
  refresh = false,
  color,
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const context = useRef<CanvasRenderingContext2D | null>(null);
  const circles = useRef<any[]>([]);
  const mousePosition = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const mouse = useRef<{ x: number; y: number; isDown: boolean }>({ x: 0, y: 0, isDown: false });
  const canvasSize = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio : 1;

  const [rgbColor, setRgbColor] = React.useState('0, 0, 0');

  useEffect(() => {
    if (color) {
      if (color.startsWith('hsl')) {
        // We need to get the computed style
        const el = document.createElement('div');
        el.style.color = color;
        document.body.appendChild(el);
        const computedColor = window.getComputedStyle(el).color;
        document.body.removeChild(el);
        const rgb = computedColor.match(/\d+/g);
        if (rgb) {
          setRgbColor(rgb.join(', '));
        }
      } else if (color.startsWith('#')) {
         const r = parseInt(color.slice(1, 3), 16);
         const g = parseInt(color.slice(3, 5), 16);
         const b = parseInt(color.slice(5, 7), 16);
         setRgbColor(`${r}, ${g}, ${b}`);
      }
    }
  }, [color]);

  useEffect(() => {
    if (canvasRef.current) {
      context.current = canvasRef.current.getContext('2d');
    }
    initCanvas();
    animate();
    window.addEventListener('resize', initCanvas);

    return () => {
      window.removeEventListener('resize', initCanvas);
    };
  }, [rgbColor]);

  useEffect(() => {
    initCanvas();
  }, [refresh, rgbColor]);

  const initCanvas = () => {
    resizeCanvas();
    drawParticles();
  };

  const onMouseMove = (event: MouseEvent) => {
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const { w, h } = canvasSize.current;
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x < w && x > 0 && y < h && y > 0;

      if (inside) {
        mousePosition.current.x = x;
        mousePosition.current.y = y;
      }
    }
  };

  type Circle = {
    x: number;
    y: number;
    translateX: number;
    translateY: number;
    size: number;
    alpha: number;
    targetAlpha: number;
    dx: number;
    dy: number;
    magnetism: number;
  };

  const resizeCanvas = () => {
    if (canvasContainerRef.current && canvasRef.current && context.current) {
      circles.current.length = 0;
      canvasSize.current.w = canvasContainerRef.current.offsetWidth;
      canvasSize.current.h = canvasContainerRef.current.offsetHeight;
      canvasRef.current.width = canvasSize.current.w * dpr;
      canvasRef.current.height = canvasSize.current.h * dpr;
      canvasRef.current.style.width = `${canvasSize.current.w}px`;
      canvasRef.current.style.height = `${canvasSize.current.h}px`;
      context.current.scale(dpr, dpr);
    }
  };

  const circleParams = (): Circle => {
    const x = Math.floor(Math.random() * canvasSize.current.w);
    const y = Math.floor(Math.random() * canvasSize.current.h);
    const translateX = 0;
    const translateY = 0;
    const size = Math.floor(Math.random() * 2) + 1;
    const alpha = 0;
    const targetAlpha = parseFloat((Math.random() * 0.6 + 0.1).toFixed(1));
    const dx = (Math.random() - 0.5) * 0.2;
    const dy = (Math.random() - 0.5) * 0.2;
    const magnetism = 0.1 + Math.random() * 4;
    return {
      x,
      y,
      translateX,
      translateY,
      size,
      alpha,
      targetAlpha,
      dx,
      dy,
      magnetism,
    };
  };

  const drawCircle = (circle: Circle, update = false) => {
    if (context.current) {
      const { x, y, translateX, translateY, size, alpha } = circle;
      context.current.translate(translateX, translateY);
      context.current.beginPath();
      context.current.arc(x, y, size, 0, 2 * Math.PI);
      context.current.fillStyle = `rgba(${rgbColor}, ${alpha})`;
      context.current.fill();
      context.current.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!update) {
        circles.current.push(circle);
      }
    }
  };

  const clearContext = () => {
    if (context.current) {
      context.current.clearRect(0, 0, canvasSize.current.w, canvasSize.current.h);
    }
  };

  const drawParticles = () => {
    clearContext();
    const particleCount = quantity;
    for (let i = 0; i < particleCount; i++) {
      const circle = circleParams();
      drawCircle(circle);
    }
  };

  const remapValue = (
    value: number,
    start1: number,
    end1: number,
    start2: number,
    end2: number
  ): number => {
    const remapped = ((value - start1) * (end2 - start2)) / (end1 - start1) + start2;
    return remapped > 0 ? remapped : 0;
  };

  const animate = () => {
    clearContext();
    circles.current.forEach((circle: Circle, i: number) => {
      // Handle the alpha animation
      const edge = [
        circle.x + circle.translateX,
        canvasSize.current.w - (circle.x + circle.translateX),
        circle.y + circle.translateY,
        canvasSize.current.h - (circle.y + circle.translateY),
      ];
      const closestEdge = edge.reduce((a, b) => Math.min(a, b));
      const remapClosestEdge = parseFloat(
        remapValue(closestEdge, 0, 20, 0, 1).toFixed(2)
      );
      if (remapClosestEdge > 1) {
        circle.alpha += 0.02;
        if (circle.alpha > circle.targetAlpha) {
          circle.alpha = circle.targetAlpha;
        }
      } else {
        circle.alpha = circle.targetAlpha * remapClosestEdge;
      }
      circle.x += circle.dx;
      circle.y += circle.dy;
      circle.translateX +=
        (mousePosition.current.x / staticity - circle.translateX) / ease;
      circle.translateY +=
        (mousePosition.current.y / staticity - circle.translateY) / ease;
      // End of alpha animation

      // Mouse move around particles
      const distance = Math.sqrt(
        Math.pow(
          mousePosition.current.x - (circle.x + circle.translateX),
          2
        ) +
        Math.pow(
          mousePosition.current.y - (circle.y + circle.translateY),
          2
        )
      );
      const direction = {
        x: (mousePosition.current.x - (circle.x + circle.translateX)) / distance,
        y: (mousePosition.current.y - (circle.y + circle.translateY)) / distance,
      };
      const force = Math.max(0, (100 - distance) / 100);
      circle.dx -= direction.x * force * circle.magnetism;
      circle.dy -= direction.y * force * circle.magnetism;


      if (
        circle.x + circle.translateX > canvasSize.current.w ||
        circle.x + circle.translateX < 0
      ) {
        circle.dx *= -1;
      }
      if (
        circle.y + circle.translateY > canvasSize.current.h ||
        circle.y + circle.translateY < 0
      ) {
        circle.dy *= -1;
      }

      drawCircle(circle, true);
    });
    window.requestAnimationFrame(animate);
  };

  return (
    <div className={cn(className)} ref={canvasContainerRef} aria-hidden="true">
      <canvas ref={canvasRef} onMouseMove={onMouseMove} />
    </div>
  );
}
