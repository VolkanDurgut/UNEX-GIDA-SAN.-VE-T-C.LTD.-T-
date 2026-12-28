/**
 * Sevkiyat sahnesi: Unex değirmeni, tır, liman ve gemi. İzometrik çizimdir (ölçüler metre), her ekranda nettir.
 * data-* ile işaretli grupları `shipment-journey.tsx` kaydırmaya göre hareket ettirir.
 */
export const UNIT = 20;
type P3 = [number, number, number];

export const project = ([x, y, z]: P3) => [(x - y) * 0.866 * UNIT, (x + y) * 0.5 * UNIT - z * UNIT];
const pt = (p: P3) => project(p).map((n) => n.toFixed(1)).join(' ');
const line = (...points: P3[]) => `M${points.map(pt).join('L')}`;
const face = (...points: P3[]) => `${line(...points)}Z`;
const range = (from: number, to: number, step: number) => Array.from({ length: Math.floor((to - from) / step + 0.001) + 1 }, (_, i) => from + i * step);

const paper = ['#fff', '#f7f2ea', '#eadfce'];
const gold = ['#ffd694', '#f0b252', '#c98a2b'];
const navy = ['#2b538b', '#1d467c', '#10294c'];

type Box = { at: P3; size: P3; tone?: string[] };
/** Üst, ön (y) ve yan (x) yüzleri görünen kutu. */
function Box({ at: [x, y, z], size: [l, w, h], tone = paper }: Box) {
  const [X, Y, Z] = [x + l, y + w, z + h];
  return (
    <>
      <path fill={tone[0]} d={face([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} />
      <path fill={tone[1]} d={face([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z])} />
      <path fill={tone[2]} d={face([X, y, Z], [X, Y, Z], [X, Y, z], [X, y, z])} />
    </>
  );
}

function Container({ at: [x, y, z], tone = paper, logo = false }: { at: P3; tone?: string[]; logo?: boolean }) {
  const [l, w, h] = [12, 2.5, 2.7];
  const [lx, ly] = project([x + 4.55, y + w, z + 2.42]);
  return (
    <>
      <Box at={[x, y, z]} size={[l, w, h]} tone={tone} />
      <path opacity=".35" d={range(0.6, 11.4, 0.6).filter((i) => !logo || i < 4.3 || i > 7.6).map((i) => line([x + i, y + w, z + 0.25], [x + i, y + w, z + h - 0.25])).join('')} />
      <path opacity=".5" d={line([x + l, y + w / 2, z + 0.1], [x + l, y + w / 2, z + h - 0.1]) + [0.5, 0.9, 1.6, 2].map((i) => line([x + l, y + i, z + 0.2], [x + l, y + i, z + h - 0.2])).join('')} />
      {logo && <image href="/_next/image?url=%2Flogo.png&w=384&q=75" width="100" height="100" y="-10" transform={`matrix(${(0.866 * UNIT * 2.7) / 100} ${(0.5 * UNIT * 2.7) / 100} 0 ${(UNIT * 2.16) / 80} ${lx.toFixed(1)} ${ly.toFixed(1)})`} />}
    </>
  );
}

const wheel = (x: number, y: number, z: number, r: number) =>
  face(...range(0, 23, 1).map((i): P3 => [x + r * Math.cos((i * Math.PI) / 12), y, z + r * Math.sin((i * Math.PI) / 12)]));

function Silo({ x, y, r, h }: { x: number; y: number; r: number; h: number }) {
  const [cx, top] = project([x, y, h]);
  const base = project([x, y, 0])[1];
  const [a, b] = [r * 1.225 * UNIT, r * 0.707 * UNIT];
  const rib = (cy: number) => `M${cx - a} ${cy.toFixed(1)}A${a} ${b} 0 0 0 ${cx + a} ${cy.toFixed(1)}`;
  return (
    <>
      <path fill="url(#silo)" d={`M${cx - a} ${top}V${base}A${a} ${b} 0 0 0 ${cx + a} ${base}V${top}Z`} />
      <path opacity=".25" d={range(1, h - 1, 1.4).map((i) => rib(top + i * UNIT)).join('')} />
      <path fill="#fff" d={`M${cx - a} ${top}A${a} ${b} 0 0 0 ${cx + a} ${top}L${cx} ${(top - r * 0.95 * UNIT).toFixed(1)}Z`} />
    </>
  );
}

function Mill() {
  const Y = -7;
  const [lx, ly] = project([-6.3, Y, 18.6]);
  return (
    <>
      {[-38, -30, -22, -14].map((x) => <Silo key={x} x={x} y={-13} r={3.4} h={13} />)}
      <path strokeWidth="2.4" d={line([-40, -13, 17.4], [-4, -13, 17.4])} />
      <Box at={[-8, -19, 0]} size={[8, 12, 20]} />
      <path stroke="#1d467c" strokeWidth="4" d={line([-8, Y, 20], [0, Y, 20], [0, -19, 20])} />
      <image href="/_next/image?url=%2Flogo.png&w=384&q=75" width="100" height="100" y="-10" transform={`matrix(${(0.866 * UNIT * 4.6) / 100} ${(0.5 * UNIT * 4.6) / 100} 0 ${(UNIT * 3.7) / 80} ${lx.toFixed(1)} ${ly.toFixed(1)})`} />
      <Box at={[0, -21, 0]} size={[36, 14, 14]} />
      <path fill="#dfe8f3" d={face([7, Y, 11.4], [19, Y, 11.4], [19, Y, 2.6], [7, Y, 2.6])} />
      <path opacity=".35" d={range(8.2, 18, 1.2).map((x) => line([x, Y, 2.6], [x, Y, 11.4])).join('') + range(3.7, 11, 1.1).map((z) => line([7, Y, z], [19, Y, z])).join('')} />
      <path stroke="#c98a2b" strokeWidth="5" d={[1.6, 2.9, 4.2, 5.5, 20.6, 22.2, 23.8, 25.4].map((x) => line([x, Y, 2.2], [x, Y, 12])).join('')} />
      <path stroke="#1d467c" strokeWidth="7" d={line([0, Y, 1.8], [0, Y, 12.6], [36, Y, 12.6], [36, Y, 1.8], [0, Y, 1.8])} />
      <path fill="#dfe8f3" d={[[28, 9], [32, 9], [28, 5], [32, 5]].map(([x, z]) => face([x, Y, z], [x + 2, Y, z], [x + 2, Y, z - 1], [x, Y, z - 1])).join('')} />
    </>
  );
}

function Pallet() {
  return (
    <>
      <Box at={[0, 0, 1.3]} size={[2.6, 1.9, 0.2]} />
      {range(0, 4, 1).map((row) => [0, 1].map((col) => (
        <path key={`${row}${col}`} fill={gold[1]} d={face([col * 1.3, 1.9, 1.5 + row * 0.42], [col * 1.3 + 1.3, 1.9, 1.5 + row * 0.42], [col * 1.3 + 1.3, 1.9, 1.92 + row * 0.42], [col * 1.3, 1.9, 1.92 + row * 0.42])} />
      )))}
      {range(0, 4, 1).map((row) => <path key={row} fill={gold[2]} d={face([2.6, 0, 1.5 + row * 0.42], [2.6, 1.9, 1.5 + row * 0.42], [2.6, 1.9, 1.92 + row * 0.42], [2.6, 0, 1.92 + row * 0.42])} />)}
      <path fill={gold[0]} d={face([0, 0, 3.6], [2.6, 0, 3.6], [2.6, 1.9, 3.6], [0, 1.9, 3.6]) + line([1.3, 0, 3.6], [1.3, 1.9, 3.6])} />
    </>
  );
}

function Truck() {
  return (
    <>
      <Box at={[0, 0.2, 0.9]} size={[14, 2.1, 0.3]} tone={navy} />
      <path fill="#10294c" d={[1.3, 2.7, 4.1, 11].map((x) => wheel(x, 2.4, 0.55, 0.55)).join('')} />
      <Box at={[12.9, 0, 0.6]} size={[2.4, 2.5, 3.2]} />
      <path fill="#dfe8f3" d={face([15.3, 0.2, 3.4], [15.3, 2.3, 3.4], [15.3, 2.3, 2.2], [15.3, 0.2, 2.2]) + face([13.7, 2.5, 3.3], [15, 2.5, 3.3], [15, 2.5, 2.2], [13.7, 2.5, 2.2])} />
      <path fill="#10294c" d={face([15.3, 0.4, 1.8], [15.3, 2.1, 1.8], [15.3, 2.1, 1], [15.3, 0.4, 1]) + wheel(14.2, 2.5, 0.55, 0.55)} />
    </>
  );
}

function Ship() {
  const deck = 4;
  return (
    <>
      <path fill="#1d467c" d={face([78, -12, deck], [133, -12, deck], [130, -12, -1.5], [79, -12, -1.5])} />
      <path fill="#10294c" d={face([133, -12, deck], [146, -18, deck], [140, -18, -1.5], [130, -12, -1.5])} />
      <path fill="#f7f2ea" d={face([78, -24, deck], [133, -24, deck], [146, -18, deck], [133, -12, deck], [78, -12, deck])} />
      <path stroke="#ffcb7c" strokeWidth="3" d={line([79, -12, 0], [131, -12, 0], [142, -18, 0])} />
      <Box at={[80, -23, deck]} size={[7, 10, 12]} />
      <path fill="#dfe8f3" d={[14.6, 12.4, 10.2].map((z) => face([87, -22.4, z], [87, -13.6, z], [87, -13.6, z - 1], [87, -22.4, z - 1])).join('')} />
      <Box at={[81, -20, 16]} size={[2.4, 3, 3]} tone={gold} />
      {[89.3, 102, 114.7].map((x, column) => [-23, -20.5, -18, -15.5].map((y, row) =>
        range(0, column === 1 && row === 3 ? 1 : [2, 2, 1][column] - (row === 0 && column === 2 ? 1 : 0), 1).map((tier) => (
          <Container key={`${x}${y}${tier}`} at={[x, y, deck + tier * 2.7]} tone={(column + row + tier) % 4 === 1 ? ['#dfe8f3', '#cddaea', '#b4c6dc'] : paper} />
        )),
      ))}
    </>
  );
}

const legs = { back: -7, front: 6 };
function CraneBack() {
  return <>{[103, 112].map((x) => <Box key={x} at={[x, legs.back, 0]} size={[1, 1, 24]} />)}</>;
}
function CraneFront() {
  return (
    <>
      <Box at={[104, legs.back + 0.2, 21]} size={[8, 0.7, 1]} />
      {[103, 112].map((x) => <Box key={x} at={[x, legs.back + 1, 22.6]} size={[1, 12, 1]} />)}
      {[103, 112].map((x) => <Box key={x} at={[x, legs.front, 0]} size={[1, 1, 24]} />)}
      <Box at={[104, legs.front + 0.2, 14]} size={[8, 0.7, 1]} />
      <Box at={[107, -28, 24]} size={[2, 40, 1.2]} />
      <path strokeWidth="2.2" d={line([108, -27, 25.2], [108, -4, 33], [108, 11, 25.2]) + line([107, -6, 25.2], [108, -4, 33], [109, -2, 25.2])} />
    </>
  );
}

export function ShipmentScene() {
  const tree = (x: number, y: number) => {
    const [cx, cy] = project([x, y, 0]);
    return <g key={`${x}${y}`}><path d={`M${cx} ${cy}V${cy - 34}`} /><ellipse cx={cx} cy={cy - 48} rx="17" ry="25" fill="#f3ead9" /></g>;
  };
  return (
    <svg viewBox="-700 -350 1400 700" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#10294c" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <defs><linearGradient id="silo"><stop stopColor="#eadfce" /><stop offset=".35" stopColor="#fff" /><stop offset="1" stopColor="#e2d5c0" /></linearGradient></defs>
      <g data-camera="">
        {/* Zemin: yol ve deniz */}
        <path stroke="none" fill="#efe6d8" d={face([-90, -2.5, 0], [190, -2.5, 0], [190, 5, 0], [-90, 5, 0])} />
        <path opacity=".45" d={line([-90, -2.5, 0], [190, -2.5, 0]) + line([-90, 5, 0], [190, 5, 0])} />
        <path stroke="#fff" strokeWidth="4" strokeDasharray="34 30" d={line([-90, 3.9, 0], [190, 3.9, 0])} />
        <path stroke="none" fill="#dfe8f3" d={face([70, -90, 0], [260, -90, 0], [260, -9, 0], [70, -9, 0])} />
        <path strokeWidth="3" d={line([70, -60, 0], [70, -9, 0], [260, -9, 0])} />
        <path stroke="#fff" strokeWidth="3" d={range(0, 34, 1).map((i) => { const x = 76 + ((i * 37) % 120), y = -13 - ((i * 23) % 46); return line([x, y, 0], [x + 5, y, 0]); }).join('')} />
        <Mill />
        {[42, 47, 52, 57, 62].map((x) => tree(x, -6))}
        <g data-ship=""><Ship /></g>
        <CraneBack />
        <Box at={[2, -0.1, 0]} size={[9.7, 2.5, 1.25]} />
        <g data-pallet=""><Pallet /></g>
        <g data-truck=""><Truck /></g>
        <path data-cables="" strokeWidth="2" />
        <g data-container=""><Container at={[0, 0, 0]} tone={gold} logo /></g>
        <CraneFront />
        <g data-trolley=""><Box at={[106.6, -1, 25.2]} size={[2.8, 2.4, 1]} tone={navy} /></g>
        {[45, 52, 59].map((x) => tree(x, 9))}
        <Container at={[122, 9, 0]} /><Container at={[122, 9, 2.7]} tone={['#dfe8f3', '#cddaea', '#b4c6dc']} />
      </g>
    </svg>
  );
}
