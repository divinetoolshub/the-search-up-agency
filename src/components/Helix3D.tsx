import { useEffect, useRef } from "react";
import { Store } from "lucide-react";
import {
  FacebookIcon,
  GoogleG,
  InstagramIcon,
  LinkedinIcon,
  MetaIcon,
  TikTokIcon,
  YoutubeIcon,
} from "./BrandIcons";
import { clamp, stickyProgress, useDirectScroll } from "../lib/hooks";

const VERT_SRC = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Enhanced 3D Raymarched Molten Liquid Blue Chrome Helix + Pulsing Cyan Energy Veins + GPU Stardust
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

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float map(vec3 p) {
  p.xz *= rot(uScroll * 4.6 + uTime * 0.32 + uMouse.x * 0.5);
  p.yz *= rot(uMouse.y * 0.28 + sin(uScroll * 3.14159) * 0.22);

  // Glossy liquid surface wave micro-ripples
  float ripple =
    sin(p.x * 3.4 + uTime * 1.55) *
    sin(p.y * 3.0 - uTime * 1.25) *
    sin(p.z * 3.4 + uTime * 1.05) * 0.072;

  // Twisted 3D Liquid Double-Helix Strands
  vec3 q = p;
  float twistAngle = q.y * 1.42 - uScroll * 5.4 - uTime * 0.62;
  q.xz *= rot(twistAngle);

  float radius = 0.76 + 0.15 * sin(q.y * 1.5 + uTime * 0.9);
  float strand1 = length(vec2(q.x - radius, q.z)) - (0.25 + 0.055 * sin(q.y * 3.2 + uTime * 1.2));
  float strand2 = length(vec2(q.x + radius, q.z)) - (0.25 + 0.055 * cos(q.y * 3.2 - uTime * 1.2));

  // Liquid bridges fusing organically between strands
  float bridgeY = mod(q.y + 0.52, 1.04) - 0.52;
  float bridge = max(length(vec2(bridgeY, q.z)) - 0.092, abs(q.x) - radius);

  float helix = smin(strand1, strand2, 0.24);
  helix = smin(helix, bridge, 0.20);

  // Morphing central liquid mercury core orb
  float coreScale = 0.54 + 0.22 * sin(uScroll * 3.14159 + uTime * 0.4);
  vec3 cPos = p - vec3(0.0, sin(uTime * 0.8) * 0.24, 0.0);
  float core = length(cPos) - coreScale;

  // Three orbiting liquid droplets that fuse & separate organically
  vec3 d1Pos = p - vec3(sin(uTime * 0.95 + uScroll * 4.2) * 1.32, cos(uTime * 0.75) * 0.9, cos(uTime * 0.95) * 0.85);
  vec3 d2Pos = p - vec3(-cos(uTime * 0.85 - uScroll * 3.8) * 1.22, sin(uTime * 0.9) * 0.95, sin(uTime * 0.75) * 0.95);
  vec3 d3Pos = p - vec3(cos(uTime * 0.7) * 0.95, sin(uTime * 1.15 + uScroll * 3.0) * 1.25, -sin(uTime * 0.7) * 0.85);
  float drops = smin(length(d1Pos) - 0.25, length(d2Pos) - 0.22, 0.26);
  drops = smin(drops, length(d3Pos) - 0.18, 0.24);

  float liquid = smin(helix, core, 0.36);
  liquid = smin(liquid, drops, 0.32);

  return liquid + ripple;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0022, 0.0);
  return normalize(vec3(
    map(p + e.xyy) - map(p - e.xyy),
    map(p + e.yxy) - map(p - e.yxy),
    map(p + e.yyx) - map(p - e.yyx)
  ));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes.xy) / uRes.y;

  // Rich midnight-sapphire studio backdrop with radiant core aura
  float distC = length(uv);
  vec3 bg = mix(vec3(0.009, 0.026, 0.082), vec3(0.032, 0.115, 0.33), exp(-distC * 1.55));
  bg += vec3(0.04, 0.28, 0.65) * exp(-distC * 3.2) * (0.35 + 0.12 * sin(uTime * 1.2));

  // Subtle GPU floating stardust micro-particles in deep space
  vec2 gridUv = uv * 11.0 + vec2(0.0, -uTime * 0.22 - uScroll * 1.8);
  vec2 gv = fract(gridUv) - 0.5;
  vec2 id = floor(gridUv);
  float rnd = hash21(id);
  if (rnd > 0.78) {
    vec2 offs = vec2(rnd - 0.89, fract(rnd * 37.3) - 0.5) * 0.65;
    float starD = length(gv - offs);
    float twinkle = 0.55 + 0.45 * sin(uTime * 2.5 + rnd * 40.0);
    bg += vec3(0.25, 0.75, 1.0) * smoothstep(0.075, 0.0, starD) * twinkle * 0.55;
  }

  vec3 ro = vec3(0.0, 0.0, 3.55);
  vec3 rd = normalize(vec3(uv, -1.55));

  float t = 0.0;
  float hit = 0.0;
  float minD = 10.0;
  for (int i = 0; i < 64; i++) {
    vec3 p = ro + rd * t;
    float d = map(p);
    minD = min(minD, d);
    if (d < 0.002) { hit = 1.0; break; }
    if (t > 8.5) break;
    t += d * 0.84;
  }

  // Soft outer volumetric electric-blue halo around silhouette
  vec3 col = bg + vec3(0.06, 0.48, 1.0) * exp(-minD * 7.5) * 0.34;

  if (hit > 0.5) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 v = -rd;

    // 3-Point Studio Chrome Lighting
    vec3 l1 = normalize(vec3(1.8, 2.4, 2.6));
    vec3 l2 = normalize(vec3(-2.5, -1.1, 1.5));
    vec3 l3 = normalize(vec3(0.2, 2.8, -1.9));

    float diff1 = max(dot(n, l1), 0.0);
    float diff2 = max(dot(n, l2), 0.0);
    float spec1 = pow(max(dot(reflect(-l1, n), v), 0.0), 56.0);
    float spec2 = pow(max(dot(reflect(-l2, n), v), 0.0), 26.0);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.8);

    // Iridescent liquid blue refraction + pulsing upward energy vein caustics
    vec3 refDir = reflect(rd, n);
    float envWave = 0.5 + 0.5 * sin(refDir.y * 5.8 + refDir.x * 3.4 + uTime * 0.85);
    float vein = pow(0.5 + 0.5 * sin(p.y * 7.5 - uTime * 3.2 - uScroll * 10.0 + p.x * 2.5), 6.0);

    vec3 deepCobalt  = vec3(0.02, 0.11, 0.38);
    vec3 brandBlue   = vec3(0.11, 0.42, 1.00);
    vec3 electricSky = vec3(0.08, 0.78, 1.00);
    vec3 iceWhite    = vec3(0.90, 0.98, 1.00);

    vec3 baseCol = mix(deepCobalt, brandBlue, diff1 * 0.88 + envWave * 0.28);
    baseCol += electricSky * diff2 * 0.58;
    baseCol += electricSky * vein * 0.48;
    baseCol += mix(brandBlue, electricSky, envWave) * fresnel * 1.65;
    baseCol += iceWhite * spec1 * 1.65 + electricSky * spec2 * 0.65;
    baseCol += electricSky * max(dot(n, l3), 0.0) * 0.42;

    float fog = exp(-0.075 * t * t);
    col = mix(bg, baseCol, fog);
  }

  col = col / (1.0 + col * 0.24);
  col *= 1.0 - 0.25 * dot(uv, uv);
  gl_FragColor = vec4(pow(col, vec3(0.91)), 1.0);
}
`;

// 8 Marketing Channels orbiting in 3D space around the Liquid Blue Core
const ORBIT_CHANNELS = [
  { id: "gmb", label: "Google Business", short: "GMB", sub: "Map Pack #1", ring: 0, phase: 0.0, bg: "bg-[#1a73e8]", icon: () => <Store size={19} className="text-white" /> },
  { id: "ig", label: "Instagram", short: "IG", sub: "Reels & Growth", ring: 0, phase: Math.PI * 0.5, bg: "bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af]", icon: () => <InstagramIcon size={19} className="text-white" /> },
  { id: "fb", label: "Facebook", short: "FB", sub: "Paid & Organic", ring: 0, phase: Math.PI, bg: "bg-[#1877f2]", icon: () => <FacebookIcon size={19} className="text-white" /> },
  { id: "google", label: "Google SEO", short: "SEO", sub: "#1 Rankings", ring: 0, phase: Math.PI * 1.5, bg: "bg-white", icon: () => <GoogleG size={21} /> },
  { id: "meta", label: "Meta Ads", short: "Meta", sub: "6.2x ROAS", ring: 1, phase: Math.PI * 0.25, bg: "bg-white", icon: () => <MetaIcon size={23} /> },
  { id: "tiktok", label: "TikTok", short: "TikTok", sub: "Viral Reach", ring: 1, phase: Math.PI * 0.75, bg: "bg-[#0a0f1c]", icon: () => <TikTokIcon size={18} className="text-white" /> },
  { id: "linkedin", label: "LinkedIn", short: "LI", sub: "B2B Leads", ring: 1, phase: Math.PI * 1.25, bg: "bg-[#0a66c2]", icon: () => <LinkedinIcon size={18} className="text-white" /> },
  { id: "youtube", label: "YouTube", short: "YT", sub: "Video Ads", ring: 1, phase: Math.PI * 1.75, bg: "bg-[#ff0000]", icon: () => <YoutubeIcon size={19} className="text-white" /> },
];

export default function Helix3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const act1Ref = useRef<HTMLDivElement>(null);
  const act2Ref = useRef<HTMLDivElement>(null);
  const orbRefs = useRef<(HTMLDivElement | null)[]>([]);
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

  // Pure GPU WebGL Shader + 3D Depth-Sorted Orbiting Platform Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      powerPreference: "high-performance",
    });

    let prog: WebGLProgram | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uScroll: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;

    if (gl) {
      const compile = (type: number, src: string) => {
        const sh = gl.createShader(type);
        if (!sh) return null;
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
      };
      const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
      if (vs && fs) {
        prog = gl.createProgram();
        if (prog) {
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            gl.useProgram(prog);
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
            const aPos = gl.getAttribLocation(prog, "aPos");
            gl.enableVertexAttribArray(aPos);
            gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

            uRes = gl.getUniformLocation(prog, "uRes");
            uTime = gl.getUniformLocation(prog, "uTime");
            uScroll = gl.getUniformLocation(prog, "uScroll");
            uMouse = gl.getUniformLocation(prog, "uMouse");
          }
        }
      }
    }

    const resize = () => {
      if (!gl) return;
      const cap = window.innerWidth < 768 ? 0.82 : 1.18;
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

      const time = (now - t0) * 0.001;
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.08;
      m.y += (m.ty - m.y) * 0.08;

      if (gl && prog) {
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, time);
        gl.uniform1f(uScroll, scrollRef.current);
        gl.uniform2f(uMouse, m.x, m.y);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      const stage = stageRef.current;
      if (stage) {
        const sw = stage.clientWidth;
        const sh = stage.clientHeight;
        const isMob = sw < 640;

        ORBIT_CHANNELS.forEach((ch, idx) => {
          const el = orbRefs.current[idx];
          if (!el) return;

          const dir = ch.ring === 0 ? 1 : -1;
          const speed = ch.ring === 0 ? 0.36 : 0.27;
          const ang = ch.phase + dir * (time * speed + scrollRef.current * 3.1);

          const rx = sw * (ch.ring === 0 ? (isMob ? 0.38 : 0.36) : (isMob ? 0.44 : 0.44));
          const ry = sh * (ch.ring === 0 ? (isMob ? 0.31 : 0.28) : (isMob ? 0.39 : 0.37));
          const tilt = ch.ring === 0 ? -0.19 : 0.21;

          const rawX = Math.cos(ang) * rx;
          const rawY = Math.sin(ang) * ry;
          const z = Math.sin(ang); // -1 (back) -> +1 (front)

          const x = rawX * Math.cos(tilt) - rawY * Math.sin(tilt) + m.x * (22 + z * 12);
          const y = rawX * Math.sin(tilt) + rawY * Math.cos(tilt) + m.y * (14 + z * 8);

          const scale = (isMob ? 0.72 : 0.82) + (z + 1) * (isMob ? 0.16 : 0.19);
          const opacity = 0.42 + (z + 1) * 0.29;
          const frontGlow = z > 0.2 ? "0 0 28px rgba(18,181,255,0.45), 0 12px 32px rgba(3,9,23,0.75)" : "0 10px 28px rgba(3,9,23,0.55)";
          const borderCol = z > 0.2 ? "rgba(18,181,255,0.55)" : "rgba(255,255,255,0.16)";

          el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = z > 0 ? "25" : "10";
          el.style.boxShadow = frontGlow;
          el.style.borderColor = borderCol;
        });
      }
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
      className="relative h-[68svh] bg-[#030917] text-white md:h-[210vh]"
    >
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden md:sticky md:top-0 md:h-[100svh]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(18,181,255,0.24), #030917 75%)",
        }}
      >
        {/* Pure GPU WebGL 3D Molten Liquid Blue Chrome Sculpture */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-95" />

        {/* Glowing 3D Orbital Track Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[58%] w-[74%] -translate-x-1/2 -translate-y-1/2 -rotate-[11deg] rounded-full border border-sky/25 shadow-[0_0_40px_rgba(18,181,255,0.12)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[74%] w-[88%] -translate-x-1/2 -translate-y-1/2 rotate-[12deg] rounded-full border border-dashed border-brand/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[42%] w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
        />

        {/* 3D Orbiting Marketing Platforms (GMB, Instagram, Facebook, Google, Meta, TikTok, LinkedIn, YouTube) */}
        {ORBIT_CHANNELS.map((ch, idx) => (
          <div
            key={ch.id}
            ref={(el) => {
              orbRefs.current[idx] = el;
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 flex items-center gap-2 rounded-2xl border border-white/20 bg-[#071533]/85 px-2.5 py-2 backdrop-blur-xl transition-[border-color] duration-300 will-change-transform sm:gap-2.5 sm:px-3.5 sm:py-2.5"
          >
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl shadow-md sm:h-10 sm:w-10 ${ch.bg}`}>
              {ch.icon()}
            </span>
            <span className="pr-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white sm:hidden">
              {ch.short}
            </span>
            <div className="hidden pr-1 text-left leading-tight sm:block">
              <div className="text-xs font-extrabold text-white">{ch.label}</div>
              <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-sky">
                {ch.sub}
              </div>
            </div>
          </div>
        ))}

        {/* Act 1 Kinetic Headline */}
        <div
          ref={act1Ref}
          className="pointer-events-none relative z-20 flex flex-col items-center justify-center px-4 text-center select-none will-change-transform"
        >
          <span className="rounded-full border border-sky/30 bg-[#06132f]/70 px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-sky backdrop-blur-md sm:text-xs sm:tracking-[0.38em]">
            GMB · Social · Paid · SEO
          </span>
          <h2
            className="mt-4 text-[clamp(1.95rem,7.4vw,6.8rem)] font-black leading-[0.95] tracking-[-0.04em] text-white"
            style={{ textShadow: "0 16px 52px rgba(3,9,23,0.98)" }}
          >
            STRATEGIC
            <br />
            <span className="bg-gradient-to-r from-[#e0f2fe] via-sky to-brand bg-clip-text text-transparent">
              DIGITAL MARKETING
            </span>
          </h2>
        </div>

        {/* Act 2 Kinetic Headline */}
        <div
          ref={act2Ref}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center opacity-0 select-none will-change-transform"
        >
          <span className="rounded-full border border-sky/30 bg-[#06132f]/70 px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-sky backdrop-blur-md sm:text-xs sm:tracking-[0.38em]">
            Engineered For Revenue
          </span>
          <h2
            className="mt-4 text-[clamp(1.95rem,7.4vw,6.8rem)] font-black leading-[0.95] tracking-[-0.04em] text-white"
            style={{ textShadow: "0 16px 52px rgba(3,9,23,0.98)" }}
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
