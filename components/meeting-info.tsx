import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CalendarDays, Info, MessageCircle, Phone, Send } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { premiumContent } from '@/lib/premium-content';
import { Reveal } from './motion-primitives';

/**
 * GÖREV 008/F — Görüşme Planla bilgi sayfası (TR /gorusme-planla, EN
 * /en/schedule-a-meeting). GERÇEK REZERVASYON OLUŞTURMAZ ve yeni veri
 * kaydı açmaz: ziyaretçiyi mevcut mesaj formuna, WhatsApp destek hattına
 * veya telefona yönlendirir. Sağlayıcı entegrasyonu (ör. Microsoft
 * Bookings) ayrı görevdir.
 */
export function MeetingInfo({ lang = 'tr' }: { lang?: Lang }) {
  const m = premiumContent[lang].meeting;
  const c = translations[lang].contact;
  const messageHref = lang === 'en' ? '/en/contact?form=message' : '/iletisim?form=message';
  const phoneHref = 'tel:+902824400870';

  return (
    <main className="meeting-page">
      <section className="meeting-hero">
        <Image src="/media/dji0077-1920.webp" alt="" fill priority sizes="100vw" className="meeting-hero-bg" />
        <div className="meeting-hero-shade" />
        <Image src="/premium/gv-01c-bugday-basagi.webp" alt="" aria-hidden="true" width={700} height={996} className="meeting-hero-wheat" />
        <div className="container meeting-hero-content">
          <p className="ph-eyebrow">{m.eyebrow}</p>
          <h1 className="ph-h2 ph-h2-light">
            {m.title} <em>{m.titleEm}</em>
          </h1>
          <p className="ph-text ph-text-light">{m.text}</p>
        </div>
      </section>

      <section className="ph-section">
        <div className="container">
          <p className="meeting-notice" role="note">
            <Info size={18} aria-hidden="true" /> {m.notice}
          </p>

          <Reveal className="meeting-block">
            <p className="ph-label">{m.topicsEyebrow}</p>
            <h2 className="ph-h3">
              {m.topicsTitle} <em>{m.topicsTitleEm}</em>
            </h2>
            <ul className="meeting-topics">
              {m.topics.map((topic) => (
                <li key={topic.title}>
                  <CalendarDays size={20} aria-hidden="true" />
                  <span>
                    <strong>{topic.title}</strong>
                    <small>{topic.text}</small>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="meeting-block">
            <p className="ph-label">{m.channelsEyebrow}</p>
            <h2 className="ph-h3">
              {m.channelsTitle} <em>{m.channelsTitleEm}</em>
            </h2>
            <div className="meeting-channels">
              <Link href={messageHref} className="meeting-channel">
                <Send size={22} aria-hidden="true" />
                <strong>{m.message}</strong>
                <small>{m.messageText}</small>
                <ArrowRight size={16} aria-hidden="true" className="meeting-channel-arrow" />
              </Link>
              <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className="meeting-channel">
                <MessageCircle size={22} aria-hidden="true" />
                <strong>{m.whatsapp}</strong>
                <small>{m.whatsappText}</small>
                <ArrowRight size={16} aria-hidden="true" className="meeting-channel-arrow" />
              </a>
              <a href={phoneHref} className="meeting-channel">
                <Phone size={22} aria-hidden="true" />
                <strong>{m.phone}</strong>
                <small>{c.phone}</small>
                <ArrowRight size={16} aria-hidden="true" className="meeting-channel-arrow" />
              </a>
            </div>
            <p className="meeting-quote-note">
              <strong>{m.quote}</strong> {m.quoteText}
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
