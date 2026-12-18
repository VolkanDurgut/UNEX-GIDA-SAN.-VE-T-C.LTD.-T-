import Link from 'next/link';
import { MeetingPlanner } from './meeting-planner';
import { ArrowRight, MessageCircle, Phone, Send } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { premiumContent } from '@/lib/premium-content';
import { Reveal } from './motion-primitives';

export function MeetingInfo({ lang = 'tr' }: { lang?: Lang }) {
  const m = premiumContent[lang].meeting;
  const c = translations[lang].contact;
  const messageHref = lang === 'en' ? '/en/contact?form=message' : '/iletisim?form=message';
  const phoneHref = 'tel:+902824400870';

  return (
    <main className="meeting-page">
      <MeetingPlanner key={lang} lang={lang} />
      <section className="ph-section">
        <div className="container">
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
