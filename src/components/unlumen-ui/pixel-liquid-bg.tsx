"use client";

import { type ComponentProps, type ReactNode, useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uTime;
  uniform float uPixelSize;
  uniform float uCursorOnly;
  uniform float uActive;
  uniform vec3 uBase;
  uniform vec3 uDeep;
  uniform vec3 uBlue;
  uniform vec3 uBright;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    float pixel = max(3.0, uPixelSize);
    vec2 grid = floor(vUv * uResolution / pixel);
    vec2 uv = (grid + 0.5) * pixel / uResolution;
    float aspect = uResolution.x / uResolution.y;

    vec2 point = uPointer;
    point.x = (point.x - 0.5) * aspect + 0.5;
    vec2 pos = uv;
    pos.x = (pos.x - 0.5) * aspect + 0.5;

    float distanceToPointer = distance(pos, point);
    float pointerWave = sin(distanceToPointer * 30.0 - uTime * 3.1);
    pointerWave *= exp(-distanceToPointer * 5.2);

    float waveA = sin(pos.x * 8.0 + pos.y * 5.0 + uTime * 0.32);
    float waveB = sin(pos.y * 11.0 - pos.x * 4.0 - uTime * 0.25);
    float liquid = noise(pos * 3.8 + vec2(uTime * 0.055, -uTime * 0.04));
    liquid += (waveA + waveB) * 0.11 + pointerWave * 0.68;
    liquid = smoothstep(0.36, 0.8, liquid);

    float haze = noise(pos * 1.7 - uTime * 0.025);
    vec3 color = mix(uBase, uDeep, haze * 0.48);
    color = mix(color, uBlue, liquid * 0.8);
    color = mix(color, uBright, smoothstep(0.72, 1.0, liquid) * 0.42);

    float bayer = mod(grid.x + grid.y * 2.0, 4.0) * 0.012;
    float grain = hash(grid + uTime) - 0.5;
    color += bayer + grain * 0.035;

    float cursorMask = smoothstep(0.3, 0.0, distanceToPointer);
    float alpha = mix(1.0, cursorMask * (0.56 + liquid * 0.44) * uActive, uCursorOnly);
    gl_FragColor = vec4(clamp(color, 0.0, 1.0), alpha);
  }
`;

export interface PixelLiquidBgProps extends ComponentProps<"div"> {
  darkPalette?: string[];
  pixelSize?: number;
  resolution?: number;
  autoDemo?: boolean;
  cursorOnly?: boolean;
  children?: ReactNode;
}

export function PixelLiquidBg({
  darkPalette = ["#0B0B0F", "#101A35", "#164A88", "#4FA9FF"],
  pixelSize = 18,
  resolution = 0.75,
  autoDemo = true,
  cursorOnly = false,
  children,
  className,
  ...props
}: PixelLiquidBgProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      alpha: cursorOnly,
      antialias: false,
      powerPreference: "low-power",
    });
    renderer.setClearColor(0x000000, cursorOnly ? 0 : 1);
    const canvas = renderer.domElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
    container.prepend(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.Camera();
    const colors = darkPalette.map((color) => new THREE.Color(color));
    const uniforms = {
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0.68, 0.4) },
      uTime: { value: 0 },
      uPixelSize: { value: pixelSize },
      uCursorOnly: { value: cursorOnly ? 1 : 0 },
      uActive: { value: cursorOnly ? 0 : 1 },
      uBase: { value: colors[0] ?? new THREE.Color("#0B0B0F") },
      uDeep: { value: colors[1] ?? new THREE.Color("#101A35") },
      uBlue: { value: colors[2] ?? new THREE.Color("#164A88") },
      uBright: { value: colors[3] ?? new THREE.Color("#4FA9FF") },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: cursorOnly,
      depthWrite: false,
    });
    const geometry = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geometry, material));

    const pointer = new THREE.Vector2(0.68, 0.4);
    const pointerTarget = pointer.clone();
    let lastInteraction = performance.now();
    let frame = 0;
    let isRunning = true;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const scale = Math.min(Math.max(resolution, 0.35), 1);
      renderer.setPixelRatio(scale);
      renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height), false);
      uniforms.uResolution.value.set(
        Math.max(1, rect.width * scale),
        Math.max(1, rect.height * scale)
      );
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerTarget.set(
        Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
        Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height))
      );
      uniforms.uActive.value = 1;
      lastInteraction = performance.now();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    resize();

    const render = (time: number) => {
      if (!isRunning) return;
      frame = requestAnimationFrame(render);
      const seconds = time / 1000;

      if (autoDemo && time - lastInteraction > 1200) {
        pointerTarget.set(
          0.5 + Math.cos(seconds * 0.22) * 0.32,
          0.5 + Math.sin(seconds * 0.31) * 0.24
        );
        uniforms.uActive.value = 1;
      }

      pointer.lerp(pointerTarget, 0.045);
      uniforms.uPointer.value.copy(pointer);
      uniforms.uTime.value = seconds;
      renderer.render(scene, camera);
    };

    const onVisibilityChange = () => {
      isRunning = !document.hidden;
      if (isRunning) frame = requestAnimationFrame(render);
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    frame = requestAnimationFrame(render);

    return () => {
      isRunning = false;
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [autoDemo, cursorOnly, darkPalette, pixelSize, resolution]);

  return (
    <div
      ref={mountRef}
      className={cn(
        "relative h-full w-full overflow-hidden",
        cursorOnly ? "bg-transparent" : "bg-ink-deep",
        className
      )}
      {...props}
    >
      {children && <div className="relative z-10 h-full w-full">{children}</div>}
    </div>
  );
}
