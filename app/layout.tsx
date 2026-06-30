export const metadata = {
  title: '活動報名留言板（組合4：GitHub + Vercel + Supabase）'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
