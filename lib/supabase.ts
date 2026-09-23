import { createClient } from '@supabase/supabase-js';

// Bu client, sadece web formlarının (Mesaj Gönder / Geri Bildirim / Numune
// Talep) gönderimi için ayrılmış, izole bir Supabase projesine bağlanır.
// Kullanılan anahtar "publishable" (anon) anahtardır — tarayıcıda görünmesi
// güvenlik sorunu değildir, çünkü veritabanı tarafında satır düzeyi
// güvenlik (RLS) yalnızca INSERT işlemine izin verir; okuma/güncelleme/
// silme herkese kapalıdır (bkz. Supabase migration: create_mesaj_formu).
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase ortam değişkenleri eksik: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY');
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '');