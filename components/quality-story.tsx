import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { premiumContent } from '@/lib/premium-content';
import type { Lang } from '@/lib/translations';
import { Arrive } from './arrive';
import { CertificateGallery } from './certificate-gallery';
import { Prose, TextReveal, Words } from './text-reveal';
import styles from './quality-story.module.css';

export function QualityStory({ lang, href }: { lang: Lang; href: string }) {
  const en = lang === 'en';
  const quality = premiumContent[lang].quality;
  return (
    <section id="quality" aria-labelledby="quality-title" className={styles.section}>
      <div className={styles.layout}>
        <TextReveal className={styles.text}>
          <span>{en ? 'Laboratory' : 'Laboratuvar'}</span>
          {/* Kullanıcının metni (27.12.2026); aynen kullanılır. */}
          <h2 id="quality-title"><Words>{en ? 'Quality and' : 'Kalite ve'}</Words>{' '}
            <strong><Words gold from={2}>{en ? 'Food Safety' : 'Gıda Güvenliği'}</Words></strong>
          </h2>
          <p><Prose>{en
            ? 'In our in-house laboratory, we analyze wheat and flour samples for protein, moisture, ash, starch and rheological properties. We also conduct baking trials to assess how our flours perform in the finished product.'
            : 'Tesisimizdeki laboratuvarda buğday ve un numunelerini protein, nem, kül, nişasta ve reolojik özellikler açısından analiz ediyoruz. Pişirme denemeleriyle unlarımızın nihai üründeki performansını değerlendiriyoruz.'}</Prose></p>
          <Link href={href}>{quality.cta}<ArrowRight aria-hidden size={19} /></Link>
        </TextReveal>
        <Arrive className={styles.room} line={28}>
          <Image src="/media/uretim/laboratuvar-4k.webp" quality={88} alt={quality.photoAlt} fill sizes="(max-width: 850px) 150vw, 72vw" />
        </Arrive>
      </div>
      <div className={styles.strip}><CertificateGallery lang={lang} /></div>
    </section>
  );
}
