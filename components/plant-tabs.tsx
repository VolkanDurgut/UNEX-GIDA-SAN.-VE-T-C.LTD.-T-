'use client';

import { useSyncExternalStore } from 'react';
import type { Lang } from '@/lib/translations';
import { FactoryGallery } from './factory-gallery';
import { FactoryTour } from './factory-tour';
import s from './plant-tabs.module.css';

const GALLERY = '#galeri';
const listen = (update: () => void) => {
  addEventListener('hashchange', update);
  return () => removeEventListener('hashchange', update);
};

/** Üretim ve Kalite sayfasının girişi: fabrika turu ve galeri sekmeleri. Galeri `#galeri` adresiyle doğrudan açılır. */
export function PlantTabs({ lang }: { lang: Lang }) {
  const gallery = useSyncExternalStore(listen, () => location.hash === GALLERY, () => false);
  const open = (next: boolean) => {
    if (next === gallery) return;
    history.pushState(null, '', next ? GALLERY : location.pathname);
    dispatchEvent(new HashChangeEvent('hashchange'));
    scrollTo({ top: 0, behavior: 'instant' });
  };
  const names = lang === 'en' ? ['Factory tour', 'Gallery'] : ['Fabrika turu', 'Galeri'];
  const tabs = (
    <div className={s.tabs} role="group" aria-label={lang === 'en' ? 'View' : 'Görünüm'} data-gallery={gallery || undefined}>
      {names.map((name, i) => <button key={name} type="button" aria-pressed={gallery === !!i} onClick={() => open(!!i)}>{name}</button>)}
    </div>
  );
  return gallery ? <FactoryGallery lang={lang} tabs={tabs} /> : <FactoryTour lang={lang} tabs={tabs} />;
}
