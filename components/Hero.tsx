"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const PHOTO = "/img/118-1-scaled.webp";
const IMG_W = 2400, IMG_H = 1566;
const HORIZON = 0.565; // waterline in the photo (0 = top, 1 = bottom)
const MAX_DROPS = 8;

const VERT = `attribute vec2 p; varying vec2 v;
void main(){ v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `precision mediump float;
varying vec2 v;
uniform sampler2D tex;
uniform vec2 scale, offs;
uniform float t, horizon, aspect, intro;
uniform vec4 drops[${MAX_DROPS}];
void main(){
  vec2 uv = v * scale + offs;
  float water = smoothstep(horizon, horizon + .035, uv.y);
  float depth = clamp((uv.y - horizon) / (1. - horizon), 0., 1.);
  float k = 1. / (depth + .09);
  // slow ambient swell, finer toward the horizon (perspective)
  vec2 d = vec2(
    sin(uv.y * k * 16. + t * 1.4 + sin(uv.x * 5. + t * .45) * 1.6) * .0017,
    sin(uv.x * 12. + uv.y * k * 8. - t * 1.1) * .0009
  ) * (.3 + depth) * intro;
  // elliptical ripple rings (flattened = seen at a low angle over the water)
  float light = 0.;
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    vec4 dr = drops[i];
    float age = t - dr.z;
    if (dr.w <= 0. || age < 0. || age > 6.) continue;
    vec2 q = v - dr.xy; q.x *= aspect; q.y *= 2.6;
    float dist = length(q);
    float ring = dist - age * .14;
    float w = sin(ring * 70.) * exp(-abs(ring) * 13.) * exp(-age * .7) * dr.w * smoothstep(.03, -.01, ring);
    vec2 dir = q / max(dist, .0001);
    d += vec2(dir.x / aspect, dir.y / 2.6) * w * .0095;
    light += w;
  }
  vec4 c = texture2D(tex, uv + d * water);
  c.rgb += light * .1 * water;
  gl_FragColor = c;
}`;

/** Full-bleed hero: the photo's sea is a live water surface (WebGL); the title sits in the sky. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = root.current!;
    const cv = canvas.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- intro: the scene opens from the waterline, then the title rises ----------
    const ctx = gsap.context(() => {
      if (reduce) return;
      const h = `${(HORIZON * 100).toFixed(1)}%`;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(".hero-media", { clipPath: `inset(${h} 0% calc(100% - ${h}) 0%)` }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" }, 0)
        .from(".hero-media-inner", { scale: 1.18, duration: 2.4, ease: "power3.out" }, 0)
        .from(".hero-title .c", { yPercent: 115, rotate: 6, duration: 1.1, stagger: 0.035 }, 0.6)
        .from(".hero-tag", { autoAlpha: 0, y: 18, duration: 0.9 }, 1.0)
        .from([".hero-lead", ".hero-cta"], { autoAlpha: 0, y: 22, duration: 0.8, stagger: 0.1 }, 1.15);
      // gentle drift while scrolling away (stays inside the section)
      gsap.to(".hero-media-inner", { yPercent: 8, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true } });
    }, section);

    if (reduce) return () => ctx.revert();

    // ---------- water surface ----------
    const gl = cv.getContext("webgl", { premultipliedAlpha: false, antialias: false });
    if (!gl) return () => ctx.revert();

    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => ctx.revert();
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uScale = U("scale"), uOffs = U("offs"), uT = U("t"), uAsp = U("aspect"), uIntro = U("intro"), uDrops = U("drops");
    gl.uniform1f(U("horizon"), HORIZON);

    const drops = new Float32Array(MAX_DROPS * 4);
    let di = 0, t = 0, raf = 0, visible = true, ready = false, last = performance.now(), intro = 0;
    const addDrop = (x: number, y: number, s: number) => { drops.set([x, y, t, s], di * 4); di = (di + 1) % MAX_DROPS; };

    // same crop as object-fit: cover + object-position(--px, --py)
    let W = 0, H = 0, sy = 1, py = 0.5;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = cv.clientWidth; H = cv.clientHeight;
      if (!W || !H) return;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      const cs = getComputedStyle(cv);
      const px = parseFloat(cs.getPropertyValue("--px")) || 0.5;
      py = parseFloat(cs.getPropertyValue("--py")) || 0.5;
      const A = W / H, I = IMG_W / IMG_H;
      const sx = A > I ? 1 : A / I;
      sy = A > I ? I / A : 1;
      gl.uniform2f(uScale, sx, sy);
      gl.uniform2f(uOffs, (1 - sx) * px, (1 - sy) * py);
      gl.uniform1f(uAsp, A);
    };
    const waterY = () => (HORIZON - (1 - sy) * py) / sy; // waterline in screen space

    const img = new window.Image();
    img.decoding = "async";
    img.src = PHOTO;
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      ready = true;
      resize();
      cv.classList.add("on");
      addDrop(0.36, Math.min(0.95, waterY() + 0.2), 0.9); // first drop beside her as the scene opens
    };

    let nextAuto = 3.2;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (ready && visible) {
        t += dt;
        intro = Math.min(1, intro + dt * 0.5);
        if (t > nextAuto) {
          const wy = waterY();
          addDrop(0.12 + Math.random() * 0.76, wy + (1 - wy) * (0.25 + Math.random() * 0.6), 0.45);
          nextAuto = t + 2.6 + Math.random() * 2.2;
        }
        gl.uniform1f(uT, t);
        gl.uniform1f(uIntro, intro);
        gl.uniform4fv(uDrops, drops);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // pointer leaves a soft wake on the water; a click drops a stone
    let lx = -1, ly = -1, lt = 0;
    const toUV = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    const onMove = (e: PointerEvent) => {
      const [x, y] = toUV(e);
      if (y < waterY() + 0.02 || y > 1 || x < 0 || x > 1) return;
      if (t - lt < 0.09 || Math.hypot(x - lx, y - ly) < 0.025) return;
      lx = x; ly = y; lt = t;
      addDrop(x, y, 0.5);
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button")) return;
      const [x, y] = toUV(e);
      if (y < waterY() + 0.02) return;
      addDrop(x, y, 1.15);
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerdown", onDown);
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(section);
    window.addEventListener("resize", resize);

    return () => {
      ctx.revert();
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener("resize", resize);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerdown", onDown);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  const letters = (word: string) => word.split("").map((ch, i) => <span key={i} className="c">{ch}</span>);

  return (
    <section id="home" ref={root} className="frame hero">
      <div className="hero-media" aria-hidden="true">
        <div className="hero-media-inner">
          <Image src={PHOTO} alt="" fill priority sizes="(max-width: 900px) 300vw, 100vw" quality={85} className="hero-photo" />
          <canvas ref={canvas} className="hero-water" />
        </div>
        <div className="hero-shade" />
      </div>

      <div className="hero-inner wrap">
        <div className="hero-copy">
          <h1 className="hero-title" aria-label="Ashtanga Yoga in the heart of Lombok">
            <span className="w" aria-hidden="true">{letters("Ashtanga")}</span>
            <span className="w" aria-hidden="true">{letters("Yoga")}</span>
          </h1>
          <p className="hero-tag" aria-hidden="true">in the heart of Lombok</p>
          <p className="hero-lead">Retreats, intensives &amp; daily Mysore classes with an SYC-authorised teacher.</p>
          <div className="row hero-cta">
            <a href="#contact" className="btn btn-ink">Book Now</a>
            <a href="#practice" className="btn btn-line">Explore the practice</a>
          </div>
        </div>
      </div>
    </section>
  );
}
