import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, Handshake } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Stats } from '@/components/stats';
import { FlourDust } from '@/components/flour-dust';
import { Reveal } from '@/components/motion-primitives';

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description:
    '30 yılı aşkın tecrübe, 1 milyon tonun üzerinde işlenen buğday unu ve 50\'den fazla ülkeye ihracat — Unex Gıda\'nın hikayesi.',
  alternates: {
    canonical: '/hakkimizda',
    languages: {
      'tr-TR': '/hakkimizda',
      en: '/en/about',
    },
  },
  openGraph: {
    title: 'Hakkımızda | Unex Gıda',
    description:
      '30 yılı aşkın tecrübe, 1 milyon tonun üzerinde işlenen buğday unu ve 50\'den fazla ülkeye ihracat — Unex Gıda\'nın hikayesi.',
    url: '/hakkimizda',
    images: [{ url: '/hakkimizda-og.jpg', width: 1200, height: 630, alt: 'Unex Gıda Hakkımızda' }],
  },
  twitter: {
    title: 'Hakkımızda | Unex Gıda',
    description:
      '30 yılı aşkın tecrübe, 1 milyon tonun üzerinde işlenen buğday unu ve 50\'den fazla ülkeye ihracat — Unex Gıda\'nın hikayesi.',
    images: ['/hakkimizda-og.jpg'],
  },
};

export default function AboutPage() {
  return (
    <main className="page-main">
      <PageHero
        eyebrow="BİZ KİMİZ"
        title={
          <>
            Kökümüz güçlü,
            <br />
            <em>ortaklığımız güvenilir.</em>
          </>
        }
        text="Kalite, dinamizm ve profesyonellik anlayışıyla; dünyanın dört bir yanındaki üreticilerin ve markaların güvendiği bir iş ortağıyız."
        image="/hakkimizda-hero.jpg"
        overlayImage="/export-network-map-transparent.png"
        overlayBlend="normal"
        badgesImage="/certifications-badges-transparent.png"
        theme="light"
      />

      <section className="about-navy-block">
        <FlourDust />
        <div className="about-navy-content">
          <div className="container">
            <Reveal>
              <div className="about-heading-centered">
                <p className="eyebrow">UNEX HAKKINDA</p>
                <h2>
                  Birlikte büyüyen
                  <br />
                  <em>30+ yıllık hikaye.</em>
                </h2>
              </div>
            </Reveal>
          </div>
          <div className="container about-grid">
            <Reveal direction="left">
              <div className="body-copy">
                <p>
                  Otuz yılı aşkın süredir uluslararası buğday unu ve emtia piyasalarında faaliyet gösteriyoruz. Bu
                  süreçte 1.000.000 tonun üzerinde buğday unu işleyerek, hem tedarikçi hem alıcı tarafta edindiğimiz
                  piyasa deneyimini müşterilerimizin lehine kullanan güvenilir bir ortak haline geldik.
                </p>
                <p>
                  Bugün 50&apos;den fazla ülkede, üreticilerden fırınlara, markalardan ticaret şirketlerine uzanan
                  geniş bir müşteri ağına kesintisiz kalitede buğday unu tedarik ediyoruz. Her iş ortaklığında
                  hedefimiz aynı: istikrarlı tedarik, şeffaf iletişim ve uzmanlığımızı paylaşan uzun vadeli bir
                  çözüm ortağı olmak.
                </p>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.1}>
              <div className="about-video-frame">
                <video src="/hakkimizda-tanitim.mp4" autoPlay loop muted playsInline aria-hidden="true" />
                <div className="about-video-fade" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
          <div className="container">
            <Reveal>
              <figure className="about-archive">
                <Image
                  src="/hakkimizda-arsiv.jpg"
                  alt="Arşivden siyah-beyaz fotoğraf: değirmen makineleri"
                  width={840}
                  height={1120}
                  sizes="(max-width: 640px) 80vw, 400px"
                />
              </figure>
            </Reveal>
          </div>
        </div>

        <Stats />
      </section>

      <section className="statement-band">
        <Reveal className="container statement-inner">
          <Handshake size={25} />
          <h2>
            Ortaklığınızı
            <br />
            <em>güçlendirelim.</em>
          </h2>
          <Link href="/iletisim" className="button button-gold">
            Bize Ulaşın <ArrowRight size={17} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}