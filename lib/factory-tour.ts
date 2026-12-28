import type { Lang } from './translations';

/** Tur dosyaları `public/media/fabrika-turu/` altındadır; videolarda ses yoktur, ilk kare `<ad>-ilk.webp`. */
type Text = Record<Lang, string>;
export type Shot = {
  file: string;
  /** Genişlik / yükseklik. */
  ratio: number;
  video?: boolean;
  alt: Text;
};
export type Station = {
  id: string;
  label: Text;
  title: Text;
  accent: Text;
  text?: Text;
  /** Salonun büyük fotoğrafı; `src` verilirse `tur/` dışındaki dosya kullanılır. */
  main: Shot & { src?: string };
  /** Salonun plandaki yeri (birim: bir salon genişliği). */
  at: [number, number];
  /** Salondan sonra uğranan ayrıntılar ve plandaki merkezi. */
  detail?: { at: [number, number]; shots: (Shot & { x: number; y: number; w: number })[] };
};

const shot = (file: string, ratio: number, tr: string, en: string, video = false): Shot => ({ file, ratio, video, alt: { tr, en } });
const clip = (file: string, tr: string, en: string, ratio = 16 / 9) => shot(file, ratio, tr, en, true);

export const shots = {
  hall: shot('vals', 16 / 9, 'Vals salonunda sıralı vals makineleri', 'Rows of roller mills in the milling hall'),
  hallTall: shot('vals-dikey', 3 / 4, 'Vals makineleri ve paslanmaz besleme boruları', 'Roller mills with stainless feed pipes'),
  hallClip: clip('canli-salon', 'Vals salonunun koridorundan görüntü', 'Moving view along the milling hall'),
  aisleClip: clip('canli-vals', 'Vals makineleri arasında ilerleyen görüntü', 'Moving view between the roller mills'),
  feedClip: clip('canli-besleme', 'Vals besleme haznesinde ürün', 'Product in the roller mill feed hopper'),
  hopper: shot('vals-ustu', 4 / 3, 'Vals makinesinin saydam besleme haznesi', 'Transparent feed hopper of a roller mill'),
  hopperFlour: shot('vals-un', 4 / 3, 'Vals makinesinin besleme haznesinde ince ürün', 'Fine product in the feed hopper of a roller mill'),
  cyclones: shot('siklon', 16 / 9, 'Sıralı siklonlar ve hava kilitleri', 'A line of cyclones and airlocks'),
  cyclonesClip: clip('canli-siklon', 'Siklonların altındaki hava kilitleri', 'Airlocks beneath the cyclones'),
  pipes: shot('borular', 3 / 4, 'Katlar arasında uzanan paslanmaz ürün boruları', 'Stainless product pipes running between floors'),
  pipesTop: shot('borular-ust', 3 / 4, 'Tavana yükselen paslanmaz borular', 'Stainless pipes rising to the ceiling'),
  filterClip: clip('canli-filtre', 'Filtre ve hava kanalları', 'Filter unit and air ducts', 9 / 16),
  sifters: shot('elek', 16 / 9, 'Elek katında sıralı kapalı elekler', 'Enclosed sifters on the sifting floor'),
  siftersClip: clip('canli-elek', 'Çalışan eleklerden görüntü', 'Sifters in operation'),
  purifiers: shot('sasor', 16 / 9, 'İrmik sasörleri ve ürün boruları', 'Purifiers and product pipes'),
  purifiersClip: clip('canli-sasor', 'Sıralı irmik sasörleri', 'A row of purifiers'),
  purifierLineClip: clip('canli-sasor-hatti', 'Sasör hattı boyunca ilerleyen görüntü', 'Moving view along the purifier line'),
  lines: shot('hat', 16 / 9, 'Ürünü dağıtan kapalı boru hatları', 'Enclosed lines distributing the product'),
  screw: shot('helezon', 3 / 4, 'Boruların birleştiği helezon taşıyıcı', 'Screw conveyor fed by converging pipes'),
  lineClip: clip('canli-un-hatti', 'Kapalı taşıma ekipmanlarından görüntü', 'Moving view of the enclosed conveying equipment'),
  pipeRun: shot('boru-hatti', 16 / 9, 'Salon boyunca uzanan boru hattı', 'Pipe run along the hall'),
  lineUnit: shot('un-hatti', 3 / 4, 'Kapalı taşıma ünitesi', 'Enclosed conveying unit'),
  control: shot('kontrol', 16 / 9, 'Vals salonundaki camlı kontrol odası', 'Glass-walled control room in the milling hall'),
  screens: shot('kontrol-ekran', 4 / 3, 'Üretim hattını gösteren kontrol odası ekranları', 'Control room displays showing the production line'),
  lab: shot('laboratuvar', 16 / 9, 'Kalite kontrol laboratuvarı', 'Quality control laboratory'),
  labClip: clip('canli-laboratuvar', 'Laboratuvardaki analiz cihazları', 'Analysis instruments in the laboratory'),
  analysisClip: clip('canli-analiz', 'Laboratuvar tezgâhındaki test ekipmanları', 'Testing equipment on the laboratory bench'),
  ovenClip: clip('canli-firin', 'Pişirme denemelerinin yapıldığı fırın ve mikserler', 'Oven and mixers used for baking trials'),
  labBench: shot('laboratuvar-cihaz', 4 / 3, 'Laboratuvar tezgâhı', 'Laboratory bench'),
  packing: shot('paketleme', 16 / 9, 'Otomatik paketleme hattı', 'Automated packing line'),
} satisfies Record<string, Shot>;

export const stations: Station[] = [
  {
    id: 'journey', at: [0, 0],
    label: { tr: 'FABRİKA TURU', en: 'FACTORY TOUR' }, title: { tr: 'Buğdayın', en: 'From wheat' }, accent: { tr: 'una yolculuğu', en: 'to flour' },
    // Ana sayfanın kapak görseli (kullanıcı kararı, 27.12.2026).
    main: { ...shot('', 4608 / 3712, 'Gün batımında Unex Gıda fabrikası ve buğday siloları', 'The Unex Gıda mill and wheat silos at sunset'), src: '/media/anasayfa/fabrika-gun-batimi.webp' },
  },
  {
    id: 'grain', at: [1.55, 0],
    label: { tr: 'Depolama', en: 'Storage' }, title: { tr: 'Her tanenin', en: 'Every grain' }, accent: { tr: 'bir karakteri var', en: 'has its character' },
    text: { tr: 'Buğdayın sertliği ve nemi, öğütmedeki davranışını belirler. Unex’te buğday, değirmene girmeden önce temizlenir ve tavlanır.', en: 'Hardness and moisture shape how wheat behaves during milling. At Unex, wheat is cleaned and tempered before it enters the mill.' },
    main: { ...shot('', 1600 / 1061, 'Unex Gıda buğday siloları', 'Unex Gıda wheat silos'), src: '/media/uretim/silolar.webp' },
  },
  {
    id: 'mill', at: [1.55, 1.12],
    label: { tr: 'Öğütme', en: 'Milling' }, title: { tr: 'Valslerin', en: 'The rhythm of' }, accent: { tr: 'ritmi', en: 'the rollers' },
    text: { tr: 'Buğday, farklı hızlarda dönen valslerin arasından geçerken açılır. Her geçişte tanenin un veren iç kısmı kepekten biraz daha ayrılır.', en: 'Rollers turning at different speeds open the grain. Each pass separates more of the flour-bearing endosperm from the bran.' },
    main: shots.hall,
    detail: { at: [0.2, 1.12], shots: [{ ...shots.hallClip, x: -0.13, y: -0.03, w: 0.6 }, { ...shots.hallTall, x: 0.34, y: 0.02, w: 0.27 }, { ...shots.hopper, x: -0.5, y: 0.17, w: 0.2 }] },
  },
  {
    id: 'convey', at: [0.2, 2.24],
    label: { tr: 'Pnömatik taşıma', en: 'Pneumatic conveying' }, title: { tr: 'Havayla', en: 'Carried' }, accent: { tr: 'taşınan ürün', en: 'by air' },
    text: { tr: 'Valslerden çıkan ürün, kapalı borularda hava akımıyla üst katlara taşınır. Siklonlar ürünü havadan ayırır ve sıradaki makineye bırakır.', en: 'Product leaving the rollers travels to the upper floors in enclosed pipes, carried by air. Cyclones separate it from the air and pass it to the next machine.' },
    main: shots.cyclones,
    detail: { at: [1.55, 2.24], shots: [{ ...shots.cyclonesClip, x: 0.1, y: -0.04, w: 0.58 }, { ...shots.pipes, x: -0.34, y: 0.02, w: 0.26 }, { ...shots.filterClip, x: 0.52, y: 0.05, w: 0.2 }] },
  },
  {
    id: 'sift', at: [1.55, 3.36],
    label: { tr: 'Eleme', en: 'Sifting' }, title: { tr: 'İnceliğe göre', en: 'A path for' }, accent: { tr: 'ayrılan yollar', en: 'each particle' },
    text: { tr: 'Elekler, öğütülen parçacıkları boyutlarına göre ayırır. İnce un elekten geçer. Daha iri parçalar yeniden öğütülmek üzere valslere döner.', en: 'Sifters separate particles by size. Fine flour passes through the mesh while larger particles return to the rollers for another pass.' },
    main: shots.sifters,
    detail: { at: [2.85, 3.36], shots: [{ ...shots.siftersClip, x: 0, y: 0, w: 0.72 }] },
  },
  {
    id: 'purify', at: [2.85, 4.48],
    label: { tr: 'İrmik temizleme', en: 'Purification' }, title: { tr: 'İrmiği', en: 'Clean' }, accent: { tr: 'kepekten ayırmak', en: 'semolina' },
    text: { tr: 'İrmik sasörleri, hava akımı ve elekle irmiği kepek parçacıklarından ayırır.', en: 'Purifiers use air flow and sieves to separate semolina from bran particles.' },
    main: shots.purifiers,
    detail: { at: [1.5, 4.48], shots: [{ ...shots.purifiersClip, x: 0.16, y: -0.06, w: 0.58 }, { ...shots.purifierLineClip, x: -0.34, y: 0.08, w: 0.42 }] },
  },
  {
    id: 'lines', at: [0.1, 4.48],
    label: { tr: 'Taşıma hatları', en: 'Conveying lines' }, title: { tr: 'Kapalı hatlarda', en: 'Moving through' }, accent: { tr: 'ilerleyen un', en: 'enclosed lines' },
    text: { tr: 'Elekten geçen un, kapalı borular ve helezonlarla toplanır, hattın sonraki aşamasına ilerler.', en: 'Flour that passes the sifters is collected through enclosed pipes and screw conveyors and moves on to the next stage of the line.' },
    main: shots.lines,
    detail: { at: [0.1, 5.6], shots: [{ ...shots.lineClip, x: -0.12, y: -0.04, w: 0.58 }, { ...shots.screw, x: 0.34, y: 0.02, w: 0.27 }] },
  },
  {
    id: 'control', at: [1.45, 5.6],
    label: { tr: 'Dijital kontrol', en: 'Digital control' }, title: { tr: 'Üretim hattına', en: 'The mill' }, accent: { tr: 'tek bakış', en: 'at a glance' },
    text: { tr: 'Değirmenin farklı katlarında ilerleyen üretim, kontrol odasından izlenir. Ekranlar, birbirine bağlı makinelerin çalışma durumunu bir arada gösterir.', en: 'Production across the floors of the mill is followed from the control room. The displays bring the operating status of connected machines into one view.' },
    main: shots.control,
    detail: { at: [1.45, 6.72], shots: [{ ...shots.screens, x: 0, y: 0, w: 0.52 }] },
  },
  {
    id: 'lab', at: [2.8, 6.72],
    label: { tr: 'Laboratuvar', en: 'Laboratory' }, title: { tr: 'Undan', en: 'From flour' }, accent: { tr: 'hamura', en: 'to dough' },
    text: { tr: 'Un ne kadar su alır, hamur yoğrulurken nasıl davranır? Unex laboratuvarı bu soruların yanıtıyla unun hangi uygulamaya uygun olduğunu belirler.', en: 'How much water does the flour absorb, and how does the dough respond to mixing? The Unex laboratory uses the answers to determine which applications suit each flour.' },
    main: shots.lab,
    detail: { at: [2.8, 7.84], shots: [{ ...shots.labClip, x: 0.12, y: -0.07, w: 0.54 }, { ...shots.ovenClip, x: -0.36, y: 0.06, w: 0.4 }] },
  },
  {
    id: 'packing', at: [1.35, 7.84],
    label: { tr: 'Paketleme', en: 'Packing' }, title: { tr: 'Otomatik', en: 'Automated' }, accent: { tr: 'paketleme', en: 'packing' },
    text: { tr: 'Ekmek, bisküvi veya makarna için üretilen un çuvallanır, paletlenir ve sevkiyata hazırlanır.', en: 'Flour milled for bread, biscuits or pasta is bagged, palletized and prepared for shipment.' },
    main: shots.packing,
  },
];

/** Galeri bölümleri ve sıraları. */
export const galleryGroups: { id: string; label: Text; shots: Shot[] }[] = [
  { id: 'ogutme', label: { tr: 'Öğütme', en: 'Milling' }, shots: [shots.hall, shots.hallClip, shots.hallTall, shots.aisleClip, shots.hopper, shots.feedClip, shots.hopperFlour] },
  { id: 'tasima', label: { tr: 'Taşıma', en: 'Conveying' }, shots: [shots.cyclones, shots.pipes, shots.cyclonesClip, shots.filterClip, shots.lines, shots.screw, shots.lineClip, shots.pipesTop, shots.pipeRun, shots.lineUnit] },
  { id: 'eleme', label: { tr: 'Eleme ve irmik', en: 'Sifting and semolina' }, shots: [shots.sifters, shots.siftersClip, shots.purifiers, shots.purifiersClip, shots.purifierLineClip] },
  { id: 'kontrol', label: { tr: 'Kontrol', en: 'Control' }, shots: [shots.control, shots.screens] },
  { id: 'laboratuvar', label: { tr: 'Laboratuvar', en: 'Laboratory' }, shots: [shots.lab, shots.labClip, shots.ovenClip, shots.analysisClip, shots.labBench] },
  { id: 'paketleme', label: { tr: 'Paketleme', en: 'Packing' }, shots: [shots.packing] },
];
