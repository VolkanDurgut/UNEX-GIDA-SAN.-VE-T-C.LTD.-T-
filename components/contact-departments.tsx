import { Calculator, PlaneTakeoff, Truck, Mail } from 'lucide-react';
import { RevealGroup, RevealItem } from './motion-primitives';
import { translations, type Lang } from '@/lib/translations';

/** translations.ts'deki contact.departments dizisiyle SIRAYLA eşleşir
 *  (Muhasebe, İhracat, Lojistik, Genel Bilgi) — yeni bir departman
 *  eklenirse buraya da aynı sırada bir ikon eklenmeli. */
const ICONS = [Calculator, PlaneTakeoff, Truck, Mail];

export function ContactDepartments({ lang = 'tr' }: { lang?: Lang }) {
  const t = translations[lang].contact;

  return (
    <div className="contact-departments">
      <p className="eyebrow">{t.departmentsEyebrow}</p>
      <h3>
        {t.departmentsTitle}
        <br />
        <em>{t.departmentsTitleEm}</em>
      </h3>
      <RevealGroup className="department-grid">
        {t.departments.map((dept, i) => {
          const Icon = ICONS[i] ?? Mail;
          return (
            <RevealItem key={dept.email}>
              <div className="department-card">
                <span className="department-icon">
                  <Icon size={20} />
                </span>
                <strong>{dept.label}</strong>
                <a href={`mailto:${dept.email}`} className="department-email">
                  {dept.email}
                </a>
                <a href={dept.phoneHref} className="department-phone">
                  {dept.phone}
                </a>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </div>
  );
}