"use client";

import Image from "next/image";
import { Github, Globe, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import {
  SiJavascript,
  SiDart,
  SiReact,
  SiNextdotjs,
  SiFlutter,
  SiNodedotjs,
  SiMysql,
  SiFirebase,
  SiGit,
  SiHtml5,
  SiCss3,
} from "react-icons/si";
import { FaFigma } from "react-icons/fa";
import { BiCodeBlock } from "react-icons/bi";

export default function HomePage() {
  return (
    <main className="bg-[#0f0f0f] text-white font-sans">
      {/* HERO */}
      <section className="relative py-32 px-8 md:px-20 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-16 z-10 relative">
          {/* Text Content */}
          <div>
            <h1 className="text-2xl md:text-6xl font-extrabold leading-tight tracking-tight mb-4">
              Idris
            </h1>
            <h2 className="text-2xl md:text-4xl font-semibold text-indigo-500 mb-6">
              Web Development
            </h2>
            <p className="text-zinc-400 text-lg mb-8">
              Siswa SMK MadinatulQuran jurusan RPL.
              <br />
              Aktif di pengembangan web & mobile dengan Next.js, Node.js, dan
              Flutter.
              <br />
              Suka tantangan dan kolaborasi.
            </p>
            <a
              href="/cv-idris.pdf"
              download="cv-idris.pdf"
              className="bg-indigo-600 hover:bg-indigo-500 transition px-6 py-3 text-lg rounded-full shadow-xl"
            >
              Download CV
            </a>
          </div>

          {/* Profile Image */}
          <div className="relative w-80 h-80 mx-auto rounded-full overflow-hidden border-4 border-indigo-500 shadow-lg">
            <Image
              src="/assets/img/idris.png"
              alt="Foto Idris"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Background Glow */}
          <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] bg-indigo-600 blur-3xl rounded-full opacity-30" />
        </div>
      </section>

      {/* PROFILE */}
      <section className="py-20 px-6 md:px-20" id="profile">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Tentang Saya
          </h2>
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl shadow-lg p-8 md:p-10">
            <p className="text-zinc-300 text-lg leading-relaxed mb-6">
              Saya adalah siswa{" "}
              <strong className="text-white">SMK Madinatul Quran</strong>{" "}
              jurusan <strong className="text-white">Rekayasa Perangkat Lunak</strong>{" "}
              yang memiliki antusiasme tinggi dalam bidang pengembangan{" "}
              <strong className="text-white">web</strong> dan{" "}
              <strong className="text-white">mobile</strong>. Aktif dalam proyek
              kolaboratif menggunakan <strong className="text-white">Next.js</strong>,{" "}
              <strong className="text-white">Node.js</strong>, dan{" "}
              <strong className="text-white">Flutter</strong>. Saya memiliki
              semangat belajar tinggi serta mindset solusi.
            </p>
            <ul className="list-disc list-inside space-y-3 text-base text-zinc-200">
              <li>✅ Terbiasa bekerja dalam tim maupun mandiri.</li>
              <li>✅ Antusias mempelajari teknologi baru.</li>
              <li>✅ Berpengalaman membangun aplikasi end-to-end.</li>
              <li>✅ Memiliki pola pikir logis, kreatif, dan terbuka.</li>
              <li>✅ Siap berkontribusi dalam lingkungan profesional.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECT EXPERIENCE */}
      <section className="py-24 px-6 md:px-20 bg-[#111]" id="projects">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Proyek Saya</h2>
          <div className="grid gap-10 md:grid-cols-2">
            {[
              {
                title: "Website Portfolio Pribadi",
                stack: "HTML, CSS",
                image: "/assets/img/porto.png",
                desc: [
                  "Website statis menampilkan informasi diri, skill, dan kontak.",
                  "Desain responsif dengan layout sederhana dan bersih.",
                ],
              },
              {
                title: "Aplikasi Kasir MySaku",
                stack: "Next.js, Node.js, Flutter, MySQL",
                image: "/assets/img/saku.png",
                desc: [
                  "Aplikasi kasir untuk UMKM mencatat transaksi dan stok.",
                  "Fitur: login, manajemen produk, laporan penjualan.",
                  "Platform web dan mobile via Flutter.",
                ],
              },
              {
                title: "MyPPDB – Pendaftaran Sekolah",
                stack: "Next.js, Node.js, Flutter, MySQL",
                image: "/assets/img/ppdb.png",
                desc: [
                  "Sistem pendaftaran siswa baru digital berbasis web dan mobile.",
                  "Fitur lengkap: akun, data, dokumen, validasi, notifikasi.",
                ],
              },
              {
                title: "Website Bandung",
                stack: "HTML, CSS",
                image: "/assets/img/bandung.png",
                desc: [
                  "Website statis menampilkan informasi Bandung dan tempat wisata.",
                  "Desain responsif dengan layout sederhana dan bersih.",
                ],
              },
              {
                title: "E-Commerce Baju",
                stack: "HTML, CSS, Tailwind, JavaScript",
                image: "/assets/img/baju.png",
                desc: [
                  "Aplikasi e-commerce sederhana berbasis web.",
                  "Fitur: login, produk, keranjang, checkout.",
                ],
              },
              {
                title: "Karpro NRA Group – Inventory & Finance Management",
                stack: "Next.js, Tailwind CSS, Firebase", // Silakan sesuaikan jika Anda menggunakan stack lain
                image: "/assets/img/nrapro.png",
                desc: [
                  "Aplikasi internal berbasis web mobile untuk memantau saldo usaha dan manajemen inventaris.",
                  "Fitur utama: Pencatatan arus transaksi (In/Out), Master Data Barang, dan Kelola Kategori Lokasi.",
                  "Dilengkapi dengan sistem Laporan Rekap Jurnal Harian untuk memonitor operasional secara real-time.",
                ],
              },
              {
                title: "TravelOS – Portal Manajemen Agen Travel",
                stack: "Next.js, NestJS, Tailwind CSS, TypeORM",
                image: "/assets/img/TravelOs.png",
                desc: [
                  "Sistem informasi manajemen (CMS) terpadu untuk operasional agen perjalanan wisata.",
                  "Mengelola master data destinasi, paket tour, buku induk peserta, hingga rekam jejak registrasi transaksi.",
                  "Dibangun dengan arsitektur Fullstack terpisah (Microservices), dilengkapi fitur pencarian relasional kompleks dan paginasi data."
                ],
              },
              
            ].map((proj, i) => (
              <div
                key={i}
                className="bg-[#1a1a1a] p-6 rounded-xl shadow-md border border-zinc-700"
              >
                <div className="relative w-full h-64 bg-zinc-800/30 rounded mb-4 p-2">
                  <Image
                    src={proj.image}
                    alt={`${proj.title} image`}
                    fill
                    className="object-contain rounded"
                  />
                </div>
                <h3 className="text-2xl font-semibold text-indigo-500 mb-2">
                  {proj.title}
                </h3>
                <p className="italic text-zinc-400 mb-2">
                  Tech stack: {proj.stack}
                </p>
                <ul className="list-disc list-inside text-zinc-300 space-y-1">
                  {proj.desc.map((d, j) => (
                    <li key={j}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="py-20 px-6 md:px-20" id="skills">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Keahlian</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {[
              { name: "JavaScript", icon: <SiJavascript /> },
              { name: "Dart", icon: <SiDart /> },
              { name: "React", icon: <SiReact /> },
              { name: "Next.js", icon: <SiNextdotjs /> },
              { name: "Flutter", icon: <SiFlutter /> },
              { name: "Node.js", icon: <SiNodedotjs /> },
              { name: "MySQL", icon: <SiMysql /> },
              { name: "Firebase", icon: <SiFirebase /> },
              { name: "Git", icon: <SiGit /> },
              { name: "REST API", icon: <BiCodeBlock /> },
              { name: "UI/UX", icon: <FaFigma /> },
              { name: "HTML", icon: <SiHtml5 /> },
              { name: "CSS", icon: <SiCss3 /> },
            ].map((skill, i) => (
              <div
                key={i}
                className="bg-[#1a1a1a] rounded-lg py-3 hover:bg-zinc-700 transition text-zinc-300 flex items-center gap-2 justify-center"
              >
                <span className="w-8 h-8 text-blue-500">{skill.icon}</span>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="py-24 px-6 md:px-20 bg-[#111]" id="education">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center md:text-left mb-12">
            Pendidikan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "SMK MadinatulQuran – RPL (2023 – Sekarang)",
                desc: "Fokus pada pengembangan software berbasis proyek nyata.",
              },
              {
                title: "SMP Ma’had Bina Tahfidz (2020 – 2023)",
                desc: "Mendalami ilmu agama dan membangun kedisiplinan tinggi.",
              },
              {
                title: "SDIT Asy-Syafi’i (2014 – 2020)",
                desc: "Berprestasi akademik dan aktif kegiatan teknologi dasar.",
              },
            ].map((edu, i) => (
              <div
                key={i}
                className="bg-[#1a1a1a] rounded-lg p-6 shadow-md border border-zinc-700"
              >
                <h3 className="text-xl font-semibold text-blue-500">
                  {edu.title}
                </h3>
                <p className="text-blue-300">{edu.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* CERTIFICATIONS */}
      <section
        className="py-20 px-6 md:px-20 bg-[#0f0f0f]"
        id="certifications"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Sertifikat</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Junior Web Programmer – BNSP",
                date: "Desember 2025",
                // Ubah menjadi array 'imgs' untuk memasukkan 2 gambar sekaligus
                imgs: [
                  "/assets/img/Bnsp-idris.png", 
                  "/assets/img/Bnsp-idris2.png"
                ],
              },
              {
                title: "Belajar Dasar AI – Dicoding",
                date: "2024",
                imgs: ["/assets/img/ai.png"],
              },
              {
                title: "Belajar Dasar Pemrograman Web – Dicoding",
                date: "2024",
                imgs: ["/assets/img/web.png"],
              },
              {
                title: "Google I/O Extended 2025 (Bogor)",
                date: "2024",
                imgs: ["/assets/img/gdg.png"],
              },
            ].map((cert, i) => (
              <div
                key={i}
                className="bg-[#1a1a1a] p-4 rounded-xl border border-zinc-700 shadow-md hover:shadow-lg transition"
              >
                {/* Logika grid dinamis: Jika gambar > 1, buat 2 kolom. Jika 1, full width */}
                <div className={`grid gap-2 mb-4 ${cert.imgs.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {cert.imgs.map((image, idx) => (
                    <div key={idx} className="relative w-full h-64 rounded-md overflow-hidden bg-zinc-800/50">
                      <Image
                        src={image}
                        alt={`${cert.title} - ${idx + 1}`}
                        fill
                        className="object-contain rounded-md"
                      />
                    </div>
                  ))}
                </div>
                
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-blue-500">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-zinc-400">{cert.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAK */}
      <section className="py-20 bg-[#111] px-6 md:px-20" id="kontak">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Kontak</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <ContactItem icon={<Phone />} text="0895-0114-2147" />
            <ContactItem icon={<Mail />} text="idris.prodev@gmail.com" />
            <ContactItem icon={<MapPin />} text="Jakarta, Indonesia" />
            <ContactItem
              icon={<Globe />}
              text="http://linkedin.com/in/idris-96033b344/"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-sm text-zinc-500 py-10">
        &copy; {new Date().getFullYear()} Idris – All rights reserved.
      </footer>
    </main>
  );
}

interface ContactItemProps {
  icon: React.ReactNode;
  text: string;
}

function ContactItem({ icon, text }: ContactItemProps) {
  return (
    <div className="bg-[#222] rounded-2xl p-6 shadow-lg hover:shadow-xl transition flex items-center gap-3">
      <span className="text-blue-500">{icon}</span>
      <span className="text-lg text-zinc-300">{text}</span>
    </div>
  );
}
