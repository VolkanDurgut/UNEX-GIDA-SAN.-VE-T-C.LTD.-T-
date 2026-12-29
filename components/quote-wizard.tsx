'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowLeft, Check, AlertTriangle, Loader2, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { flourName, formatSpec, products } from '@/lib/data';

import { translations, type Lang } from '@/lib/translations';
import { QuoteVisual } from './quote-visual';

const TOTAL_STEPS = 3;
const STEP_TRANSITION_MS = 300;
const ADVICE_VALUE = 'advice';
const MAX_QUANTITY_DIGITS = 7;
const MAX_NOTE_LENGTH = 500;

type StepError = 'product' | 'quantity' | 'destination' | null;

type QuoteWizardProps = {
  lang: Lang;
  onClose: () => void;
  /** Ürün sayfasından açılınca o un seçili gelir. */
  product?: string;
};

/** "Fiyat Teklifi Al" sihirbazı (Faz 71): üç kısa soru (ürün → miktar → varış
 *  yeri) sorar, yanıtlardan hazır bir WhatsApp mesajı üretir ve ziyaretçiyi
 *  İhracat ekibinin WhatsApp hattına (`contact.whatsappHref`, İhracat
 *  departmanıyla aynı numara) yönlendirir. Veritabanına HİÇBİR şey yazmaz —
 *  tüm bilgi yalnızca `wa.me/<numara>?text=` bağlantısına kodlanır; böylece
 *  ek bir tablo/RLS/KVKK yüzeyi doğmaz. Fiyat, kapasite veya teslim süresi
 *  ile ilgili hiçbir iddia içermez. */
export function QuoteWizard({ lang, onClose, product: initialProduct = '' }: QuoteWizardProps) {
  const t = translations[lang].quoteWizard;
  const contact = translations[lang].contact;
  const productUse = translations[lang].productUse;
  // Ürün detay sayfalarıyla aynı kaynak (`product.specs`) ve aynı etiket
  // çevirisi: EN'de Kül→Ash / Nem→Moisture; TR etiketler zaten Türkçe.
  const specLabels: Record<string, string> = lang === 'en' ? translations.en.specLabels : {};

  const [step, setStep] = useState(0);
  const [product, setProduct] = useState(initialProduct);
  const [quantity, setQuantity] = useState('');
  const [destination, setDestination] = useState('');
  const [note, setNote] = useState('');
  const [stepError, setStepError] = useState<StepError>(null);
  const [isStepLoading, setIsStepLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const transitionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimeout.current) clearTimeout(transitionTimeout.current);
    };
  }, []);

  // Tek satıra indirgenmiş, kırpılmış varış yeri (WhatsApp mesajında satır
  // sonu / fazladan boşluk bozulma yaratmasın).
  const cleanDestination = destination.replace(/\s+/g, ' ').trim();
  // Ziyaretçinin kendi yazdığı isteğe bağlı mesaj: satır sonları korunur,
  // baştaki/sondaki boşluk ve 2'den fazla ardışık boş satır temizlenir.
  const cleanNote = note.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  const quantityNumber = quantity ? Number(quantity) : 0;
  const quantityValid = Number.isInteger(quantityNumber) && quantityNumber > 0;

  const chosen = products.find((p) => p.slug === product);
  // Türkçe mesajda İngilizce ad da yazar; İhracat ekibi ürünü iki adla da tanır.
  const productLabel =
    product === ADVICE_VALUE
      ? t.messageAdvice
      : chosen ? flourName(chosen, lang) + (lang === 'tr' ? ` (${chosen.name})` : '') : '';
  const quantityLabel = quantityValid ? `${quantityNumber} ${t.messageUnit}` : '';

  const message = [
    `${t.messageProduct}: ${productLabel}`,
    `${t.messageQuantity}: ${quantityLabel}`,
    `${t.messageDestination}: ${cleanDestination}`,
    ...(cleanNote ? ['', cleanNote] : []),
  ].join('\n');
  const whatsappUrl = `${contact.whatsappHref}?text=${encodeURIComponent(message)}`;

  const validateStep = (index: number): StepError => {
    if (index === 0 && !product) return 'product';
    if (index === 1 && !quantityValid) return 'quantity';
    if (index === 2 && !cleanDestination) return 'destination';
    return null;
  };

  const goNext = () => {
    const error = validateStep(step);
    if (error) {
      setStepError(error);
      return;
    }
    setStepError(null);
    setIsStepLoading(true);
    transitionTimeout.current = setTimeout(() => {
      setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
      setIsStepLoading(false);
    }, STEP_TRANSITION_MS);
  };

  const goBack = () => {
    setStepError(null);
    setIsStepLoading(true);
    transitionTimeout.current = setTimeout(() => {
      setStep((s) => Math.max(s - 1, 0));
      setIsStepLoading(false);
    }, STEP_TRANSITION_MS);
  };

  // Son adımdaki bağlantı gerçek bir <a>: pop-up engelleyicilere takılmaz,
  // JS kapalıyken bile çalışır. Geçersizse yönlendirmeyi engelle.
  const handleSend = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const error = validateStep(0) ?? validateStep(1) ?? validateStep(2);
    if (error) {
      event.preventDefault();
      setStepError(error);
      return;
    }
    setStepError(null);
    setSent(true);
  };

  const errorMessage =
    stepError === 'product' ? t.errorProduct : stepError === 'quantity' ? t.errorQuantity : stepError === 'destination' ? t.errorDestination : '';

  return (
    <>
    <QuoteVisual product={chosen} lang={lang} />
    <div className="wizard-form-pane quote-wizard">
      <div className="quote-brand">
        <Image src="/logo.png" alt="Unex Gıda" width={40} height={40} />
        <span>UNEX GIDA</span>
      </div>
      <p className="eyebrow">{t.eyebrow}</p>
      <h3>
        {t.title} {t.titleEm}
      </h3>

      {sent ? (
        <div className="wizard-success">
          <span className="wizard-success-icon">
            <Check size={28} />
          </span>
          <h4>{t.sentTitle}</h4>
          <p>{t.sentIntro}</p>
          <a className="quote-reopen" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            {t.sentReopen}
          </a>
          <button type="button" className="button button-status-outline" onClick={onClose}>
            {t.closeCta}
          </button>
        </div>
      ) : (
        <>
          <div className="quote-body">
            <div className="wizard-steps-bar">
              {t.steps.map((label, i) => (
                <div key={label} className={`wizard-step-dot${i === step ? ' active' : ''}${i < step ? ' done' : ''}`}>
                  <span className="wizard-step-dot-index">{i < step ? <Check size={12} /> : i + 1}</span>
                  <span className="wizard-step-dot-label">{label}</span>
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {isStepLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="wizard-step-loading"
                  role="status"
                  aria-live="polite"
                >
                  <Loader2 size={26} className="wizard-spinner" />
                  <span className="sr-only">{t.loadingLabel}</span>
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25 }}
                  className="wizard-step-content"
                >
                  {step === 0 && (
                    <fieldset className="checkbox-fieldset">
                      <legend>{t.productLabel}</legend>
                      <div className="quote-option-list">
                        {products.map((p) => (
                          <label key={p.slug} className="checkbox-item quote-option">
                            <input
                              type="radio"
                              name="quote-product"
                              checked={product === p.slug}
                              onChange={() => {
                                setProduct(p.slug);
                                setStepError(null);
                              }}
                            />
                            <span className="quote-option-text">
                              <span className="quote-option-head">
                                <strong>{flourName(p, lang)}</strong>
                                <small>{productUse[p.slug as keyof typeof productUse]}</small>
                              </span>
                              <span className="quote-specs">
                                {p.specs.map(([label, value]) => (
                                  <span className="quote-spec" key={label}>
                                    <em>{specLabels[label] ?? label}</em>
                                    <b>{formatSpec(value, lang)}</b>
                                  </span>
                                ))}
                              </span>
                            </span>
                          </label>
                        ))}
                        <label className="checkbox-item quote-option">
                          <input
                            type="radio"
                            name="quote-product"
                            checked={product === ADVICE_VALUE}
                            onChange={() => {
                              setProduct(ADVICE_VALUE);
                              setStepError(null);
                            }}
                          />
                          <span className="quote-option-text">
                            <strong>{t.productAdvice}</strong>
                          </span>
                        </label>
                      </div>
                    </fieldset>
                  )}

                  {step === 1 && (
                    <label>
                      {t.quantityLabel}
                      <div className="quote-quantity-row">
                        <input
                          inputMode="numeric"
                          autoComplete="off"
                          maxLength={MAX_QUANTITY_DIGITS}
                          placeholder={t.quantityPlaceholder}
                          value={quantity}
                          onChange={(event) => {
                            setQuantity(event.target.value.replace(/\D/g, '').slice(0, MAX_QUANTITY_DIGITS));
                            setStepError(null);
                          }}
                        />
                        <span className="quote-unit">{t.quantityUnit}</span>
                      </div>
                      <span className="quote-hint">{t.quantityHint}</span>
                    </label>
                  )}

                  {step === 2 && (
                    <>
                      <label>
                        {t.destinationLabel}
                        <input
                          maxLength={80}
                          autoComplete="off"
                          placeholder={t.destinationPlaceholder}
                          value={destination}
                          onChange={(event) => {
                            setDestination(event.target.value);
                            setStepError(null);
                          }}
                        />
                        <span className="quote-hint">{t.destinationHint}</span>
                      </label>
                      <label>
                        {t.noteLabel}
                        <textarea
                          rows={2}
                          maxLength={MAX_NOTE_LENGTH}
                          value={note}
                          onChange={(event) => setNote(event.target.value)}
                        />
                      </label>
                      <div className="wizard-review quote-summary">
                        <p className="quote-summary-title">{t.summaryTitle}</p>
                        <div className="wizard-review-row">
                          <span>{t.summaryProduct}</span>
                          <strong>{productLabel}</strong>
                        </div>
                        <div className="wizard-review-row">
                          <span>{t.summaryQuantity}</span>
                          <strong>{quantityLabel}</strong>
                        </div>
                        <div className="wizard-review-row">
                          <span>{t.summaryDestination}</span>
                          <strong>{cleanDestination || '—'}</strong>
                        </div>
                      </div>
                    </>
                  )}

                  {stepError && (
                    <p className="form-error" role="alert">
                      <AlertTriangle size={16} /> {errorMessage}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="quote-footer">
            <div className="wizard-nav-buttons">
              {step > 0 ? (
                <button type="button" className="button wizard-back-button" onClick={goBack} disabled={isStepLoading}>
                  <ArrowLeft size={16} /> {t.backCta}
                </button>
              ) : (
                <span />
              )}

              {step < TOTAL_STEPS - 1 ? (
                <button type="button" className="button button-gold" onClick={goNext} disabled={isStepLoading}>
                  {t.nextCta} <ArrowRight size={17} />
                </button>
              ) : (
                <a
                  className={`button button-gold${isStepLoading ? ' quote-send-disabled' : ''}`}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={isStepLoading}
                  onClick={handleSend}
                >
                  <MessageCircle size={17} /> {t.sendCta}
                </a>
              )}
            </div>
            {step === TOTAL_STEPS - 1 && <p className="quote-send-note">{t.sendNote}</p>}
          </div>
        </>
      )}
    </div>
    </>
  );
}
