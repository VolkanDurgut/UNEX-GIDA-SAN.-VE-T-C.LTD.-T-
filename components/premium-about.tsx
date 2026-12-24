import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Handshake } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Stats } from '@/components/stats';
import { translations, type Lang } from '@/lib/translations';
import styles from './premium-about.module.css';

const links = {
  tr: { story: 'Hikâyemizi keşfedin', contact: '/iletisim', quality: '/kalitemiz', export: '/ihracat' },
  en: { story: 'Explore our story', contact: '/en/contact', quality: '/en/quality', export: '/en/export' },
};

export function PremiumAbout({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const about = t.about;
  const routes = links[lang];

  return (
    <main className={`page-main ${styles.page}`}>
      <PageHero
        eyebrow={about.eyebrow}
        title={<>{about.title} <em>{about.titleEm}</em></>}
        text={about.text}
        image="/media/fabrika.webp"
        imageClassName={styles.heroPhoto}
        unoptimizedImage
        action={<a className="ph-btn ph-btn-gold" href="#about-story">{routes.story}<ArrowDown size={18} aria-hidden /></a>}
      />

      <section id="about-story" className={styles.story} aria-labelledby="about-story-title">
        <div className={`container ${styles.storyGrid}`}>
          <div className={styles.storyCopy}>
            <p className="ph-label">{about.sectionEyebrow}</p>
            <h2 id="about-story-title" className="ph-h2">{about.sectionTitle} <em>{about.sectionTitleEm}</em></h2>
            <p>{about.p1}</p>
            <p>{about.p2}</p>
            <div className={styles.storyLinks}>
              <Link href={routes.quality} className="ph-link">{t.nav.quality}<ArrowRight size={17} aria-hidden /></Link>
              <Link href={routes.export} className="ph-link">{t.nav.export}<ArrowRight size={17} aria-hidden /></Link>
            </div>
          </div>
          <figure className={styles.media}>
            <div className={styles.feature}>
              <Image src="/media/fabrika-degirmen-1600.webp" alt="" fill sizes="(max-width: 800px) 90vw, 47vw" />
              <video
                src="/hakkimizda-tanitim.mp4"
                poster="/media/fabrika-degirmen-1600.webp"
                autoPlay
                loop
                muted
                playsInline
                aria-hidden="true"
              />
            </div>
            <div className={styles.inset}>
              <Image
                src="/media/fabrika-laboratuvar-1600.webp"
                fill
                sizes="(max-width: 800px) 45vw, 25vw"
                alt={lang === 'tr' ? 'UNEX GIDA kalite kontrol laboratuvarı' : 'UNEX GIDA quality control laboratory'}
              />
            </div>
          </figure>
        </div>
      </section>

      <div className={`container ${styles.proof}`}>
        <div className={styles.proofInner}>
          <Stats lang={lang} />
          <Link href={routes.quality} className={styles.badges}>
            <Image
              src="/certifications-badges-transparent.png"
              alt={lang === 'tr' ? 'UNEX GIDA kalite belgelerini inceleyin' : 'Explore UNEX GIDA quality certificates'}
              fill
              sizes="(max-width: 800px) 72vw, 220px"
            />
          </Link>
        </div>
      </div>

      <section className={`container ph-cta ${styles.closing}`} aria-labelledby="about-contact-title">
        <Image
          src="/export-network-map-transparent.png"
          alt=""
          fill
          sizes="(max-width: 800px) 100vw, 52vw"
          className={styles.map}
        />
        <div className={styles.closingInner}>
          <div>
            <Handshake size={27} aria-hidden />
            <h2 id="about-contact-title" className="ph-cta-title">{about.statementTitle} <em>{about.statementTitleEm}</em></h2>
          </div>
          <Link href={routes.contact} className="ph-btn ph-btn-gold">
            {about.statementCta}<ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}
