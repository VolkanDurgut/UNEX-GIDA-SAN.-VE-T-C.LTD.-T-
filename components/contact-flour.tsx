'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import s from './contact-flour.module.css';

const QUAD = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

// Yazı: r = oyuk, g = kenara yığılan un, b = yazılma sırası, a = altın satır.
const TEXT = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D text; uniform vec2 px; uniform float radius;
void main(){
  float near = 0., wide = 0., order = 0., gold = 0., weight = 0.;
  for (int i = 0; i < 48; i++) {
    float f = (float(i) + .5) / 48., a = float(i) * 2.39996, d = sqrt(f);
    vec2 q = vec2(cos(a), sin(a)) * d * px;
    near += texture(text, uv + q * radius * .32).a;
    vec4 t = texture(text, uv + q * radius * 1.7);
    wide += t.a * (1. - f * .6); order += t.r * t.a; gold += t.b * t.a; weight += t.a;
  }
  o = vec4(near / 48., wide / 34., order / max(weight, .001), gold / max(weight, .001));
}`;

// Farenin izi: r = süpürülen un, g = iki yana itilen un. Zamanla kendiliğinden kapanır.
const TRAIL = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D trail; uniform vec2 size, from, to; uniform float radius, fade, press;
void main(){
  vec4 old = texture(trail, uv);
  vec2 q = uv * size, line = to - from;
  float t = clamp(dot(q - from, line) / max(dot(line, line), .001), 0., 1.), d = distance(q, from + line * t) / radius;
  float cut = press * smoothstep(1., .35, d), rim = press * smoothstep(1.75, 1.15, d) * smoothstep(.75, 1.1, d);
  o = vec4(max(old.r - fade, cut), max((old.g - fade) * (1. - cut), rim), 0., 1.);
}`;

const FLOUR = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D words, trail; uniform vec2 size; uniform float time, scale;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.; a *= .5; } return v; }
vec2 carve(vec2 q){
  vec4 w = texture(words, q); vec4 t = texture(trail, q);
  float on = smoothstep(0., .035, time - w.b);
  return vec2(max(smoothstep(.28, .72, w.r) * on, t.r * .8), max(smoothstep(.02, .42, w.g) * (1. - smoothstep(.3, .6, w.r)) * on * .75, t.g * .7) * (1. - t.r));
}
float height(vec2 q, float bumps){ vec2 c = carve(q); return bumps + c.y * .55 - c.x * 1.15; }
void main(){
  vec2 px = 1. / size, q = uv * size / scale;
  float edge = (noise(q * .22) - .5) * 2.2 + (noise(q * .7) - .5) * 1.4;
  vec2 at = uv + vec2(edge, -edge) * px * scale * .42;
  vec2 c = carve(at);
  float e = 1.6 * scale;
  float hx = height(at + vec2(px.x * e, 0), 0.) - height(at - vec2(px.x * e, 0), 0.);
  float hy = height(at + vec2(0, px.y * e), 0.) - height(at - vec2(0, px.y * e), 0.);
  vec2 g = q * .0065; float d = .3;
  vec2 dune = vec2(fbm(g + vec2(d, 0)) - fbm(g - vec2(d, 0)), fbm(g + vec2(0, d)) - fbm(g - vec2(0, d))) * .3;
  float grains = noise(q * .9) * .5 + noise(q * 2.1) * .5;
  vec2 m = q * 1.15, k = q * .085; // ince taneler ve seyrek topaklar
  vec2 fine = vec2(noise(m + vec2(.5, 0)) - noise(m - vec2(.5, 0)), noise(m + vec2(0, .5)) - noise(m - vec2(0, .5)));
  float lump = smoothstep(.72, .95, noise(k * 1.7 + 40.));
  vec2 clod = vec2(noise(k * 3.4 + vec2(.3, 0)) - noise(k * 3.4 - vec2(.3, 0)), noise(k * 3.4 + vec2(0, .3)) - noise(k * 3.4 - vec2(0, .3))) * lump;
  vec3 n = normalize(vec3(-vec2(hx, hy) * 1.5 - dune - fine * .17 - clod * .55, 1.));
  float light = dot(n, normalize(vec3(-.55, .62, .62)));
  // Çukura düşen gölge
  float here = height(at, 0.), shade = 0.;
  for (int i = 1; i <= 12; i++) { float k = float(i) * 1.25 * scale; shade += max(0., height(at + vec2(-.66, .75) * k * px, 0.) - here - float(i) * .055); }
  shade = clamp(shade * .16, 0., 1.);
  vec3 flour = mix(vec3(.78, .725, .645), vec3(1.0, .995, .98), smoothstep(.08, .66, light)) + (grains - .5) * .028;
  vec4 w = texture(words, at);
  vec3 ink = mix(vec3(.063, .16, .298), vec3(.71, .463, .106), step(.5, w.a));
  vec3 board = mix(vec3(.90, .76, .53), ink, step(texture(trail, at).r * .8, smoothstep(.28, .72, w.r) * smoothstep(0., .035, time - w.b)));
  float dust = smoothstep(.58, .95, noise(q * 1.3) * .6 + noise(q * 3.) * .4) * .5;
  float loose = step(texture(words, at).r, .28);
  board = mix(board, vec3(.98, .95, .9), clamp(dust * (1. - c.x * .55) + loose * smoothstep(.42, .8, fbm(q * vec2(.05, .16))) * .75, 0., 1.));
  float bare = smoothstep(.42, .7, c.x);
  vec3 color = mix(flour * (1. - shade * .34), board * (1. - shade * .42), bare);
  o = vec4(color, 1.);
}`;

const WRITE_SECONDS = 2.6;

/**
 * İletişim kapağı: un serpilmiş yüzey. Başlık una parmakla yazılır gibi açılır; farenin geçtiği yerde
 * iz kalır ve yavaşça kapanır. Çizim yalnızca hareket varken sürer. WebGL yoksa başlık düz metindir.
 */
export function ContactFlour({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current, canvas = section?.querySelector('canvas'), title = section?.querySelector('h1');
    if (!section || !canvas || !title) return;
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) { section.dataset.plain = 'true'; return; }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const compile = (source: string) => {
      const program = gl.createProgram();
      for (const [type, code] of [[gl.VERTEX_SHADER, QUAD], [gl.FRAGMENT_SHADER, source]] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, code);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      }
      gl.bindAttribLocation(program, 0, 'p');
      gl.linkProgram(program);
      return { program, at: (name: string) => gl.getUniformLocation(program, name) };
    };
    const textPass = compile(TEXT), trailPass = compile(TRAIL), flourPass = compile(FLOUR);
    if (![textPass, trailPass, flourPass].every(({ program }) => gl.getProgramParameter(program, gl.LINK_STATUS))) {
      section.dataset.plain = 'true';
      return;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const target = () => {
      const texture = gl.createTexture()!, buffer = gl.createFramebuffer()!;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
      return { texture, buffer };
    };
    const source = target(), words = target();
    let trails = [target(), target()];
    const allocate = ({ texture, buffer }: ReturnType<typeof target>, width: number, height: number) => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.viewport(0, 0, width, height);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    };
    const bind = (unit: number, texture: WebGLTexture, location: WebGLUniformLocation | null) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(location, unit);
    };

    let scale = 1, quality = 1, trailSize = [1, 1], radius = 1;
    /** Başlığın sayfadaki yerini ölçüp aynı kelimeleri tuvale yazar. */
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = section;
      scale = Math.min(devicePixelRatio || 1, 1.75, Math.sqrt(3.4e6 / (width * height))) * quality;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const paper = document.createElement('canvas');
      paper.width = canvas.width;
      paper.height = canvas.height;
      const pen = paper.getContext('2d')!;
      const style = getComputedStyle(title), origin = section.getBoundingClientRect(), fontSize = parseFloat(style.fontSize);
      pen.scale(scale, scale);
      pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const items: { word: string; rect: DOMRect; gold: boolean }[] = [];
      const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        for (const match of (node.textContent ?? '').matchAll(/\S+/g)) {
          const range = document.createRange();
          range.setStart(node, match.index);
          range.setEnd(node, match.index + match[0].length);
          items.push({ word: match[0], rect: range.getBoundingClientRect(), gold: node.parentElement?.tagName === 'EM' });
        }
      }
      const total = items.reduce((sum, { rect }) => sum + rect.width + fontSize * .25, 0);
      let before = 0;
      for (const { word, rect, gold } of items) {
        const x = rect.left - origin.left, y = rect.top - origin.top + pen.measureText(word).fontBoundingBoxAscent;
        const ramp = pen.createLinearGradient(x, 0, x + rect.width, 0);
        const color = (order: number) => `rgb(${Math.round(order * 250)} 0 ${gold ? 255 : 0})`;
        ramp.addColorStop(0, color(before / total));
        before += rect.width;
        ramp.addColorStop(1, color(before / total));
        before += fontSize * .25;
        pen.fillStyle = ramp;
        pen.fillText(word, x, y);
      }
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.bindTexture(gl.TEXTURE_2D, source.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paper);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      allocate(words, canvas.width, canvas.height);
      gl.useProgram(textPass.program);
      bind(0, source.texture, textPass.at('text'));
      gl.uniform2f(textPass.at('px'), 1 / canvas.width, 1 / canvas.height);
      gl.uniform1f(textPass.at('radius'), fontSize * .05 * scale);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      trailSize = [Math.round(width / 2), Math.round(height / 2)];
      radius = Math.max(9, Math.min(17, width * .011));
      trails.forEach((trail) => allocate(trail, trailSize[0], trailSize[1]));
    };

    let written = still ? 2 : 0, writing = false, visible = true, frame = 0, last = 0, awakeUntil = 0;
    let points: number[][] = [], previous: number[] | null = null;
    const stamp = (from: number[], to: number[], press: number, fade: number) => {
      const [front, back] = trails;
      gl.bindFramebuffer(gl.FRAMEBUFFER, back.buffer);
      gl.viewport(0, 0, trailSize[0], trailSize[1]);
      gl.useProgram(trailPass.program);
      bind(0, front.texture, trailPass.at('trail'));
      gl.uniform2f(trailPass.at('size'), trailSize[0], trailSize[1]);
      gl.uniform2f(trailPass.at('from'), from[0], from[1]);
      gl.uniform2f(trailPass.at('to'), to[0], to[1]);
      gl.uniform1f(trailPass.at('radius'), radius);
      gl.uniform1f(trailPass.at('press'), press);
      gl.uniform1f(trailPass.at('fade'), fade);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      trails = [back, front];
    };
    const paint = () => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(flourPass.program);
      bind(0, words.texture, flourPass.at('words'));
      bind(1, trails[0].texture, flourPass.at('trail'));
      gl.uniform2f(flourPass.at('size'), canvas.width, canvas.height);
      gl.uniform1f(flourPass.at('scale'), scale);
      gl.uniform1f(flourPass.at('time'), written);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    let owed = 0, slow = 0, frames = 0;
    const step = (now: number) => {
      const dt = Math.min(.1, Math.max(0, (now - last) / 1000));
      // Ekran kartı yetişemiyorsa çözünürlük bir kez düşürülür.
      if (quality === 1 && ++frames > 4) {
        slow += dt;
        if (frames === 16) {
          if (slow / 12 > .03) { quality = .6; measure(); }
          else quality = .999;
        }
      }
      last = now;
      if (writing && written < 1.1) written += dt / WRITE_SECONDS;
      // 8 bitlik dokuda en küçük adım 1/255: iz yaklaşık on saniyede kapanır.
      owed += dt * 25;
      const fade = owed >= 1 ? Math.floor(owed) / 255 : 0;
      owed %= 1;
      if (points.length) {
        points.forEach((point, index) => { stamp(previous ?? point, point, 1, index ? 0 : fade); previous = point; });
        points = [];
      } else if (fade) stamp([-99, -99], [-99, -99], 0, fade);
      paint();
      frame = visible && (written < 1.1 || now < awakeUntil) ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const move = (event: PointerEvent) => {
      const { left, top, height } = section.getBoundingClientRect();
      points.push([(event.clientX - left) / 2, (height - event.clientY + top) / 2]);
      awakeUntil = performance.now() + 11000;
      wake();
    };
    const leave = () => { previous = null; };

    let active = true, ready = false;
    const start = () => {
      if (!active) return;
      ready = true;
      measure();
      paint();
      section.dataset.live = 'true';
      if (still) return;
      setTimeout(() => { if (active) { writing = true; section.dataset.open = 'true'; wake(); } }, 350);
      section.addEventListener('pointermove', move, { passive: true });
      section.addEventListener('pointerleave', leave);
    };
    const style = getComputedStyle(title);
    document.fonts.load(`${style.fontWeight} 80px ${style.fontFamily}`, title.textContent ?? '').then(start, start);
    const resizer = new ResizeObserver(() => { if (ready) { measure(); paint(); } });
    resizer.observe(section);
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && ready) wake(); });
    watcher.observe(section);
    const lost = (event: Event) => { event.preventDefault(); cancelAnimationFrame(frame); active = false; delete section.dataset.live; section.dataset.plain = 'true'; };
    canvas.addEventListener('webglcontextlost', lost);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      section.removeEventListener('pointermove', move);
      section.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('webglcontextlost', lost);
    };
  }, []);

  return (
    <section ref={root} className={`ph-hero-g2 ${s.cover}`}>
      <canvas aria-hidden="true" />
      <div className={s.copy}>{children}</div>
    </section>
  );
}
