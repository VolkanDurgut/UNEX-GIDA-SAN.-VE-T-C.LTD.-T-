import { randomUUID } from 'node:crypto';
import nodemailer from 'nodemailer';
import { createClient } from '@supabase/supabase-js';
import { translations } from '@/lib/translations';

export const runtime = 'nodejs';
export const maxDuration = 25;

/** Formların tek sunucu noktası. Aynı bilgi iki yere gider: ilgili kişiye e-posta ve Supabase tablosu. Biri
 *  çalışmazsa (ör. ücretsiz planda veritabanı uykudaysa) diğeri yeter; ikisi de olmazsa ziyaretçi hatayı görür.
 *
 *  Sunucu ayarları (Netlify > Environment variables; yerelde .env.local):
 *  SMTP_HOST, SMTP_PORT (465; 587 de olur), SMTP_USER, SMTP_PASS  gönderen posta kutusu
 *  FORM_TO                                           bildirimlerin gideceği adres(ler), virgülle ayrılır
 *  FORM_TO_MESSAGE / _FEEDBACK / _APPLICATION / _MEETING  isteğe bağlı: forma özel adres */

const EMAIL = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;
const MAX_CV = 4 * 1024 * 1024;
const CV_TYPES: Record<string, { mime: string; magic: string }> = {
  pdf: { mime: 'application/pdf', magic: '25504446' },
  doc: { mime: 'application/msword', magic: 'd0cf11e0' },
  docx: { mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', magic: '504b0304' },
};

type Mail = { subject: string; replyTo: string; rows: [label: string, value: string][] };
type Entry = { table: string; row: Record<string, string | null>; mail: Mail };
type Read = (key: string, max: number, required?: boolean) => string;

class Invalid extends Error {}

const labelOf = (options: readonly { value: string; label: string }[], value: string) => {
  const option = options.find((one) => one.value === value);
  if (!option) throw new Invalid(value);
  return option.label;
};

// E-postalar şirket içinde okunur, etiketleri her zaman Türkçedir.
const forms: Record<string, (read: Read, email: () => string, lang: string) => Entry> = {
  message(read, email, lang) {
    const [name, mail, phone, topic, message] = [read('name', 120), email(), read('phone', 40, false), read('topic', 120), read('message', 4000)];
    return {
      table: 'mesaj_formu',
      row: { ad_soyad: name, email: mail, telefon: phone || null, konu: topic, mesaj: message, dil: lang },
      mail: { subject: `Mesaj: ${topic} - ${name}`, replyTo: mail, rows: [['Konu', topic], ['Ad Soyad', name], ['E-posta', mail], ['Telefon', phone], ['Mesaj', message]] },
    };
  },
  feedback(read, email, lang) {
    const t = translations.tr.feedbackForm;
    const [type, topic, department] = [read('owner', 40), read('topic', 40), read('department', 40)];
    const [name, mail, phone, message] = [read('name', 120), email(), read('phone', 40, false), read('message', 4000)];
    const topicLabel = labelOf(t.topicOptions, topic);
    return {
      table: 'geri_bildirim_formu',
      row: { bildirim_sahibi_turu: type, konu: topic, bolum: department, ad_soyad: name, email: mail, telefon: phone || null, mesaj: message, dil: lang },
      mail: {
        subject: `Geri bildirim: ${topicLabel} - ${name}`,
        replyTo: mail,
        rows: [['Konu', topicLabel], ['Bildirim sahibi', labelOf(t.typeOptions, type)], ['Bölüm', labelOf(t.departmentOptions, department)], ['Ad Soyad', name], ['E-posta', mail], ['Telefon', phone], ['Mesaj', message]],
      },
    };
  },
  application(read, email, lang) {
    const [first, last, phone, mail] = [read('firstName', 80), read('lastName', 80), read('phone', 40), email()];
    return {
      table: 'is_basvuru_cv',
      row: { ad: first, soyad: last, telefon: phone, email: mail, cv_yolu: null, cv_dosya_adi: null, dil: lang },
      mail: { subject: `Kariyer başvurusu: ${first} ${last}`, replyTo: mail, rows: [['Ad Soyad', `${first} ${last}`], ['Telefon', phone], ['E-posta', mail]] },
    };
  },
  meeting(read, email, lang) {
    const mail = email();
    const topic = read('topic', 120);
    const name = read('name', 120);
    const phone = read('phone', 40);
    const details: [string, string][] = [
      ['Görüşme türü', topic],
      ['Yöntem', read('method', 120)],
      ['Tercih edilen zaman (Türkiye)', read('time', 120)],
      ['Ziyaretçinin yerel saati', read('localTime', 160, false)],
      ['Firma', read('company', 160)],
      ['Ülke', read('country', 120)],
      ['Görüşme dili', read('language', 40)],
      ['Görüşme konusu', read('subject', 160)],
      ['Açıklama', read('notes', 500, false)],
    ];
    return {
      table: 'mesaj_formu',
      row: {
        ad_soyad: name, email: mail, telefon: phone, konu: `Görüşme talebi: ${topic}`, dil: lang,
        mesaj: details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join('\n'),
      },
      mail: { subject: `Görüşme talebi: ${topic} - ${name}`, replyTo: mail, rows: [...details, ['Ad Soyad', name], ['E-posta', mail], ['Telefon', phone]] },
    };
  },
};

async function readCv(file: FormDataEntryValue | null) {
  if (!(file instanceof File) || !file.size) return null;
  const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
  const kind = CV_TYPES[extension];
  const content = Buffer.from(await file.arrayBuffer());
  // Uzantıya güvenilmez: dosyanın içeriği de gerçekten PDF ya da Word olmalıdır.
  if (!kind || content.length > MAX_CV || content.subarray(0, 4).toString('hex') !== kind.magic) throw new Invalid('cv');
  return { name: file.name.replace(/[^\p{L}\p{N}._ -]/gu, '_').slice(-200), path: `${randomUUID()}.${extension}`, mime: kind.mime, content };
}
type Cv = Awaited<ReturnType<typeof readCv>>;

async function save({ table, row }: Entry, cv: Cv) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('Supabase ayarları eksik');
  const signal = AbortSignal.timeout(8500);
  const supabase = createClient(url, key, {
    auth: { persistSession: false },
    global: { fetch: (input, init) => fetch(input, { ...init, signal }) },
  });
  const record = { ...row };
  if (cv) {
    const { error } = await supabase.storage.from('cv-dosyalari').upload(cv.path, cv.content, { contentType: cv.mime });
    if (error) throw error;
    Object.assign(record, { cv_yolu: cv.path, cv_dosya_adi: cv.name });
  }
  const { error } = await supabase.from(table).insert(record);
  if (error) throw error;
}

const escape = (text: string) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

async function notify(type: string, { mail }: Entry, cv: Cv) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_PORT = '465', FORM_TO } = process.env;
  const to = process.env[`FORM_TO_${type.toUpperCase()}`] || FORM_TO;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !to) throw new Error('E-posta ayarları eksik');
  const rows = mail.rows.filter(([, value]) => value);
  await nodemailer.createTransport({
    host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT !== '587', requireTLS: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 9000,
  }).sendMail({
    from: { name: 'Unex Gıda Web Sitesi', address: SMTP_USER },
    to, replyTo: mail.replyTo, subject: mail.subject.replace(/\s+/g, ' '),
    text: rows.map(([label, value]) => `${label}: ${value}`).join('\n'),
    html: `<table cellpadding="0" cellspacing="0" style="max-width:640px;font:15px/1.6 Arial,sans-serif;color:#10294c">${rows.map(([label, value]) =>
      `<tr><td style="padding:10px 24px 10px 0;border-bottom:1px solid #e5e9ed;color:#45576c;vertical-align:top;white-space:nowrap">${escape(label)}</td><td style="padding:10px 0;border-bottom:1px solid #e5e9ed">${escape(value).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`,
    attachments: cv ? [{ filename: cv.name, content: cv.content, contentType: cv.mime }] : [],
  });
}

// Aynı adresten arka arkaya gönderimi yavaşlatır; sunucu yeniden başlayınca sıfırlanır.
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 500) recent.clear();
  const times = (recent.get(ip) ?? []).filter((time) => now - time < 600_000);
  recent.set(ip, [...times, now]);
  return times.length >= 8;
}

export async function POST(request: Request) {
  const { headers } = request;
  const origin = headers.get('origin');
  const host = headers.get('x-forwarded-host') ?? headers.get('host');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return Response.json({ ok: false }, { status: 403 });
  if (tooMany(headers.get('x-nf-client-connection-ip') ?? headers.get('x-forwarded-for')?.split(',')[0] ?? '')) return Response.json({ ok: false }, { status: 429 });

  let type: string, entry: Entry, cv: Cv;
  try {
    const data = await request.formData();
    const read: Read = (key, max, required = true) => {
      const raw = data.get(key);
      const value = typeof raw === 'string' ? raw.replace(/\r\n/g, '\n').trim() : '';
      if ((required && !value) || value.length > max) throw new Invalid(key);
      return value;
    };
    const email = () => {
      const value = read('email', 160);
      if (!EMAIL.test(value)) throw new Invalid('email');
      return value;
    };
    type = read('type', 20);
    if (!Object.hasOwn(forms, type)) throw new Invalid('type');
    entry = forms[type](read, email, read('lang', 2) === 'en' ? 'en' : 'tr');
    cv = type === 'application' ? await readCv(data.get('cv')) : null;
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const [mailed, saved] = await Promise.allSettled([notify(type, entry, cv), save(entry, cv)]);
  // Kayıtta yalnızca hatanın kendisi tutulur; ziyaretçinin bilgisi günlüğe yazılmaz.
  if (mailed.status === 'rejected') console.error('Form e-postası gönderilemedi:', type, mailed.reason?.message);
  if (saved.status === 'rejected') console.error('Form veritabanına yazılamadı:', type, saved.reason?.message);
  const ok = mailed.status === 'fulfilled' || saved.status === 'fulfilled';
  return Response.json({ ok }, { status: ok ? 200 : 502 });
}
