"use client";

import { useEffect, useRef } from "react";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";

/**
 * Monochrome liquid noise field — canvas WebGL, mouse-velocity reactive.
 * Lazy, DPR-capped, paused off-screen; static fallback on mobile / reduced-motion.
 */
export default function HeroWebGL() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    if (prefersReducedMotion() || isTouchDevice()) {
      wrap.dataset.fallback = "1";
      return;
    }

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) {
      wrap.dataset.fallback = "1";
      return;
    }

    const vs = `
      attribute vec2 a_pos;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;
    const fs = `
      precision mediump float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_vel;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p *= 2.0;
          a *= 0.5;
        }
        return v;
      }
      void main() {
        vec2 uv = gl_FragCoord.xy / u_res;
        vec2 p = uv * 3.0;
        float t = u_time * 0.15;
        vec2 m = u_mouse;
        float dist = distance(uv, m);
        float ripple = sin(dist * 28.0 - t * 6.0) * 0.015 * (1.0 + u_vel * 4.0);
        p += ripple;
        p += (m - 0.5) * u_vel * 0.8;
        float n = fbm(p + t);
        float v = smoothstep(0.25, 0.75, n);
        float g = mix(0.02, 0.22, v);
        gl_FragColor = vec4(vec3(g), 0.85);
      }
    `;

    function compile(type: number, src: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      return s;
    }

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uVel = gl.getUniformLocation(prog, "u_vel");

    const mouse = { x: 0.5, y: 0.5, vx: 0, vy: 0, lx: 0.5, ly: 0.5 };
    let raf = 0;
    let running = true;
    let start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const onMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1 - (e.clientY - rect.top) / rect.height;
      mouse.vx = x - mouse.lx;
      mouse.vy = y - mouse.ly;
      mouse.lx = x;
      mouse.ly = y;
      mouse.x = x;
      mouse.y = y;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting;
        if (running) {
          start = performance.now() - (performance.now() - start);
          raf = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    function draw(now: number) {
      if (!running) return;
      const t = (now - start) / 1000;
      const vel = Math.min(1, Math.hypot(mouse.vx, mouse.vy) * 18);
      mouse.vx *= 0.9;
      mouse.vy *= 0.9;
      gl!.uniform1f(uTime, t);
      gl!.uniform2f(uMouse, mouse.x, mouse.y);
      gl!.uniform1f(uVel, vel);
      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-black [&[data-fallback]]:bg-[radial-gradient(ellipse_at_center,#1a1a1a_0%,#000_70%)]"
      aria-hidden
    >
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
    </div>
  );
}
