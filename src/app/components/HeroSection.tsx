// components/HeroSection.tsx
export default function HeroSection() {
  return (
    <section className="text-center py-20 bg-gradient-to-r from-yellow-400 to-yellow-300 text-black rounded-2xl mb-12">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Hi, I&apos;m Idris 👋</h1>
      <p className="text-lg md:text-xl max-w-xl mx-auto mb-6">
        I&apos;m a passionate Software Engineer and student at SMK Madinatulquran majoring in RPL. I love building web &amp; mobile apps.
      </p>
      <div className="flex justify-center gap-4">
        <a
          href="#projects"
          className="bg-black text-white px-6 py-3 rounded-xl font-medium hover:bg-slate-800 transition"
        >
          Lihat Proyek
        </a>
        <a
          href="mailto:idris.prodev@gmail.com"
          className="border border-black px-6 py-3 rounded-xl font-medium hover:bg-black hover:text-white transition"
        >
          Kontak Saya
        </a>
      </div>
    </section>
  );
}
