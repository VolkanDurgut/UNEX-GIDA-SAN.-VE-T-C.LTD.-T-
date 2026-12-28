'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Handshake, Wheat, Globe2, Factory, Video, Phone, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { translations, type Lang } from '@/lib/translations';
import { sendForm } from '@/lib/send-form';
import { PrivacyNote } from './privacy-note';
import s from './meeting.module.css';

const regions = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' ');
const ist = 'Europe/Istanbul';
const dateKey = (d: Date) => new Intl.DateTimeFormat('sv-SE', { timeZone: ist }).format(d);
/** En erken seçilebilen gün. */
const tomorrow = () => dateKey(new Date(Date.now() + 86_400_000));
const pad = (n: number) => String(n).padStart(2, '0');
const empty = { name: '', company: '', country: '', email: '', phone: '', language: '', subject: '', notes: '' };

export function MeetingPlanner({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const locale = en ? 'en-US' : 'tr-TR';
  const tr = (a: string, b: string) => en ? b : a;
  const steps = en ? ['Meeting type','Format','Date & time','Your details','Review'] : ['Görüşme türü','Yöntem','Tarih ve saat','Bilgileriniz','Talep özeti'];
  const topics = en ? ['Business partnership','Product & technical information','Export & supply','Factory visit'] : ['Ticari iş birliği','Ürün ve teknik bilgi','İhracat ve tedarik','Fabrika ziyareti'];
  const formats = en ? ['Online meeting','Phone call','In person at the factory'] : ['Çevrim içi görüşme','Telefon görüşmesi','Fabrikada yüz yüze görüşme'];
  const icons = [Handshake, Wheat, Globe2, Factory, Video, Phone, Factory];
  const [step, setStep] = useState(0);
  const [topic, setTopic] = useState(-1);
  const [method, setMethod] = useState(-1);
  const [date, setDate] = useState('');
  const [hour, setHour] = useState('');
  const [zone, setZone] = useState(ist);
  const [month, setMonth] = useState('');
  const [info, setInfo] = useState(empty);
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const heading = useRef<HTMLHeadingElement>(null);
  const changed = useRef(false);
  useEffect(() => {
    if (changed.current) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [step, status]);
  useEffect(() => {
    const clear = () => { setInfo(empty); setStep(0); setMethod(-1); setTopic(-1); setDate(''); setHour(''); setError(''); };
    window.addEventListener('pagehide', clear);
    return () => window.removeEventListener('pagehide', clear);
  }, []);
  function go(next: number) {
    setError('');
    changed.current = true;
    if (next === 2 && !month) {
      setMonth(tomorrow().slice(0, 7));
      setZone(Intl.DateTimeFormat().resolvedOptions().timeZone || ist);
    }
    setStep(next);
  }
  const actual = date && hour ? new Date(date + 'T' + hour + ':00+03:00') : null;
  const format = (timeZone: string) => actual?.toLocaleString(locale, { timeZone, dateStyle: 'long', timeStyle: 'short' });
  const labels = {
    name: tr('Ad ve soyad','Full name'), company: tr('Firma adı','Company'), country: tr('Ülke','Country'),
    email: tr('E-posta','Email'), phone: tr('Telefon','Phone'), language: tr('Görüşme dili','Meeting language'),
    subject: tr('Görüşme konusu','Subject'), notes: tr('Açıklama (isteğe bağlı)','Notes (optional)'),
  };
  const fields = Object.keys(labels) as (keyof typeof labels)[];
  const names = new Intl.DisplayNames([locale], {type:'region'});
  const languages = {tr:'Türkçe', en:'English'};
  const country = (id: string) => id ? names.of(id) : '';
  async function send() {
    if (status === 'sending' || !actual) return;
    setStatus('sending');
    try {
      const when = (timeZone: string) => actual.toLocaleString('tr-TR', { timeZone, dateStyle: 'full', timeStyle: 'short' });
      await sendForm('meeting', lang, {
        ...info,
        topic: topics[topic],
        method: formats[method],
        country: country(info.country) || info.country,
        language: languages[info.language as keyof typeof languages],
        time: when(ist),
        localTime: zone === ist ? '' : `${when(zone)} (${zone})`,
      });
      changed.current = true;
      setStatus('sent');
    } catch {
      setStatus('idle');
      setError(translations[lang].contactForm.errorCta);
    }
  }
  function next(now: number) {
    if ((step === 0 && topic < 0) || (step === 1 && method < 0)) return setError(tr('Devam etmek için bir seçenek belirleyin.','Choose an option to continue.'));
    if (step === 2 && (!actual || actual.getTime() <= now)) return setError(tr('Gelecekte bir tarih ve saat seçin.','Choose a future date and time.'));
    if (step === 3) {
      const missing = fields.find(k => k !== 'notes' && !info[k].trim());
      if (missing) return setError(labels[missing] + tr(' alanını doldurun.',' is required.'));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email.trim())) return setError(tr('Geçerli bir e-posta adresi girin.','Enter a valid email address.'));
      if (!/^\+[1-9]\d{6,14}$/.test(info.phone.replace(/[ ()-]/g,''))) return setError(tr('Telefonu + ve ülke koduyla girin (7–15 rakam).','Include + and the country code (7–15 digits).'));
    }
    go(step+1);
  }
  const first = new Date(month + '-01T12:00:00Z');
  const year = first.getUTCFullYear(), m = first.getUTCMonth();
  const dates = (n: number) => new Date(Date.UTC(year, m, n, 12));
  const today = dateKey(new Date());
  // Pazar kapalı; aynı gün için talep alınmaz.
  const closed = (day: Date) => dateKey(day) <= today || day.getUTCDay() === 0;
  const times = <div className={s.times} aria-live="polite">
    <b>{tr('Türkiye saati','Türkiye time')}</b> {format(ist) || '—'}
    {zone !== ist && <><b>{zone.replaceAll('_',' ')}</b> {format(zone) || '—'}</>}
  </div>;
  return <section className={s.planner}>
    <div className={s.panel}>
      <aside>
        <span className={s.kicker}>UNEX GIDA</span>
        <h1>{tr('Görüşme Planla','Schedule a Meeting')}</h1>
        <ol>{steps.map((label,i)=><li key={label} aria-current={i===step && status!=='sent'?'step':undefined}>
          <span>{i<step||status==='sent'?<Check size={16} aria-hidden />:i+1}</span>{label}
        </li>)}</ol>
      </aside>
      {status === 'sent' ? <div className={`${s.body} ${s.sent}`} role="status">
        <span><Check aria-hidden /></span>
        <h2 ref={heading} tabIndex={-1}>{tr('Talebiniz bize ulaştı','We have received your request')}</h2>
        <p>{tr('Ekibimiz uygunluğu kontrol edip görüşme zamanını sizinle kesinleştirecek.','Our team will check availability and confirm the meeting time with you.')}</p>
        {times}
        <button type="button" onClick={()=>{setTopic(-1);setMethod(-1);setHour('');setDate('');setMonth('');setInfo(empty);setStatus('idle');go(0);}}>{tr('Yeni talep oluştur','Make another request')}</button>
      </div> : <div className={s.body} onChange={()=>setError('')}>
        <h2 ref={heading} tabIndex={-1}><small>{step+1} / 5</small>{steps[step]}</h2>
        {step < 2 && <div className={s.options}>{(step ? formats : topics).map((label,i)=>{
          if (step && (topic === 3 ? i !== 2 : i === 2)) return null;
          const Icon = icons[step ? i+4 : i];
          const active = (step ? method : topic) === i;
          return <button type="button" key={label} aria-pressed={active} onClick={()=>{
            setError('');
            if(step) setMethod(i);
            else if(topic !== i){setTopic(i);setMethod(-1);}
          }}><Icon aria-hidden />{label}{active && <Check size={18} aria-hidden />}</button>;
        })}</div>}
        {step === 2 && <div className={s.schedule}>
          <div>
            <div className={s.month}>
              <button aria-label={tr('Önceki ay','Previous month')} disabled={month<=today.slice(0,7)} onClick={()=>setMonth(dateKey(dates(0)).slice(0,7))}><ChevronLeft /></button>
              <b aria-live="polite">{first.toLocaleDateString(locale,{month:'long',year:'numeric',timeZone:ist})}</b>
              <button aria-label={tr('Sonraki ay','Next month')} onClick={()=>setMonth(dateKey(new Date(Date.UTC(year,m+1,1,12))).slice(0,7))}><ChevronRight /></button>
            </div>
            <div className={s.days}>
              {(en?'Mo Tu We Th Fr Sa Su':'Pt Sa Ça Pe Cu Ct Pa').split(' ').map(d=><b key={d}>{d}</b>)}
              {Array.from({length:new Date(Date.UTC(year,m+1,0)).getUTCDate()},(_,i)=>{
                const day = dates(i+1), key = dateKey(day);
                return <button key={key} style={i===0?{gridColumnStart:1+(day.getUTCDay()+6)%7}:undefined}
                  aria-label={day.toLocaleDateString(locale,{dateStyle:'full',timeZone:ist})} disabled={closed(day)} aria-pressed={date===key}
                  onClick={()=>{setDate(key);setError('');}}>{i+1}</button>;
              })}
            </div>
          </div>
          <div>
            <label>{tr('Saat tercihi · Türkiye','Preferred time · Türkiye')}<select value={hour} onChange={e=>setHour(e.target.value)}>
              <option value="">{tr('Saat seçin','Choose a time')}</option>
              {['09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00'].map(h=><option key={h} value={h}>{h}</option>)}
            </select></label>
            <p>{tr('Bu saat tercihinizdir. Görüşme, ekibimiz onayladığında kesinleşir.','This is your preferred time. The meeting is confirmed once our team approves it.')}</p>
            <label>{tr('Yerel saat diliminiz','Your time zone')}<select value={zone} onChange={e=>setZone(e.target.value)}>
              {[...new Set([ist,'UTC',zone,...Intl.supportedValuesOf('timeZone')])].map(z=><option key={z} value={z}>{z.replaceAll('_',' ')}</option>)}
            </select></label>
            {times}
          </div>
        </div>}
        {step === 3 && <div className={s.fields}>{fields.map(k=>{
          const props = {value:info[k], autoComplete:({name:'name',company:'organization',email:'email',phone:'tel'} as Record<string,string>)[k] ?? 'off', onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>)=>setInfo({...info,[k]:e.target.value})};
          return <label key={k}>{labels[k]}
            {k==='country'||k==='language'? <select {...props} required>
              <option value="">{tr('Seçin','Choose')}</option>
              {k==='country'?regions.map(id=>[id,country(id) || id]).sort((a,b)=>a[1].localeCompare(b[1],locale)).map(([id,n])=><option key={id} value={id}>{n}</option>):
                Object.entries(languages).map(([id,n])=><option key={id} value={id}>{n}</option>)}
            </select>:k==='notes'?<textarea {...props} rows={2} maxLength={500}/>:<input {...props} required maxLength={k==='phone'?24:160} type={k==='email'?'email':k==='phone'?'tel':'text'} placeholder={k==='phone'?'+90 …':undefined}/>}
          </label>;
        })}</div>}
        {step===4 && <div className={s.review}>
          {[topics[topic],formats[method],times,<dl key="info">{fields.map(k=><div key={k}><dt>{labels[k]}</dt><dd>{k==='country'?country(info.country):k==='language'?languages[info.language as keyof typeof languages]:info[k]||'—'}</dd></div>)}</dl>].map((value,i)=>
            <section key={i}><h3>{steps[i]}<button onClick={()=>go(i)}>{tr('Düzenle','Edit')}</button></h3>{value}</section>)}
        </div>}
        {step===4 && <PrivacyNote lang={lang} />}
        {error && <p role="alert" className={s.error}>{error}</p>}
        <div className={s.controls}>
          {step>0 && <button disabled={status==='sending'} onClick={()=>go(step-1)}><ArrowLeft size={18}/>{tr('Geri','Back')}</button>}
          {step<4 ? <button className={s.primary} onClick={()=>next(Date.now())}>{step===3?tr('Özeti incele','Review'):tr('Devam','Next')} <ArrowRight size={18}/></button> :
            <button className={s.primary} disabled={status==='sending'} onClick={send}>{status==='sending'?tr('Gönderiliyor','Sending'):tr('Talebi gönder','Send request')} <ArrowRight size={18}/></button>}
        </div>
      </div>}
    </div>
  </section>;
}
