import { useEffect, useRef } from "react";
import { clamp, stickyProgress, useDirectScroll } from "../lib/hooks";

const VERT_SRC = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Real 3D Raymarched Liquid Blue Chrome Sculpture (Pure GPU GLSL — 0% CPU scroll jank)
const FRAG_SRC = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;
uniform vec2 uMouse;

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

// Smooth minimum for organic liquid metaball fusion
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// 3D Liquid Blue Sculpture SDF: Twisted Liquid Double-Helix + Fusing Liquid Droplets
float map(vec3 p) {
  // Subtle camera/scroll rotation
  p.xz *= rot(uScroll * 4.2 + uTime * 0.28 + uMouse.x * 0.45);
  p.yz *= rot(uMouse.y * 0.25 + sin(uScroll * 3.14159) * 0.18);

  // Organic liquid surface ripple
  float ripple = sin(p.x * 3.2 + uTime * 1.4) * sin(p.y * 2.8 - uTime * 1.1) * sin(p.z * 3.2 + uTime * 0.9) * 0.075;

  // Twisted 3D Liquid Double-Helix Strands
  vec3 q = p;
  float twistAngle = q.y * 1.35 - uScroll * 5.0 - uTime * 0.55;
  q.xz *= rot(twistAngle);

  float radius = 0.72 + 0.14 * sin(q.y * 1.4 + uTime * 0.8);
  float strand1 = length(vec2(q.x - radius, q.z)) - (0.24 + 0.05 * sin(q.y * 3.0 + uTime));
  float strand2 = length(vec2(q.x + radius, q.z)) - (0.24 + 0.05 * cos(q.y * 3.0 - uTime));

  // Liquid bridges fusing smoothly between the two strands
  float bridgeY = mod(q.y + 0.55, 1.1) - 0.55;
  float bridge = max(length(vec2(bridgeY, q.z)) - 0.095, abs(q.x) - radius);

  float helix = smin(strand1, strand2, 0.22);
  helix = smin(helix, bridge, 0.18);

  // Central morphing liquid mercury core orb
  float coreScale = 0.52 + 0.22 * sin(uScroll * 3.14159);
  vec3 cPos = p - vec3(0.0, sin(uTime * 0.7) * 0.22, 0.0);
  float core = length(cPos) - coreScale;

  // Orbiting liquid droplets that fuse & split organically
  vec3 d1Pos = p - vec3(sin(uTime * 0.9 + uScroll * 4.0) * 1.25, cos(uTime * 0.7) * 0.85, cos(uTime * 0.9) * 0.8);
  vec3 d2Pos = p - vec3(-cos(uTime * 0.8 - uScroll * 3.5) * 1.15, sin(uTime * 0.85) * 0.9, sin(uTime * 0.7) * 0.9);
  float drops = smin(length(d1Pos) - 0.26, length(d2Pos) - 0.22, 0.25);

  float liquid = smin(helix, core, 0.36);
  liquid = smin(liquid, drops, 0.32);

  return liquid + ripple;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0025, 0.0);
  return normalize(vec3(
    map(p + e.xyy) - map(p - e.xyy),
    map(p + e.yxy) - map(p - e.yxy),
    map(p + e.yyx) - map(p - e.yyx)
  ));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes.xy) / uRes.y;

  // Deep midnight-sapphire ambient backdrop (100% pure blue palette)
  vec3 bg = mix(vec3(0.012, 0.032, 0.095), vec3(0.03, 0.10, 0.28), exp(-length(uv) * 1.65));

  vec3 ro = vec3(0.0, 0.0, 3.6);
  vec3 rd = normalize(vec3(uv, -1.55));

  float t = 0.0;
  float hit = 0.0;
  for (int i = 0; i < 64; i++) {
    vec3 p = ro + rd * t;
    float d = map(p);
    if (d < 0.002) {
      hit = 1.0;
      break;
    }
    if (t > 8.5) break;
    t += d * 0.85;
  }

  vec3 col = bg;

  if (hit > 0.5) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 v = -rd;

    // 3-Point Studio Liquid Lighting (Pure Cyan + Brand Cobalt + Icy White Specular)
    vec3 l1 = normalize(vec3(1.6, 2.2, 2.5));
    vec3 l2 = normalize(vec3(-2.4, -1.2, 1.4));
    vec3 l3 = normalize(vec3(0.0, 2.6, -1.8));

    float diff1 = max(dot(n, l1), 0.0);
    float diff2 = max(dot(n, l2), 0.0);
    float spec1 = pow(max(dot(reflect(-l1, n), v), 0.0), 42.0);
    float spec2 = pow(max(dot(reflect(-l2, n), v), 0.0), 22.0);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.2);

    // Iridescent liquid blue refraction tint
    vec3 refDir = reflect(rd, n);
    float envWave = 0.5 + 0.5 * sin(refDir.y * 5.0 + refDir.x * 3.0 + uTime * 0.7);

    vec3 deepCobalt = vec3(0.03, 0.14, 0.45);
    vec3 brandBlue  = vec3(0.12, 0.42, 1.00);
    vec3 electricSky = vec3(0.07, 0.75, 1.00);
    vec3 iceWhite   = vec3(0.84, 0.96, 1.00);

    vec3 baseCol = mix(deepCobalt, brandBlue, diff1 * 0.85 + envWave * 0.25);
    baseCol += electricSky * diff2 * 0.55;
    baseCol += mix(brandBlue, electricSky, envWave) * fresnel * 1.45;
    baseCol += iceWhite * spec1 * 1.35 + electricSky * spec2 * 0.55;
    baseCol += electricSky * max(dot(n, l3), 0.0) * 0.35;

    // Smooth atmospheric depth fade
    float fog = exp(-0.08 * t * t);
    col = mix(bg, baseCol, fog);
  }

  // Subtle vignette & tone mapping
  col = col / (1.0 + col * 0.25);
  col *= 1.0 - 0.28 * dot(uv, uv);
  gl_FragColor = vec4(pow(col, vec3(0.92)), 1.0);
}
`;

export default function Helix3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const act1Ref = useRef<HTMLDivElement>(null);
  const act2Ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const visibleRef = useRef(true);

  // Zero-re-render scroll progress hook
  const sectionRef = useDirectScroll<HTMLElement>(
    stickyProgress,
    (p) => {
      scrollRef.current = p;

      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        if (act1Ref.current) {
          act1Ref.current.style.opacity = "1";
          act1Ref.current.style.transform = "none";
        }
        if (act2Ref.current) {
          act2Ref.current.style.opacity = "0";
        }
        return;
      }

      const a1 = clamp(1 - Math.max(0, p - 0.24) * 3.4);
      const a2 = clamp((p - 0.52) * 3.2);

      if (act1Ref.current) {
        act1Ref.current.style.opacity = a1.toFixed(3);
        act1Ref.current.style.transform = `translate3d(0, ${(-p * 52).toFixed(1)}px, 0) scale(${(0.95 + a1 * 0.05).toFixed(3)})`;
      }
      if (act2Ref.current) {
        act2Ref.current.style.opacity = a2.toFixed(3);
        act2Ref.current.style.transform = `translate3d(0, ${((1 - a2) * 34).toFixed(1)}px, 0) scale(${(0.93 + a2 * 0.07).toFixed(3)})`;
      }
    },
    0.15,
  );

  // Pure GPU WebGL Shader loop (sleeps automatically when offscreen)
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      powerPreference: "high-performance",
      alpha: false,
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uScroll = gl.getUniformLocation(prog, "uScroll");
    const uMouse = gl.getUniformLocation(prog, "uMouse");

    const resize = () => {
      // Lower pixel ratio on phones for instant load & locked 60fps on mobile GPUs
      const cap = window.innerWidth < 768 ? 0.78 : 1.15;
      const dpr = Math.min(window.devicePixelRatio || 1, cap);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onMove = (e: MouseEvent) => {
      if (!visibleRef.current) return;
      mouseRef.current.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(section);

    let raf = 0;
    const t0 = performance.now();

    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      if (!visibleRef.current) return;

      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.08;
      m.y += (m.ty - m.y) * 0.08;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - t0) * 0.001);
      gl.uniform1f(uScroll, scrollRef.current);
      gl.uniform2f(uMouse, m.x, m.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [sectionRef]);

  return (
    <section
      id="helix"
      ref={sectionRef}
      className="relative h-[62svh] bg-[#030917] text-white md:h-[210vh]"
    >
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden md:sticky md:top-0 md:h-[100svh]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(18,181,255,0.22), #030917 75%)",
        }}
      >
        {/* Pure GPU WebGL 3D Liquid Blue Chrome Sculpture */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Act 1 Kinetic Headline */}
        <div
          ref={act1Ref}
          className="pointer-events-none relative z-20 flex flex-col items-center justify-center px-4 text-center select-none will-change-transform"
        >
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-sky sm:text-sm sm:tracking-[0.42em]">
            Fluid Growth Architecture
          </span>
          <h2
            className="mt-3 text-[clamp(1.95rem,7.4vw,6.8rem)] font-black leading-[0.95] tracking-[-0.04em] text-white"
            style={{ textShadow: "0 14px 48px rgba(3,9,23,0.9)" }}
          >
            STRATEGIC
            <br />
            <span className="bg-gradient-to-r from-[#bae6fd] via-sky to-brand bg-clip-text text-transparent">
              DIGITAL MARKETING
            </span>
          </h2>
        </div>

        {/* Act 2 Kinetic Headline */}
        <div
          ref={act2Ref}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center opacity-0 select-none will-change-transform"
        >
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-sky sm:text-sm sm:tracking-[0.42em]">
            Engineered For Revenue
          </span>
          <h2
            className="mt-3 text-[clamp(1.95rem,7.4vw,6.8rem)] font-black leading-[0.95] tracking-[-0.04em] text-white"
            style={{ textShadow: "0 14px 48px rgba(3,9,23,0.9)" }}
          >
            THE SEARCH UP
            <br />
            <span className="bg-gradient-to-r from-sky via-[#60a5fa] to-white bg-clip-text text-transparent">
              GROWTH ENGINE
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}
