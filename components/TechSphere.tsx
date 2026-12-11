"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { useReducedMotion } from "./useReducedMotion";

const TECH = [
  "Laravel", "PHP 8", "React.js", "Vue.js", "AWS", "MySQL", "Docker", "Yii2", "TypeScript", "Node.js", "PostgreSQL",
  "NativePHP", "GitHub Actions", "Nginx", "Filament", "Stripe", "Razorpay", "Jenkins", "Linux", "JavaScript",
  "CodeIgniter", "GitLab CI", "PHPUnit", "Android", "iOS", "CloudWatch",
];

// Spread the names evenly over a sphere
const POINTS = TECH.map((_, i) => {
  const y = 1 - (2 * (i + 0.5)) / TECH.length;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

/** A 3D globe of technologies that turns slowly and can be dragged. The readable list sits beside it. */
export default function TechSphere() {
  const box = useRef<HTMLDivElement>(null);
  const spin = useRef({ ax: -0.2, ay: 0, vx: 0, vy: 0.004, drag: false, px: 0, py: 0 });
  const still = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    let frame = 0;
    let visible = false;
    let R = el.clientWidth * 0.34;

    const draw = () => {
      const s = spin.current;
      if (!s.drag && !still) {
        s.vy += (0.004 - s.vy) * 0.03;
        s.vx *= 0.95;
        s.ay += s.vy;
        s.ax = Math.max(-0.9, Math.min(0.9, s.ax + s.vx));
      }
      const [cx, sx, cy, sy] = [Math.cos(s.ax), Math.sin(s.ax), Math.cos(s.ay), Math.sin(s.ay)];
      items.forEach((item, i) => {
        const [x0, y0, z0] = POINTS[i];
        const x = x0 * cy + z0 * sy;
        const z1 = z0 * cy - x0 * sy;
        const y = y0 * cx - z1 * sx;
        const z = y0 * sx + z1 * cx;
        const near = (z + 1) / 2;
        item.style.transform = `translate(-50%, -50%) translate(${x * R}px, ${y * R}px) scale(${0.68 + near * 0.46})`;
        item.style.opacity = String(0.16 + near * near * 0.84);
      });
      if (visible) frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) draw();
    });
    const ro = new ResizeObserver(() => {
      R = el.clientWidth * 0.34;
      if (!visible) draw();
    });
    ro.observe(el);
    io.observe(el);
    return () => {
      visible = false;
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [still]);

  const down = (e: PointerEvent) => {
    Object.assign(spin.current, { drag: true, px: e.clientX, py: e.clientY, vx: 0, vy: 0 });
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    const s = spin.current;
    if (!s.drag) return;
    s.vy = (e.clientX - s.px) * 0.006;
    s.vx = (e.clientY - s.py) * -0.004;
    s.ay += s.vy;
    s.ax = Math.max(-0.9, Math.min(0.9, s.ax + s.vx));
    s.px = e.clientX;
    s.py = e.clientY;
  };
  const up = () => { spin.current.drag = false; };

  return (
    <div className="sphere" ref={box} aria-hidden="true" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      {TECH.map((t) => <span key={t}>{t}</span>)}
    </div>
  );
}
