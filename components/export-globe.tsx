'use client';

import { useEffect, useRef } from 'react';
import { contactCoordinates } from '@/lib/contact-location';
import geography from '@/lib/globe-land.json';
import styles from './export-story.module.css';

/*
 * Uydu görüntülü 3B dünya. Bölüm ekrana girince ufuktan yükselir; seçili bölgeye döner ve o bölge aydınlanır.
 * Dönüş bitince çizim durur, bu yüzden beklerken ekran kartını kullanmaz. Ek kütüphane yoktur (WebGL2).
 * Görüntüler: NASA Blue Marble / Black Marble, Natural Earth kara maskesi.
 * Rota veya ülke iddiası içermez; bölge ışığı yumuşaktır, yalnızca Türkiye sınırıyla vurgulanır.
 */
const RAD = Math.PI / 180;
const [MILL_LAT, MILL_LON] = contactCoordinates; // Tekirdağ
/** Kürenin yalnızca üst kısmı görünür; bölge, görünen alanın ortasına bu kadar derece yukarıda gelir. */
const LIFT = 31;
const INTRO_SECONDS = 2.6;
const DISTANCE = 3.4;
const FOCAL = Math.sqrt(DISTANCE * DISTANCE - 1);
const MAX_PIXELS = 1_800_000;
const TEXTURES = ['/media/earth-day-4k.webp', '/media/earth-night.webp', '/media/earth-terrain.webp'];
const UNIFORMS = ['mid', 'rad', 'lon', 'lat', 'focus', 'reach', 'day', 'nite', 'terrain', 'turkey'] as const;

const VERTEX = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
out vec4 color;
uniform vec2 mid;
uniform float rad, lon, lat, reach;
uniform vec3 focus;
uniform sampler2D day, nite, terrain, turkey;
const float PI = 3.14159265, DIST = ${DISTANCE.toFixed(4)}, FOCAL = ${FOCAL.toFixed(6)};

vec3 toEarth(vec3 v) {
  float a = cos(lon), b = sin(lon), c = cos(lat), d = sin(lat);
  float depth = c * v.z - d * v.y;
  return vec3(a * v.x + b * depth, d * v.z + c * v.y, -b * v.x + a * depth);
}

void main() {
  vec2 q = (gl_FragCoord.xy - mid) / rad;
  float r = length(q), px = 1.5 / rad;
  if (r > 2.1) { color = vec4(0.); return; }
  vec3 sun = normalize(vec3(-.75, .55, .38));

  // Atmosfer halesi, beyaz zemine göre
  float side = .35 + .65 * smoothstep(-.7, .9, dot(normalize(vec3(q, .25)), sun));
  float halo = (exp(-(r - 1.) * 9.) + exp(-(r - 1.) * 34.)) * .55;
  float ha = clamp(halo * side, 0., 1.) * step(1. - px, r) * smoothstep(2.1, 1.2, r);
  vec4 result = vec4(vec3(.36, .56, .86) * ha * .62, ha * .62);

  if (r < 1. + px) {
    vec3 ray = normalize(vec3(q * (min(r, .9999) / max(r, 1e-5)), -FOCAL));
    float B = ray.z * DIST, h = max(B * B - DIST * DIST + 1., 0.);
    vec3 n = normalize(vec3(0., 0., DIST) + ray * (-B - sqrt(h)));
    vec3 e = toEarth(n);
    vec2 uv = vec2(atan(e.x, e.z) / (2. * PI) + .5, .5 - asin(clamp(e.y, -1., 1.)) / PI);
    vec2 dx = dFdx(uv), dy = dFdy(uv);
    dx.x -= round(dx.x);
    dy.x -= round(dy.x);

    vec3 satellite = pow(textureGrad(day, uv, dx, dy).rgb, vec3(1.12));
    float ground = textureGrad(terrain, uv, dx, dy).r;
    float water = 1. - smoothstep(.07, .21, ground);

    // Yer şekilleri
    vec2 s = vec2(1. / 2048., 1. / 1024.);
    #define HEIGHT(o) max(textureGrad(terrain, uv + o, dx, dy).r, .282)
    float hx = HEIGHT(vec2(s.x, 0.)) - HEIGHT(vec2(-s.x, 0.));
    float hy = HEIGHT(vec2(0., s.y)) - HEIGHT(vec2(0., -s.y));
    vec3 east = normalize(cross(vec3(0., cos(lat), sin(lat)), n) + 1e-5), north = cross(n, east);
    vec3 bump = normalize(n + (1. - water) * 3. * (-hx * east + hy * north));
    float light = smoothstep(-.12, .75, dot(bump, sun));
    vec3 view = normalize(vec3(0., 0., DIST) - n);
    float rim = pow(1. - max(dot(n, view), 0.), 3.);
    float shine = pow(max(dot(reflect(-sun, n), view), 0.), 38.) * water;

    // Gece tonları ve şehir ışıkları
    float tone = dot(satellite, vec3(.3, .5, .2));
    vec3 land = mix(vec3(.034, .092, .172), vec3(.20, .25, .305), smoothstep(.03, .70, tone));
    vec3 sea = vec3(.011, .047, .104) + satellite * vec3(.13, .26, .39);
    vec3 col = mix(land, sea, water) * (.42 + 1.15 * light) + shine * vec3(1., .82, .62) * .12;
    float fine = textureGrad(nite, uv, dx * .7, dy * .7).r - textureLod(nite, uv, 5.).r;
    float wide = textureLod(nite, uv, 2.6).r - textureLod(nite, uv, 6.).r;
    float city = smoothstep(.02, .26, fine) * (1. - water * .9);
    float glow = smoothstep(0., .10, wide) * (1. - water * .8);
    col += (city * vec3(1., .70, .32) * 1.65 + glow * vec3(1., .50, .16) * .30) * (1.1 - .35 * light);

    // Seçili bölgenin ışığı
    float lit = smoothstep(cos(reach), cos(reach * .45), dot(e, focus)) * (1. - water * .82);
    col += lit * (land * .85 + vec3(.135, .098, .048)) * (.5 + .7 * light);

    // Türkiye: 24–47 D, 34–44 K
    vec2 t = vec2(((uv.x - .5) * 360. - 24.) / 23., (44. - (.5 - uv.y) * 180.) / 10.);
    if (t.x > 0. && t.x < 1. && t.y > 0. && t.y < 1.) {
      vec3 m = texture(turkey, t).rgb * smoothstep(.06, .34, dot(n, view));
      vec3 amber = mix(vec3(1., .50, .14), vec3(1., .66, .28), smoothstep(0., 1., tone * 1.6));
      col = mix(col, amber * (.72 + .55 * light), m.r * .79);
      col += vec3(1., .48, .12) * (m.g * (1. - m.r) * .75 + m.b * .75);
    }
    col += vec3(.46, .67, .98) * rim * (.18 + 1.05 * smoothstep(-.35, .8, dot(n, sun)));
    col /= 1. + max(max(col.r, max(col.g, col.b)) - 1., 0.) * .7;
    float disc = 1. - smoothstep(1. - px, 1. + px, r);
    result = vec4(mix(result.rgb, col, disc), mix(result.a, 1., disc));
  }
  color = result;
}`;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Görsel yüklenemedi: ${src}`));
    image.src = src;
  });
}

/** Kırmızı: ülke dolgusu, yeşil: dış ışıma, mavi: kenar çizgisi. */
function turkeyMask() {
  const width = 2048, height = 1024;
  function layer(paint: (ctx: CanvasRenderingContext2D) => void) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = ctx.strokeStyle = '#fff';
    ctx.beginPath();
    for (const ring of geography.turkey) {
      ring.forEach(([lon, lat], i) => {
        const x = (lon - 24) / 23 * width, y = (44 - lat) / 10 * height;
        if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      });
      ctx.closePath();
    }
    paint(ctx);
    return ctx.getImageData(0, 0, width, height).data;
  }
  const fill = layer(ctx => ctx.fill());
  const glow = layer(ctx => { ctx.shadowColor = '#fff'; ctx.shadowBlur = 90; ctx.fill(); });
  const line = layer(ctx => { ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.stroke(); });
  const mask = new ImageData(width, height);
  for (let i = 0; i < fill.length; i += 4) {
    mask.data[i] = fill[i];
    mask.data[i + 1] = glow[i];
    mask.data[i + 2] = line[i];
    mask.data[i + 3] = 255;
  }
  return mask;
}

/** Bölge merkezi ve ışığın yarıçapı (derece). */
export type Focus = { lon: number; lat: number; reach: number };

function createRenderer(gl: WebGL2RenderingContext, images: TexImageSource[]) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Küre çizimi hazırlanamadı');
  gl.useProgram(program);
  const at = Object.fromEntries(UNIFORMS.map(name => [name, gl.getUniformLocation(program, name)]));

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const sharp = gl.getExtension('EXT_texture_filter_anisotropic');
  const textures = images.map((image, unit) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, unit < 3 ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    return texture;
  });
  ['day', 'nite', 'terrain', 'turkey'].forEach((name, unit) => gl.uniform1i(at[name], unit));

  return {
    draw(x: number, y: number, radius: number, lon: number, lat: number, focus: Focus) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.uniform2f(at.mid, x, gl.drawingBufferHeight - y);
      gl.uniform1f(at.rad, radius);
      gl.uniform1f(at.lon, lon);
      gl.uniform1f(at.lat, lat);
      const a = focus.lon * RAD, b = focus.lat * RAD;
      gl.uniform3f(at.focus, Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b));
      gl.uniform1f(at.reach, focus.reach * RAD);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      textures.forEach(texture => gl.deleteTexture(texture));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const ease = (x: number) => 1 - (1 - x) ** 3;

export function ExportGlobe({ label, focus }: { label: string; focus: Focus }) {
  const focusRef = useRef(focus);
  const wakeRef = useRef<() => void>(() => {});
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    focusRef.current = focus;
    wakeRef.current();
  }, [focus]);

  useEffect(() => {
    const canvas = canvasRef.current, stage = stageRef.current, marker = markerRef.current;
    const section = canvas?.closest('section');
    if (!canvas || !stage || !marker || !section) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let renderer: ReturnType<typeof createRenderer> | null = null;
    let closed = false, loading = false, near = false, started = false;
    let frame = 0, last = 0, intro = 0, quality = 1, slow = 0, counted = 0;
    let width = 0, height = 0, scale = 1, endX = 0, endY = 0, endRadius = 1, radius = 1;
    let turnX = 0, turnY = 0, spin = 0, grab: { x: number; y: number } | null = null;
    const view = { ...focusRef.current };

    // Küre açılamazsa hazır görsel gösterilir.
    const fail = () => { cancelAnimationFrame(frame); renderer = null; section.dataset.globe = 'image'; };

    function render() {
      if (!renderer || !width) return;
      const step = ease(intro);
      radius = endRadius;
      const x = endX, y = endY + (1 - step) * endRadius * .34;
      const lon = (view.lon - (1 - step) * 46 + turnX) * RAD;
      const lat = (view.lat - LIFT + turnY) * RAD;
      renderer.draw(x * scale, y * scale, radius * scale, lon, lat, view);

      const delta = MILL_LON * RAD - lon, up = MILL_LAT * RAD;
      const front = Math.cos(up) * Math.cos(delta);
      const z = Math.cos(lat) * front + Math.sin(lat) * Math.sin(up);
      const k = FOCAL / (DISTANCE - z) * radius;
      marker!.style.transform = `translate(${x + Math.cos(up) * Math.sin(delta) * k}px, ${y - (Math.cos(lat) * Math.sin(up) - Math.sin(lat) * front) * k}px)`;
      marker!.style.opacity = z > 1 / DISTANCE + .02 ? '1' : '0';
    }

    function resize() {
      const box = section!.getBoundingClientRect(), target = stage!.getBoundingClientRect();
      width = box.width;
      height = box.height;
      endRadius = target.width / 2;
      endX = target.left - box.left + endRadius;
      endY = target.top - box.top + target.height / 2;
      scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (width * height))) * quality;
      const w = Math.round(width * scale), h = Math.round(height * scale);
      if (canvas!.width !== w || canvas!.height !== h) { canvas!.width = w; canvas!.height = h; }
      render();
    }

    function tick(now: number) {
      const elapsed = (now - last) / 1000, step = Math.min(.06, elapsed);
      last = now;
      if (started) intro = Math.min(1, intro + step / INTRO_SECONDS);
      if (!grab) {
        turnX += spin;
        spin *= .94;
        turnX *= 1 - step * .55;
        turnY *= 1 - step * .55;
      }
      const goal = focusRef.current, follow = 1 - Math.exp(-step * 2.6);
      const turn = ((goal.lon - view.lon + 540) % 360) - 180;
      view.lon += turn * follow;
      view.lat += (goal.lat - view.lat) * follow;
      view.reach += (goal.reach - view.reach) * follow;
      render();
      const moving = Math.abs(turn) + Math.abs(goal.lat - view.lat) + Math.abs(spin) + Math.abs(turnX) + Math.abs(turnY);
      if (!grab && moving < .04 && (intro === 1 || !started)) { frame = 0; return; }
      // Yavaş ekran kartlarında çözünürlüğü kademeli düşür.
      counted += 1;
      if (elapsed > .03) slow += 1;
      if (counted === 45) {
        if (slow > 25 && quality > .5) { quality *= .78; resize(); }
        counted = slow = 0;
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!renderer || !near || document.hidden) return;
      if (still.matches) { intro = 1; turnX = turnY = spin = 0; Object.assign(view, focusRef.current); render(); return; }
      last = performance.now();
      counted = slow = 0;
      frame = requestAnimationFrame(tick);
    }

    wakeRef.current = () => { if (!frame || still.matches) sync(); };

    async function load() {
      loading = true;
      try {
        const gl = canvas!.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' });
        if (!gl) throw new Error('WebGL2 yok');
        const images = await Promise.all(TEXTURES.map(loadImage));
        if (closed) return;
        renderer = createRenderer(gl, [...images, turkeyMask()]);
        resize();
        section!.dataset.globe = 'ready';
        sync();
      } catch {
        if (!closed) fail();
      }
    }

    // Görüntüler ancak bölüme yaklaşınca yüklenir.
    const approach = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near && !loading) load();
      sync();
    }, { rootMargin: '700px 0px' });
    const arrival = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) { started = true; wakeRef.current(); }
    }, { threshold: .35 });
    const sizes = new ResizeObserver(resize);

    function down(e: PointerEvent) {
      if (still.matches || !renderer) return;
      const box = section!.getBoundingClientRect();
      if (Math.hypot(e.clientX - box.left - endX, e.clientY - box.top - endY) > endRadius) return;
      grab = { x: e.clientX, y: e.clientY };
      spin = 0;
      stage!.setPointerCapture(e.pointerId);
      wakeRef.current();
    }
    function move(e: PointerEvent) {
      if (!grab) return;
      const degrees = 62 / radius;
      spin = -(e.clientX - grab.x) * degrees;
      turnX += spin;
      if (e.pointerType === 'mouse') turnY = Math.max(-50, Math.min(45, turnY + (e.clientY - grab.y) * degrees));
      grab = { x: e.clientX, y: e.clientY };
    }
    const release = () => { grab = null; };

    approach.observe(section);
    arrival.observe(section);
    sizes.observe(section);
    sizes.observe(stage);
    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', release);
    stage.addEventListener('pointercancel', release);
    canvas.addEventListener('webglcontextlost', fail);
    still.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      closed = true;
      wakeRef.current = () => {};
      cancelAnimationFrame(frame);
      approach.disconnect();
      arrival.disconnect();
      sizes.disconnect();
      stage.removeEventListener('pointerdown', down);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerup', release);
      stage.removeEventListener('pointercancel', release);
      canvas.removeEventListener('webglcontextlost', fail);
      still.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      renderer?.dispose();
      delete section.dataset.globe;
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className={styles.globe} aria-hidden="true" />
      <span ref={markerRef} className={styles.marker} aria-hidden="true" />
      <div ref={stageRef} className={styles.earth} role="img" aria-label={label} />
    </>
  );
}
