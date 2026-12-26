/**
 * Döner kapıdan karşılama salonuna giriş (WebGL2, ek kütüphane yok).
 * Ölçü birimi kapı fotoğrafından çıkarıldı: göz hizası Y = 0, derinlik Z = kameranın başlangıcına uzaklık.
 * Kamera, dönen iki kanadın tam ortasında yürür; bu yüzden hiçbir kanadın içinden geçmez.
 * Son karede salon görseli, sayfadaki fotoğrafla birebir aynı yere oturur.
 */
const AXIS = 1.163, FLOOR = -0.253, CEILING = 0.288, WING = 0.335, DRUM = 0.352, DOORWAY = 0.19;
const FRONT = 0.865;
/** Salon fotoğrafı: duvardaki eni, üst kenarı ve uzaklığı. */
const HALL = { width: 1.183, top: 0.477, z: 2.28 };
const HALL_RATIO = 0.75;
/** Odak uzaklığı (sahne yüksekliğine oranı) ve ufkun yeri. */
const FOCAL = 1.406, HORIZON = 0.534;
const NAMES = ['cephe', 'zemin'] as const;

const VERTEX = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 uv;
uniform vec4 lens; uniform vec2 eye; uniform vec2 size;
out vec3 world, normal; out vec2 at;
void main() {
  world = p; normal = n; at = uv;
  vec3 q = vec3(p.x - eye.x, p.y, p.z - eye.y);
  float far = 40., near = .012;
  vec2 screen = vec2(lens.x * q.z + q.x * lens.z, lens.y * q.z - q.y * lens.z);
  gl_Position = vec4(screen.x / size.x * 2. - q.z, q.z - screen.y / size.y * 2., (far + near) / (far - near) * q.z - 2. * far * near / (far - near), q.z);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 world, normal; in vec2 at; out vec4 color;
uniform int kind; uniform sampler2D image; uniform vec2 eye; uniform float inside, fade;
void main() {
  vec3 view = normalize(vec3(eye.x, 0., eye.y) - world), n = normalize(normal);
  float facing = abs(dot(n, view));
  if (kind == 0) { // salon fotoğrafı
    vec3 c = texture(image, at).rgb;
    float a = 1. - smoothstep(1. - .20 * fade, 1., at.y) * step(.001, fade);
    float side = min(at.x, 1. - at.x);
    a *= 1. - (1. - smoothstep(0., .05, side)) * smoothstep(.52, .62, at.y) * min(1., fade * 3.);
    color = vec4(c * mix(vec3(1.), vec3(1.13, 1.05, .94), fade), 1.) * a;
  } else if (kind == 1) { // zemin
    vec2 uv = vec2((world.x + .7) / 1.4, (world.z - .7) / 1.6);
    vec3 c = texture(image, clamp(uv, .002, .998)).rgb;
    float drum = length(vec2(world.x, world.z - ${AXIS})) / ${DRUM};
    c *= 1. - .30 * smoothstep(.8, 1.04, drum) * (1. - smoothstep(1.04, 1.22, drum));
    color = vec4(c * mix(1., .80, smoothstep(.95, 1.3, world.z)), 1.);
  } else if (kind == 2) { // dış cephe
    vec4 c = texture(image, vec2(at.x * 2. - .5, at.y));
    color = vec4(c.rgb * c.a, c.a) * fade;
  } else if (kind == 3) { // metal
    vec3 sky = vec3(.355, .455, .520), hall = vec3(.125, .150, .170);
    float out_ = clamp(-n.z * .5 + .5, 0., 1.);
    vec3 c = mix(hall, sky, out_ * (1. - .35 * inside)) * (.80 + .30 * smoothstep(-.3, .3, world.y));
    c *= .74 + .26 * facing;
    vec2 e = min(at, 1. - at) / max(fwidth(at), 1e-5);
    float edge = min(e.x, e.y);
    c *= .93 + .14 * smoothstep(-1., 1., sin(world.x * 23. + world.z * 17. + at.y * 1.5));
    c *= 1. - .30 * (1. - smoothstep(0., 2.2, edge));
    c += .07 * smoothstep(2., 3.4, edge) * (1. - smoothstep(3.4, 5.2, edge)) * out_;
    c += vec3(.34, .22, .10) * .16 * clamp(n.z, 0., 1.);
    color = vec4(c, 1.);
  } else if (kind == 4) { // cam
    float grazing = pow(1. - facing, 3.);
    float y = clamp((world.y - ${FLOOR}) / ${(CEILING - FLOOR).toFixed(3)}, 0., 1.);
    vec3 sky = mix(vec3(.42, .43, .43), vec3(.80, .84, .87), smoothstep(.30, .62, y));
    float streak = at.y > 1.5 ? .02 : smoothstep(.0, .6, sin(at.x * 5. + y * 2.4)) * .05;
    float a = .045 + streak + grazing * .42;
    color = vec4(sky * a, a);
    float band = smoothstep(-.037, -.0355, world.y) * (1. - smoothstep(-.0115, -.010, world.y)) * step(1.5, at.y);
    color = mix(color, vec4(vec3(.70, .705, .70) * .78, .78), band);
  } else if (kind == 5) { // fırça ve fitil
    color = vec4(vec3(.085, .075, .070) * (.8 + .4 * fract(sin(dot(floor(at * vec2(420., 6.)), vec2(12.9, 78.2))) * 43758.5)), 1.);
  } else if (kind == 6) { // kapı tavanı
    vec2 q = vec2(world.x, world.z - ${AXIS});
    vec3 c = vec3(.120, .150, .165) * (1.1 - .9 * length(q)) + vec3(.05, .075, .095) * smoothstep(.12, 0., abs(q.x)) * smoothstep(.1, -.3, q.y);
    float seam = min(abs(q.x - q.y), abs(q.x + q.y));
    c *= 1. - .35 * (1. - smoothstep(0., .0016, seam));
    for (int i = 0; i < 4; i++) {
      vec2 s = vec2(i < 2 ? 0. : (i == 2 ? .205 : -.205), i == 0 ? -.205 : (i == 1 ? .205 : 0.));
      float d = length(q - s);
      c = mix(c, vec3(.62, .64, .63), 1. - smoothstep(.0125, .0137, d));
      c = mix(c, vec3(1., .93, .78), 1. - smoothstep(.0085, .0100, d));
      c += vec3(1., .85, .60) * .16 * exp(-d * 34.);
    }
    color = vec4(c, 1.);
  } else if (kind == 8) { // dar ekranda kapı görselinin üst kenarı zemine karışır
    float a = (1. - smoothstep(0., 1., at.y)) * fade;
    color = vec4(vec3(.043, .122, .231) * a, a);
  } else { // salonun yan duvarı ve tavanı: fotoğrafın kenar tonunu sürdürür
    float up = step(.5, abs(n.y));
    vec3 wall = texture(image, vec2(world.x < 0. ? .012 : .988, clamp((${HALL.top} - world.y) / ${(HALL.width * HALL_RATIO).toFixed(4)}, .04, .52))).rgb;
    float back = clamp((${HALL.z} - world.z) / 1.1, 0., 1.);
    vec3 c = mix(wall * mix(1., .72, back), vec3(.135, .135, .140) * mix(1., 1.5, back), up);
    if (up > .5) {
      vec2 q = vec2(abs(world.x) - .30, world.z - 1.86);
      c = mix(c, vec3(1., .90, .72), 1. - smoothstep(.012, .014, length(q)));
      c += vec3(1., .80, .52) * .20 * exp(-length(q) * 16.);
    } else c = mix(c, vec3(.10), 1. - smoothstep(-.232, -.229, world.y));
    color = vec4(c * mix(vec3(1.), vec3(1.08, 1.03, .96), fade), 1.);
  }
}`;

type Vec = [number, number, number];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Üçgenleri (konum, yön, doku) düz bir diziye yazar. */
class Mesh {
  data: number[] = [];
  quad(a: Vec, b: Vec, c: Vec, d: Vec, n: Vec, kind = 1) {
    const put = (p: Vec, u: number, v: number) => this.data.push(...p, ...n, u, v);
    put(a, 0, 0); put(b, kind, 0); put(c, kind, kind);
    put(a, 0, 0); put(c, kind, kind); put(d, 0, kind);
  }
  /** Zemine dik duran prizma: iki uç noktası arasında, verilen kalınlıkta. */
  bar(x0: number, z0: number, x1: number, z1: number, y0: number, y1: number, thick: number, joined = false) {
    const start = this.data.length;
    const length = Math.hypot(x1 - x0, z1 - z0) || 1;
    const tx = (x1 - x0) / length, tz = (z1 - z0) / length, nx = (-tz * thick) / 2, nz = (tx * thick) / 2;
    const A: [number, number][] = [[x0 + nx, z0 + nz], [x1 + nx, z1 + nz], [x1 - nx, z1 - nz], [x0 - nx, z0 - nz]];
    const N: Vec[] = [[-tz, 0, tx], [tx, 0, tz], [tz, 0, -tx], [-tx, 0, -tz]];
    for (let i = 0; i < 4; i++) {
      const [p, q] = [A[i], A[(i + 1) % 4]];
      this.quad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], N[i]);
    }
    for (const [y, n] of [[y0, -1], [y1, 1]]) this.quad([A[0][0], y, A[0][1]], [A[1][0], y, A[1][1]], [A[2][0], y, A[2][1]], [A[3][0], y, A[3][1]], [0, n, 0]);
    // Eğri rayın parçaları arasında kenar çizgisi görünmez.
    if (joined) for (let i = start + 6; i < this.data.length; i += 8) this.data[i] = 0.3 + this.data[i] * 0.4;
  }
}

function loadImage(src: string) {
  const image = new window.Image();
  image.src = src;
  return image.decode().then(() => image);
}

export async function createRevolvingDoor(canvas: HTMLCanvasElement, hallSrc: string) {
  const gl = canvas.getContext('webgl2', { antialias: true, premultipliedAlpha: true });
  if (!gl) throw new Error('WebGL2 yok');
  const [hall, ...rest] = await Promise.all([loadImage(hallSrc), ...NAMES.map((name) => loadImage(`/media/kapi/${name}.webp`))]);
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Kapı sahnesi hazırlanamadı');
  gl.useProgram(program);
  const at = Object.fromEntries(['lens', 'eye', 'size', 'kind', 'inside', 'fade'].map((name) => [name, gl.getUniformLocation(program, name)]));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  [3, 3, 2].forEach((count, i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, count, gl.FLOAT, false, 32, i * 12);
  });
  const sharp = gl.getExtension('EXT_texture_filter_anisotropic');
  const [hallTexture, facade, ground] = [hall, ...rest].map((image, i) => {
    const texture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (sharp && i === 2) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    return texture;
  });

  const paint = (mesh: Mesh, kind: number, texture: WebGLTexture | null, options: { depth?: boolean; write?: boolean; fade?: number } = {}) => {
    const { depth = false, write = false, fade = 1 } = options;
    if (depth) gl.enable(gl.DEPTH_TEST); else gl.disable(gl.DEPTH_TEST);
    gl.depthMask(write);
    if (texture) gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(at.kind, kind);
    gl.uniform1f(at.fade, fade);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.data), gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.TRIANGLES, 0, mesh.data.length / 8);
  };

  /** progress: 0 kapının önü, 1 salon. */
  return (progress: number) => {
    const { width, height } = canvas;
    const scene = Math.min(height, width * 1.62), focal = FOCAL * scene;
    // Son kare: fotoğraf ekranı `object-fit: cover; object-position: 50% 30%` gibi kaplar.
    const cover = Math.max(width, height / HALL_RATIO), end = HALL.z - (HALL.width * focal) / cover;
    const z = end * progress;
    const soften = Math.max(0, progress - 0.8) / 0.2;
    const lateral = 0.185 * Math.exp(-(((z - AXIS) / 0.27) ** 2)) * (1 - soften * soften * (3 - 2 * soften));
    const reach = HALL.z - z;
    const finalTop = (height - cover * HALL_RATIO) * 0.3, finalHorizon = finalTop + (HALL.top * focal) / (HALL.z - end);
    const startHorizon = (height - scene) / 2 + HORIZON * scene;
    const settle = Math.min(1, Math.max(0, (progress - 0.25) / 0.75)), settled = settle * settle * (3 - 2 * settle);
    // Logo her karede ortadadır: kamera yana kayarken görüş ekseni salonu izler.
    gl.viewport(0, 0, width, height);
    gl.uniform2f(at.size, width, height);
    gl.uniform4f(at.lens, width / 2 + (lateral * focal) / reach, mix(startHorizon, finalHorizon, settled), focal, 0);
    gl.uniform2f(at.eye, lateral, z);
    gl.uniform1f(at.inside, Math.min(1, Math.max(0, (z - 0.8) / 0.25)));
    gl.clearColor(0.043, 0.122, 0.231, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const warm = 1 - settled, near = z + 0.014, half = HALL.width / 2, bottom = HALL.top - HALL.width * HALL_RATIO;
    // Salon: tavan, yan duvarlar, zemin, fotoğraf
    const room = new Mesh(), from = Math.max(near, 1.3);
    room.quad([-half, HALL.top, from], [half, HALL.top, from], [half, HALL.top, HALL.z], [-half, HALL.top, HALL.z], [0, -1, 0]);
    for (const s of [-1, 1]) room.quad([s * half, FLOOR, from], [s * half, FLOOR, HALL.z], [s * half, HALL.top, HALL.z], [s * half, HALL.top, from], [-s, 0, 0]);
    room.quad([-half, FLOOR, HALL.z], [half, FLOOR, HALL.z], [half, HALL.top, HALL.z], [-half, HALL.top, HALL.z], [0, 0, -1]);
    paint(room, 7, hallTexture, { fade: warm });
    const floor = new Mesh();
    floor.quad([-1.6, FLOOR, near], [1.6, FLOOR, near], [1.6, FLOOR, HALL.z], [-1.6, FLOOR, HALL.z], [0, 1, 0]);
    paint(floor, 1, ground);
    const picture = new Mesh();
    picture.quad([-half, HALL.top, HALL.z], [half, HALL.top, HALL.z], [half, bottom, HALL.z], [-half, bottom, HALL.z], [0, 0, -1]);
    paint(picture, 0, hallTexture, { fade: warm });
    if (progress >= 1) return;

    // Kapı tavanı
    const top = new Mesh();
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2, b = ((i + 1) / 40) * Math.PI * 2;
      const p = (r: number, k: number): Vec => [Math.cos(k) * r, CEILING, AXIS + Math.sin(k) * r];
      top.quad(p(0, a), p(DRUM + 0.012, a), p(DRUM + 0.012, b), p(0, b), [0, -1, 0]);
    }
    paint(top, 6, null, { depth: true, write: true });

    // Kanatlar kameranın eksene göre açısıyla döner; dışarıdayken hazırlık dönüşü yapar.
    const bearing = Math.atan2(z - AXIS, Math.max(lateral, 1e-4)) + Math.PI / 2;
    const ready = Math.min(1, z / 0.82), spin = bearing - (1 - ready * ready * (3 - 2 * ready)) * Math.PI / 2;
    const metal = new Mesh(), brush = new Mesh(), glass: { mesh: Mesh; far: number }[] = [];
    const foot = FLOOR + 0.012, head = CEILING - 0.008;
    for (let i = 0; i < 4; i++) {
      const a = spin - Math.PI / 4 + (i * Math.PI) / 2, c = Math.cos(a - Math.PI / 2 + Math.PI / 2), s = Math.sin(a);
      const on = (r: number): [number, number] => [c * r, AXIS + s * r];
      const piece = (r0: number, r1: number, y0: number, y1: number, thick: number, mesh = metal) => mesh.bar(...on(r0), ...on(r1), y0, y1, thick);
      piece(0.008, 0.023, foot, head, 0.013);
      piece(WING - 0.017, WING, foot, head, 0.013);
      piece(0.023, WING - 0.017, foot, foot + 0.027, 0.013);
      piece(0.023, WING - 0.017, head - 0.028, head, 0.013);
      piece(0.013, WING, FLOOR + 0.001, foot, 0.009, brush);
      piece(0.013, WING, head, CEILING, 0.009, brush);
      piece(WING, WING + 0.011, foot, head, 0.007, brush);
      const pane = new Mesh(), [x0, z0] = on(0.022), [x1, z1] = on(WING - 0.016);
      pane.quad([x0, foot + 0.02, z0], [x1, foot + 0.02, z1], [x1, head - 0.03, z1], [x0, head - 0.03, z0], [-s, 0, c]);
      glass.push({ mesh: pane, far: Math.hypot((x0 + x1) / 2 - lateral, (z0 + z1) / 2 - z) });
    }
    // Orta dikme
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2, b = ((i + 1) / 14) * Math.PI * 2, r = 0.0095, m = (a + b) / 2;
      metal.quad([Math.cos(a) * r, FLOOR, AXIS + Math.sin(a) * r], [Math.cos(b) * r, FLOOR, AXIS + Math.sin(b) * r], [Math.cos(b) * r, CEILING, AXIS + Math.sin(b) * r], [Math.cos(a) * r, CEILING, AXIS + Math.sin(a) * r], [Math.cos(m), 0, Math.sin(m)]);
    }
    // Yuvarlak yan camlar, rayları ve dikmeleri
    const open = Math.asin(DOORWAY / DRUM), STEPS = 22;
    for (const side of [-1, 1]) {
      const angle = (k: number) => -Math.PI / 2 + open + ((Math.PI - 2 * open) * k) / STEPS;
      const spot = (k: number): [number, number] => [side * Math.cos(angle(k)) * DRUM, AXIS + Math.sin(angle(k)) * DRUM];
      for (let k = 0; k < STEPS; k++) {
        const [x0, z0] = spot(k), [x1, z1] = spot(k + 1), m = angle(k + 0.5);
        metal.bar(x0, z0, x1, z1, FLOOR, FLOOR + 0.030, 0.014, true);
        metal.bar(x0, z0, x1, z1, CEILING - 0.02, CEILING, 0.014, true);
        const pane = new Mesh(), smooth = (v: number) => { const w = angle(v); return [-side * Math.cos(w), 0, -Math.sin(w)]; };
        pane.quad([x0, FLOOR + 0.03, z0], [x1, FLOOR + 0.03, z1], [x1, CEILING - 0.02, z1], [x0, CEILING - 0.02, z0], [-side * Math.cos(m), 0, -Math.sin(m)], 1);
        [k, k + 1, k + 1, k, k + 1, k].forEach((v, corner) => pane.data.splice(corner * 8 + 3, 3, ...smooth(v)));
        for (let v = 7; v < pane.data.length; v += 8) pane.data[v] += 2; // buzlu şerit yalnızca yan camlarda
        glass.push({ mesh: pane, far: Math.hypot((x0 + x1) / 2 - lateral, (z0 + z1) / 2 - z) });
      }
      const [bx, bz] = spot(STEPS);
      metal.bar(bx - 0.011, bz, bx + 0.011, bz, FLOOR, CEILING, 0.03);
    }
    paint(brush, 5, null, { depth: true, write: true });
    paint(metal, 3, null, { depth: true, write: true });
    glass.sort((a, b) => b.far - a.far).forEach(({ mesh }) => paint(mesh, 4, null, { depth: true }));

    // Dış cephe en öndedir
    const gap = FRONT - z;
    if (gap > 0.014) {
      const front = new Mesh(), k = FRONT / FOCAL, x = 0.8906 * 2 * k; // (1024 + 2·400) / 1024 / 2
      front.quad([-x, HORIZON * k, FRONT], [x, HORIZON * k, FRONT], [x, (HORIZON - 1) * k, FRONT], [-x, (HORIZON - 1) * k, FRONT], [0, 0, -1]);
      const fade = Math.min(1, (gap - 0.014) / 0.05);
      paint(front, 2, facade, { fade });
      if (height - scene > 4) {
        const veil = new Mesh();
        veil.quad([-x, (HORIZON + 0.01) * k, FRONT], [x, (HORIZON + 0.01) * k, FRONT], [x, (HORIZON - 0.13) * k, FRONT], [-x, (HORIZON - 0.13) * k, FRONT], [0, 0, -1]);
        paint(veil, 8, null, { fade });
      }
    }
  };
}
