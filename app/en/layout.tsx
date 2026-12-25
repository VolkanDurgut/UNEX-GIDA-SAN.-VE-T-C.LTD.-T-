import type { ReactNode } from 'react';

/** İngilizce sayfaların içeriği sunucudan da doğru dil etiketiyle gelir. */
export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <div lang="en" style={{ display: 'contents' }}>{children}</div>;
}
