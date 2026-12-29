'use client';

import { useEffect, useRef } from 'react';
import { contactCoordinates } from '@/lib/contact-location';
import styles from './export-story.module.css';

/*
 * Uydu görüntülü 3B dünya. Bölüm ekrana girince ufuktan yükselir; seçili bölgeye döner ve o bölge aydınlanır.
 * Dönüş bitince çizim durur, bu yüzden beklerken ekran kartını kullanmaz. Ek kütüphane yoktur (WebGL2).
 * Görüntüler: NASA Blue Marble / Black Marble, Natural Earth yer şekilleri.
 * Türkiye’den seçili bölgeye ince bir rota çizilir; rota bölgenin ışığında yumuşakça biter, ülke veya liman göstermez.
 */
const RAD = Math.PI / 180;
const [MILL_LAT, MILL_LON] = contactCoordinates; // Tekirdağ
const INTRO_SECONDS = 2.6;
const DISTANCE = 3.4;
const FOCAL = Math.sqrt(DISTANCE * DISTANCE - 1);
/** Rotanın çizim süresi (sn) ve nokta sayısı. */
const ROUTE_SECONDS = 2.1;
const SETTLE_SECONDS = .9;
const ROUTE_POINTS = 72;
const MAX_PIXELS = 1_800_000;
const TEXTURES = ['/media/ihracat/dunya-gunduz-4k.webp', '/media/ihracat/dunya-gece.webp', '/media/ihracat/dunya-arazi.webp'];
const UNIFORMS = ['mid', 'rad', 'lon', 'lat', 'focus', 'reach', 'day', 'nite', 'terrain'] as const;

const VERTEX = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
out vec4 color;
uniform vec2 mid;
uniform float rad, lon, lat, reach;
uniform vec3 focus;
uniform sampler2D day, nite, terrain;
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

  // Atmosfer halesi, lacivert zemine göre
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
    vec3 land = mix(vec3(.022, .064, .130), vec3(.105, .155, .235), smoothstep(.03, .70, tone));
    vec3 sea = vec3(.006, .028, .070) + satellite * vec3(.07, .16, .28);
    vec3 col = mix(land, sea, water) * (.50 + 1.05 * light) + shine * vec3(1., .82, .62) * .12;
    float fine = textureGrad(nite, uv, dx * .7, dy * .7).r - textureLod(nite, uv, 5.).r;
    float wide = textureLod(nite, uv, 2.6).r - textureLod(nite, uv, 6.).r;
    float city = smoothstep(.02, .26, fine) * (1. - water * .9);
    float glow = smoothstep(0., .10, wide) * (1. - water * .8);
    col += (city * vec3(1., .70, .32) * 2.1 + glow * vec3(1., .50, .16) * .34) * (1.1 - .25 * light);

    // Seçili bölgenin ışığı
    float lit = smoothstep(cos(reach), cos(reach * .45), dot(e, focus)) * (1. - water * .82);
    col += lit * (land * .85 + vec3(.075, .066, .052)) * (.5 + .7 * light);

    col += vec3(.46, .67, .98) * rim * (.18 + 1.05 * smoothstep(-.35, .8, dot(n, sun)));
    col /= 1. + max(max(col.r, max(col.g, col.b)) - 1., 0.) * .7;
    float disc = 1. - smoothstep(1. - px, 1. + px, r);
    result = vec4(mix(result.rgb, col, disc), mix(result.a, 1., disc));
  }
  color = result;
}`;

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

/** Görüntü arka planda çözülür; sayfa bu sırada akmaya devam eder. */
async function loadImage(src: string): Promise<TexImageSource> {
  if ('createImageBitmap' in window) {
    try {
      const answer = await fetch(src);
      if (answer.ok) return await createImageBitmap(await answer.blob());
    } catch { /* Aşağıdaki yol denenir. */ }
  }
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Görsel yüklenemedi: ${src}`));
    image.src = src;
  });
}

/** Bölge merkezi, ışığın yarıçapı ve kürenin bakışı [boylam, enlem] (derece). */
export type Focus = { lon: number; lat: number; reach: number; view: number[]; tag: 'above' | 'right' | 'below' };
type Light = Pick<Focus, 'lon' | 'lat' | 'reach'>;
type Vec = [number, number, number];

const toVec = (lon: number, lat: number): Vec => [Math.sin(lon * RAD) * Math.cos(lat * RAD), Math.sin(lat * RAD), Math.cos(lon * RAD) * Math.cos(lat * RAD)];

/** Tekirdağ’dan bölge merkezine, yüzeyin biraz üzerinden geçen en kısa yol. */
function routeTo({ lon, lat }: Light) {
  const from = toVec(MILL_LON, MILL_LAT), to = toVec(lon, lat);
  const angle = Math.acos(from[0] * to[0] + from[1] * to[1] + from[2] * to[2]);
  const rise = Math.min(.045, angle * .13);
  return Array.from({ length: ROUTE_POINTS }, (_, i) => {
    const t = i / (ROUTE_POINTS - 1), up = 1 + rise * Math.sin(Math.PI * t);
    const a = Math.sin((1 - t) * angle) / Math.sin(angle) * up, b = Math.sin(t * angle) / Math.sin(angle) * up;
    return from.map((value, axis) => value * a + to[axis] * b) as Vec;
  });
}

/** Hazırlık karelere bölünür: her karede en çok bir doku ekran kartına gönderilir. */
async function createRenderer(gl: WebGL2RenderingContext, images: TexImageSource[]) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  await nextFrame();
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
  const textures: WebGLTexture[] = [];
  for (const [unit, image] of images.entries()) {
    await nextFrame();
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    textures.push(texture);
    if (image instanceof ImageBitmap) image.close();
  }
  ['day', 'nite', 'terrain'].forEach((name, unit) => gl.uniform1i(at[name], unit));

  return {
    draw(x: number, y: number, radius: number, lon: number, lat: number, focus: Light) {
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
/** Işığın yolu: yumuşak kalkış, yumuşak varış. */
const glide = (x: number) => x * x * (3 - 2 * x);

export function ExportGlobe({ label, focus }: { label: string; focus: Focus }) {
  const focusRef = useRef(focus);
  const wakeRef = useRef<() => void>(() => {});
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    focusRef.current = focus;
    wakeRef.current();
  }, [focus]);

  useEffect(() => {
    const canvas = canvasRef.current, stage = stageRef.current, marker = markerRef.current, route = routeRef.current;
    const section = canvas?.closest('section');
    if (!canvas || !stage || !marker || !route || !section) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let renderer: Awaited<ReturnType<typeof createRenderer>> | null = null;
    let closed = false, loading = false, onScreen = false, started = false;
    let frame = 0, last = 0, intro = 0, quality = 1, slow = 0, counted = 0;
    let width = 0, height = 0, scale = 1, endX = 0, endY = 0, endRadius = 1, radius = 1;
    let turnX = 0, turnY = 0, spin = 0, grab: { x: number; y: number } | null = null;
    const { lon: startLon, lat: startLat, reach } = focusRef.current;
    const view = { lon: startLon, lat: startLat, reach, viewLon: focusRef.current.view[0], viewLat: focusRef.current.view[1] };

    // Rota: önce eskisi söner, sonra yenisi Türkiye’den bölgeye doğru uzar.
    const [fade, track, glow, line, tail] = ['linearGradient', '[data-track]', '[data-glow]', '[data-line]', '[data-tail]'].map(name => route.querySelector(name)!);
    const tip = route.querySelector('[data-tip]')!, halo = route.querySelector('[data-halo]')!, ring = route.querySelector('[data-ring]')!;
    const path = { goal: focusRef.current, points: routeTo(focusRef.current), grown: 0, settled: 0, shown: 1 };
    const setPath = (goal: Focus, grown: number) => Object.assign(path, { goal, points: routeTo(goal), grown, settled: grown, shown: 1 });
    marker.dataset.tag = path.goal.tag;

    /** Dünya üzerindeki noktanın ekrandaki yeri; ufkun arkasındaysa `hidden`. */
    function project([px, py, pz]: Vec, x: number, y: number, lon: number, lat: number) {
      const side = px * Math.cos(lon) - pz * Math.sin(lon), front = pz * Math.cos(lon) + px * Math.sin(lon);
      const up = Math.cos(lat) * py - Math.sin(lat) * front, z = Math.cos(lat) * front + Math.sin(lat) * py;
      const k = FOCAL / (DISTANCE - z);
      return { x: x + side * k * radius, y: y - up * k * radius, hidden: z < 1 / DISTANCE && Math.hypot(side, up) * k < 1 };
    }

    function drawRoute(x: number, y: number, lon: number, lat: number) {
      const reached = glide(path.grown) * (ROUTE_POINTS - 1), whole = Math.floor(reached);
      const points = path.points.slice(0, whole + 1);
      const next = path.points[whole + 1];
      if (next) points.push(points[whole].map((value, axis) => value + (next[axis] - value) * (reached - whole)) as Vec);
      const flat = points.map(point => project(point, x, y, lon, lat));
      const trace = (list: typeof flat) => {
        let d = '', pen = false;
        for (const point of list) {
          if (!point.hidden) d += `${pen ? 'L' : 'M'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
          pen = !point.hidden;
        }
        return d;
      };
      const d = trace(flat);
      track.setAttribute('d', trace(path.points.map(point => project(point, x, y, lon, lat))));
      glow.setAttribute('d', d);
      line.setAttribute('d', d);
      tail.setAttribute('d', trace(flat.slice(-11)));
      const start = flat[0], end = project(path.points[ROUTE_POINTS - 1], x, y, lon, lat), head = flat[flat.length - 1];
      for (const [name, value] of [['x1', start.x], ['y1', start.y], ['x2', end.x], ['y2', end.y]] as const) fade.setAttribute(name, value.toFixed(1));
      for (const mark of [tip, halo, ring]) mark.setAttribute('transform', `translate(${head.x.toFixed(1)} ${head.y.toFixed(1)})`);
      const visible = path.grown > 0 && !head.hidden, light = visible ? 1 - path.settled : 0;
      tip.setAttribute('opacity', String(light));
      tail.setAttribute('opacity', String(light));
      halo.setAttribute('opacity', String(visible ? path.settled : 0));
      ring.setAttribute('r', String(6 + 26 * ease(path.settled)));
      ring.setAttribute('opacity', String(visible && path.settled > 0 ? .8 * (1 - path.settled) : 0));
      route!.style.opacity = String(path.shown);
    }

    // Küre açılamazsa hazır görsel gösterilir.
    const fail = () => { cancelAnimationFrame(frame); renderer = null; section.dataset.globe = 'image'; };

    function render() {
      if (!renderer || !width) return;
      const step = ease(intro);
      radius = endRadius;
      const x = endX, y = endY + (1 - step) * endRadius * .34;
      const lon = (view.viewLon - (1 - step) * 46 + turnX) * RAD;
      const lat = (view.viewLat + turnY) * RAD;
      renderer.draw(x * scale, y * scale, radius * scale, lon, lat, view);
      drawRoute(x, y, lon, lat);

      const mill = project(path.points[0], x, y, lon, lat);
      marker!.style.transform = `translate(${mill.x}px, ${mill.y}px)`;
      marker!.style.opacity = mill.hidden ? '0' : '1';
      marker!.style.setProperty('--tag', String(Math.max(0, path.shown)));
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
      const [viewLon, viewLat] = goal.view;
      const swing = ((viewLon - view.viewLon + 540) % 360) - 180;
      view.viewLon += swing * follow;
      view.viewLat += (viewLat - view.viewLat) * follow;
      if (path.goal !== goal) {
        path.shown -= step / .3;
        if (path.shown <= 0) { setPath(goal, 0); marker!.dataset.tag = goal.tag; }
      } else if (intro > .6) {
        if (path.grown === 1) path.settled = Math.min(1, path.settled + step / SETTLE_SECONDS);
        path.grown = Math.min(1, path.grown + step / ROUTE_SECONDS);
      }
      render();
      const moving = (path.goal === goal && path.settled === 1 ? 0 : 1) + Math.abs(swing) + Math.abs(viewLat - view.viewLat) + Math.abs(turn) + Math.abs(goal.lat - view.lat) + Math.abs(spin) + Math.abs(turnX) + Math.abs(turnY);
      if (!grab && (started ? moving < .04 && intro === 1 : moving < 1.04)) { frame = 0; return; }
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
      if (!renderer || !onScreen || document.hidden) return;
      if (still.matches) {
        intro = 1; 
        const goal = focusRef.current, [viewLon, viewLat] = goal.view;
        turnX = turnY = spin = 0;
        setPath(goal, 1);
        marker!.dataset.tag = goal.tag;
        Object.assign(view, { lon: goal.lon, lat: goal.lat, reach: goal.reach, viewLon, viewLat });
        render();
        return;
      }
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
        const ready = await createRenderer(gl, images);
        if (closed) { ready.dispose(); return; }
        renderer = ready;
        resize();
        section!.dataset.globe = 'ready';
        sync();
      } catch {
        if (!closed) fail();
      }
    }

    // Görüntüler ancak bölüme yaklaşınca yüklenir.
    const approach = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !loading) load();
    }, { rootMargin: '1600px 0px' });
    // Bölüm ekranda değilken çizim yapılmaz; geri gelince kaldığı yerden sürer.
    const presence = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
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
    presence.observe(section);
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
      presence.disconnect();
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
      <svg ref={routeRef} className={styles.route} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="route-fade" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffc861" />
            <stop offset="1" stopColor="#ffe9bd" />
          </linearGradient>
          <radialGradient id="route-halo">
            <stop offset="0" stopColor="#ffe2a6" stopOpacity=".85" />
            <stop offset=".35" stopColor="#ffb74d" stopOpacity=".34" />
            <stop offset="1" stopColor="#ffb74d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path data-track="" stroke="#ffd999" strokeOpacity=".26" strokeWidth="1.2" />
        <path data-glow="" stroke="#ffae3d" strokeOpacity=".2" strokeWidth="8" />
        <path data-line="" stroke="url(#route-fade)" strokeWidth="2" />
        <path data-tail="" stroke="#fff6e2" strokeWidth="3" opacity="0" />
        <circle data-halo="" r="24" fill="url(#route-halo)" opacity="0" />
        <circle data-ring="" r="6" stroke="#ffd38a" strokeWidth="1.5" opacity="0" />
        <g data-tip="" opacity="0">
          <circle r="20" fill="url(#route-halo)" />
          <circle r="3.6" fill="#fffaf0" />
        </g>
      </svg>
      <span ref={markerRef} className={styles.marker} aria-hidden="true"><span>Tekirdağ, Türkiye</span></span>
      <div ref={stageRef} className={styles.earth} role="img" aria-label={label} />
    </>
  );
}
