'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Check, AlertTriangle } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { getCountryOptions } from '@/lib/countries';
import { products } from '@/lib/data';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'sent' | 'error';

type FormState = {
  companyName: string;
  contactName: string;
  countryCode: string;
  city: string;
  address: string;
  taxNumber: string;
  email: string;
  phone: string;
  products: string[];
  quantity: string;
  purpose: string;
  message: string;
};

const initialState: FormState = {
  companyName: '',
  contactName: '',
  countryCode: 'TR',
  city: '',
  address: '',
  taxNumber: '',
  email: '',
  phone: '',
  products: [],
  quantity: '',
  purpose: '',
  message: '',
};

export function SampleForm({ lang = 'tr' }: { lang?: Lang }) {
  const [status, setStatus] = useState<Status>('idle');
  const [productError, setProductError] = useState(false);
  const [form, setForm] = useState<FormState>(initialState);
  const t = translations[lang].sampleForm;

  const countryOptions = useMemo(() => getCountryOptions(lang), [lang]);
  const isTurkiye = form.countryCode === 'TR';

  const update = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const toggleProduct = (slug: string) => {
    setForm((prev) => ({
      ...prev,
      products: prev.products.includes(slug) ? prev.products.filter((p) => p !== slug) : [...prev.products, slug],
    }));
    setProductError(false);
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.products.length === 0) {
      setProductError(true);
      return;
    }

    setStatus('sending');

    try {
      const countryName = countryOptions.find((c) => c.code === form.countryCode)?.name ?? form.countryCode;

      const { error } = await supabase.from('numune_talep_formu').insert({
        firma_adi: form.companyName,
        ilgili_kisi: form.contactName,
        ulke_kodu: form.countryCode,
        ulke_adi: countryName,
        sehir: form.city,
        adres: form.address,
        vergi_no: form.taxNumber || null,
        email: form.email,
        telefon: form.phone,
        urunler: form.products,
        miktar: form.quantity || null,
        kullanim_amaci: form.purpose || null,
        mesaj: form.message || null,
        dil: lang,
      });

      if (error) {
        console.error('Numune talep formu gönderim hatası:', error);
        setStatus('error');
        return;
      }

      setStatus('sent');
      setForm(initialState);
    } catch (err) {
      console.error('Numune talep formu gönderim istisnası:', err);
      setStatus('error');
    }
  }

  const isSent = status === 'sent';
  const isSending = status === 'sending';
  const isError = status === 'error';
  const isDisabled = isSending || isSent;

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <p className="eyebrow">{t.eyebrow}</p>
      <h3>
        {t.title}
        <br />
        <em>{t.titleEm}</em>
      </h3>
      <p className="form-intro">{t.intro}</p>

      <div className="form-row">
        <label>
          {t.companyNameLabel}
          <input required placeholder={t.companyNamePlaceholder} value={form.companyName} onChange={update('companyName')} disabled={isDisabled} />
        </label>
        <label>
          {t.contactNameLabel}
          <input required placeholder={t.contactNamePlaceholder} value={form.contactName} onChange={update('contactName')} disabled={isDisabled} />
        </label>
      </div>

      <div className="form-row">
        <label>
          {t.countryLabel}
          <select required value={form.countryCode} onChange={update('countryCode')} disabled={isDisabled}>
            {countryOptions.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t.cityLabel}
          <input required placeholder={t.cityPlaceholder} value={form.city} onChange={update('city')} disabled={isDisabled} />
        </label>
      </div>

      <label>
        {t.addressLabel}
        <textarea required rows={2} placeholder={t.addressPlaceholder} value={form.address} onChange={update('address')} disabled={isDisabled} />
      </label>

      <div className="form-row">
        <label>
          {isTurkiye ? t.taxNumberLabel : t.taxNumberLabelOptional}
          <input
            required={isTurkiye}
            placeholder={t.taxNumberPlaceholder}
            value={form.taxNumber}
            onChange={update('taxNumber')}
            disabled={isDisabled}
          />
        </label>
        <label>
          {t.quantityLabel}
          <input placeholder={t.quantityPlaceholder} value={form.quantity} onChange={update('quantity')} disabled={isDisabled} />
        </label>
      </div>

      <div className="form-row">
        <label>
          {t.emailLabel}
          <input required type="email" placeholder={t.emailPlaceholder} value={form.email} onChange={update('email')} disabled={isDisabled} />
        </label>
        <label>
          {t.phoneLabel}
          <input required placeholder={t.phonePlaceholder} value={form.phone} onChange={update('phone')} disabled={isDisabled} />
        </label>
      </div>

      <fieldset className="checkbox-fieldset">
        <legend>{t.productsLabel}</legend>
        <div className="checkbox-grid">
          {products.map((product) => (
            <label key={product.slug} className="checkbox-item">
              <input
                type="checkbox"
                checked={form.products.includes(product.slug)}
                onChange={() => toggleProduct(product.slug)}
                disabled={isDisabled}
              />
              <span>{product.name}</span>
            </label>
          ))}
        </div>
        {productError && (
          <p className="form-error">
            <AlertTriangle size={16} /> {t.productsError}
          </p>
        )}
      </fieldset>

      <label>
        {t.purposeLabel}
        <select value={form.purpose} onChange={update('purpose')} disabled={isDisabled}>
          <option value="">—</option>
          {t.purposeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        {t.messageLabel}
        <textarea rows={4} placeholder={t.messagePlaceholder} value={form.message} onChange={update('message')} disabled={isDisabled} />
      </label>

      <button className="button button-gold" type="submit" disabled={isDisabled}>
        {isSent ? (
          <>
            {t.sentCta} <Check size={17} />
          </>
        ) : isSending ? (
          t.sendingCta
        ) : (
          <>
            {t.submitCta} <ArrowRight size={17} />
          </>
        )}
      </button>
      {isError && (
        <p className="form-error">
          <AlertTriangle size={16} /> {t.errorCta}
        </p>
      )}
    </form>
  );
}