/** Bütün formların tek gönderim noktası. Sunucu (`app/api/form`) bilgiyi doğrular, e-postayla bildirir ve veritabanına yazar. */
export async function sendForm(type: 'message' | 'feedback' | 'application' | 'meeting', lang: 'tr' | 'en', values: Record<string, string>, cv?: File | null) {
  const body = new FormData();
  body.set('type', type);
  body.set('lang', lang);
  for (const [key, value] of Object.entries(values)) body.set(key, value);
  if (cv) body.set('cv', cv);
  const response = await fetch('/api/form', { method: 'POST', body });
  if (!response.ok) throw new Error(`Form gönderilemedi: ${response.status}`);
}
