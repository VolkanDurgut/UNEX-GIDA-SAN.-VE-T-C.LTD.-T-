import { Briefcase, MessageSquareWarning, Send } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';

export type WizardFormKey = 'message' | 'feedback' | 'application';

const descriptions = {
  tr: {
    message: 'Sorularınızı ve iş birliği taleplerinizi iletin.',
    feedback: 'Öneri, talep veya şikâyetinizi paylaşın.',
    application: 'İletişim bilgilerinizi ve özgeçmişinizi paylaşın.',
  },
  en: {
    message: 'Send us your questions or partnership enquiries.',
    feedback: 'Share a suggestion, request or complaint.',
    application: 'Share your contact details and upload your CV.',
  },
};

export function contactFormOptions(lang: Lang) {
  const t = translations[lang].contact;
  const copy = descriptions[lang];
  return [
    { key: 'message', title: t.navMessage, description: copy.message, icon: Send },
    { key: 'feedback', title: t.navFeedback, description: copy.feedback, icon: MessageSquareWarning },
    { key: 'application', title: t.navApplication, description: copy.application, icon: Briefcase },
  ] as const;
}
