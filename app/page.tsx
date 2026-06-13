import Hero from '../component/Hero';

// Metadata untuk SEO (Hanya bisa ada di Server Component)
export const metadata = {
  title: 'CipherTech | Perlindungan Siber Tingkat Lanjut',
  description: 'CipherTech memberikan solusi keamanan siber, VAPT, dan network hardening untuk perusahaan.',
};

export default function Page() {
  return (
    <>
      <Hero />
      {/* Jika kamu punya konten lain di halaman utama, tambahkan di sini */}
    </>
  );
}