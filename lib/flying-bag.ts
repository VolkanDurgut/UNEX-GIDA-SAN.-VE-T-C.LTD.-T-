/**
 * Uçan çuval: Ürünlerimiz sayfasında seçilen çuval yerinden kalkar, ürün sayfası açılınca oradaki yerine süzülür.
 * Uçan kopya `body` üzerindedir; sayfa değişirken ekranda kalır. Yalnızca `transform` ve `opacity` değişir.
 */
type Box = { x: number; y: number; w: number; h: number };
type Flight = { slug: string; box: HTMLElement; image: HTMLImageElement; crop: Box; scene?: HTMLElement; timer: number };

let flight: Flight | null = null;

/** Görselin içinde çuvalın kapladığı alan (0–1). İki sayfadaki çuval görsellerinin boşlukları farklıdır. */
function cropOf(image: HTMLImageElement): Box {
  const w = 96;
  const h = Math.round((w * image.naturalHeight) / image.naturalWidth);
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const context = canvas.getContext('2d', { willReadFrequently: true })!;
  context.drawImage(image, 0, 0, w, h);
  const { data } = context.getImageData(0, 0, w, h);
  let [left, top, right, bottom] = [w, h, 0, 0];
  for (let i = 0; i < w * h; i++) {
    if (data[i * 4 + 3] < 128) continue;
    const x = i % w;
    const y = Math.floor(i / w);
    left = Math.min(left, x); right = Math.max(right, x + 1);
    top = Math.min(top, y); bottom = Math.max(bottom, y + 1);
  }
  return right > left ? { x: left / w, y: top / h, w: (right - left) / w, h: (bottom - top) / h } : { x: 0, y: 0, w: 1, h: 1 };
}

const place = (image: HTMLImageElement, crop: Box): Box => {
  const r = image.getBoundingClientRect();
  return { x: r.left + crop.x * r.width, y: r.top + crop.y * r.height, w: crop.w * r.width, h: crop.h * r.height };
};

const size = (node: HTMLElement, { x, y, w, h }: Box) => Object.assign(node.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });

/** Görseli, çuvalı kutuyu tam dolduracak biçimde yerleştirir. */
function layer(source: HTMLImageElement, crop: Box) {
  const image = new Image();
  image.src = source.currentSrc || source.src;
  image.alt = '';
  Object.assign(image.style, {
    position: 'absolute', maxWidth: 'none', width: `${100 / crop.w}%`, height: `${100 / crop.h}%`,
    left: `${(-crop.x / crop.w) * 100}%`, top: `${(-crop.y / crop.h) * 100}%`,
  });
  return image;
}

function clear() {
  if (!flight) return;
  clearTimeout(flight.timer);
  flight.box.remove();
  flight.scene?.remove();
  flight = null;
}

/** Tıklanan çuvalı kaldırır. Uçuş başladıysa `true` döner; o zaman logo geçişi atlanır. */
export function liftBag(event: { metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }, slug: string, image: HTMLImageElement | null | undefined, scene?: HTMLElement | null) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  if (!image?.naturalWidth || matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  clear();
  const crop = cropOf(image);
  const from = place(image, crop);
  if (from.y > innerHeight || from.y + from.h < 0) return false;

  // Kapaktan tıklandıysa un manzarası da bir süre ekranda kalır; yeni kapağa yumuşakça erir.
  let backdrop: HTMLElement | undefined;
  image.style.visibility = 'hidden';
  if (scene) {
    const r = scene.getBoundingClientRect();
    backdrop = document.createElement('div');
    // Manzara ve üstündeki gölge birlikte kopyalanır; gece katmanı (son çocuk) alınmaz.
    for (const part of [scene, scene.nextElementSibling]) if (part) backdrop.append(part.cloneNode(true));
    backdrop.firstElementChild?.lastElementChild?.remove();
    backdrop.querySelectorAll<HTMLElement>('*').forEach((node) => { node.style.animation = 'none'; node.removeAttribute('href'); });
    Object.assign(backdrop.style, { position: 'fixed', zIndex: '15', overflow: 'hidden', pointerEvents: 'none' });
    size(backdrop, { x: r.left, y: r.top, w: r.width, h: r.height });
    document.body.append(backdrop);
  }

  const box = document.createElement('div');
  box.setAttribute('aria-hidden', 'true');
  Object.assign(box.style, { position: 'fixed', zIndex: '16', pointerEvents: 'none', willChange: 'transform' });
  size(box, from);
  box.append(layer(image, crop));
  document.body.append(box);
  box.animate([{ transform: 'none' }, { transform: 'translateY(-4%) scale(1.05) rotate(-1.5deg)' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
  // Sayfa açılmazsa kopya ekranda kalmaz.
  const timer = window.setTimeout(() => { image.style.visibility = ''; clear(); }, 6000);
  flight = { slug, box, image, crop, scene: backdrop, timer };
  return true;
}

export const isFlying = (slug: string) => flight?.slug === slug;

/** Uçan çuvalı ürün sayfasındaki yerine indirir. `target` görünmezdir; kopya yerine oturunca açılır. */
export async function landBag(slug: string, target: HTMLImageElement, show: () => void) {
  const current = flight;
  if (!current || current.slug !== slug) return show();
  clearTimeout(current.timer);
  current.timer = window.setTimeout(() => { show(); clear(); }, 5000);
  await target.decode().catch(() => undefined);
  await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  if (flight !== current || !target.isConnected) return show();

  const { box, scene } = current;
  const from = box.getBoundingClientRect();
  const crop = cropOf(target);
  const to = place(target, crop);
  box.getAnimations().forEach((animation) => animation.cancel());
  size(box, to);
  const lit = layer(target, crop);
  box.append(lit);
  const dx = from.left - to.x;
  const dy = from.top - to.y;
  const start = `translate(${dx}px, ${dy}px) scale(${from.width / to.w}, ${from.height / to.h})`;
  const middle = `translate(${dx * 0.42}px, ${dy * 0.42 - innerHeight * 0.07}px) scale(${(from.width / to.w + 1) / 2 + 0.05}) rotate(${dx > 0 ? -4 : 4}deg)`;
  box.style.transformOrigin = '0 0';
  const timing = { duration: 1150, fill: 'both' as const };
  lit.animate([{ opacity: 0 }, { opacity: 1 }], { ...timing, easing: 'ease-in-out' });
  scene?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 750, easing: 'ease-in-out', fill: 'both' });
  await box.animate([
    { transform: start, easing: 'cubic-bezier(.45,0,.6,.75)' },
    { transform: middle, offset: 0.45, easing: 'cubic-bezier(.25,.35,.2,1)' },
    { transform: 'none' },
  ], timing).finished.catch(() => undefined);
  show();
  // Kopyanın dibi, gerçek çuvalın gömüldüğü unun içinde erir.
  await box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, fill: 'both' }).finished.catch(() => undefined);
  if (flight === current) clear();
}
