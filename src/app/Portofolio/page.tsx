    "use client";

    import { Mail, Github, Linkedin, Phone, MapPin, Globe } from "lucide-react";
    import Image from "next/image";
    import { Button } from "../components/Button";
    // ...existing code...
import { SiJavascript, SiDart, SiReact, SiNextdotjs, SiFlutter, SiNodedotjs, SiMysql, SiFirebase, SiGit, SiHtml5, SiCss3 } from "react-icons/si";
import { FaFigma } from "react-icons/fa";
import { BiCodeBlock } from "react-icons/bi";// ...existing code...
// ...existing code...

// Then use <SiMysql className="w-8 h-8" /> instead of <MysqlIcon className="w-8 h-8" />// Adjust the path as needed
// ...existing code...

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
                Siswa SMK MadinatulQuran jurusan RPL.<br />
                Aktif di pengembangan web & mobile dengan Next.js, Node.js, dan Flutter.<br />
                Suka tantangan dan kolaborasi.
            </p>
                <a
        href="/idris.cv.pdf"
        download="idris.cv.pdf"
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

            <div className="absolute top-[-100px] right-[-100px] w-[300px] h-[300px] bg-indigo-600 blur-3xl rounded-full opacity-30" />
                        </div>
                    </section>

        

        {/* PROFILE */}
                <section className="py-20 px-6 md:px-20 bg-[#0f0f0f]" id="profile">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold text-center text-white mb-12">Tentang Saya</h2>

                <div className="bg-zinc-900 border border-zinc-700 rounded-2xl shadow-lg p-8 md:p-10">
                <p className="text-zinc-300 text-lg leading-relaxed mb-6">
                    Saya adalah siswa <strong className="text-white">SMK Madinatul Quran</strong> jurusan <strong className="text-white">Rekayasa Perangkat Lunak</strong> yang memiliki antusiasme tinggi dalam bidang pengembangan <strong className="text-white">web</strong> dan <strong className="text-white">mobile</strong>. Aktif dalam proyek kolaboratif menggunakan <strong className="text-white">Next.js</strong>, <strong className="text-white">Node.js</strong>, dan <strong className="text-white">Flutter</strong>. Saya memiliki semangat belajar tinggi serta mindset solusi.
                </p>

                <div className="text-zinc-200">
                    <ul className="list-disc list-inside space-y-3 text-base">
                    <li>✅ Terbiasa bekerja dalam tim maupun mandiri dengan tanggung jawab tinggi.</li>
                    <li>✅ Antusias mempelajari teknologi baru dan langsung menerapkannya dalam proyek nyata.</li>
                    <li>✅ Berpengalaman membangun aplikasi dari tahap perencanaan hingga deployment.</li>
                    <li>✅ Memiliki pola pikir logis, kreatif, dan terbuka terhadap feedback yang membangun.</li>
                    <li>✅ Siap berkontribusi dalam lingkungan profesional yang menantang dan dinamis.</li>
                    </ul>
                </div>
                </div>
            </div>
            </section>


        {/* PROJECT EXPERIENCE */}
        <section className="py-24 px-6 md:px-20 bg-[#111]" id="projects">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-16">Proyek Saya</h2>
                <div className="grid gap-10 md:grid-cols-2">
                    {[{
                        title: "Website Portfolio Pribadi",
                        stack: "HTML, CSS",
                        image: "/assets/img/porto.png",
                        desc: [
                            "Website statis menampilkan informasi diri, skill, dan kontak.",
                            "Desain responsif dengan layout sederhana dan bersih."
                        ]
                    }, {
                        title: "Aplikasi Kasir MySaku",
                        stack: "Next.js, Node.js, Flutter, MySQL",
                        image: "/assets/img/saku.png",
                        desc: [
                            "Aplikasi kasir untuk UMKM mencatat transaksi dan stok.",
                            "Fitur: login, manajemen produk, laporan penjualan.",
                            "Platform web dan mobile via Flutter."
                        ]
                    }, {
                        title: "MyPPDB – Pendaftaran Sekolah",
                        stack: "Next.js, Node.js, Flutter, MySQL",
                        image: "/assets/img/ppdb.png",
                        desc: [
                            "Sistem pendaftaran siswa baru digital berbasis web dan mobile.",
                            "Fitur lengkap: akun, data, dokumen, validasi, notifikasi."
                        ]
                    }, {
                        title: "Website Bandung",
                        stack: "HTML, CSS",
                        image: "/assets/img/bandung.png",
                        desc: [
                            "Website statis menampilkan informasi Bandung dan beberapa tempat wisata.",
                            "Desain responsif dengan layout sederhana dan bersih."
                        ]
                    }, {
                        title: "E-Commerce Baju",
                        stack: "HTML, CSS, Tailwind, JavaScript",
                        image: "/assets/img/baju.png",
                        desc: [
                            "Aplikasi e-commerce sederhana berbasis web.",
                            "Fitur: login, produk, keranjang, checkout."
                        ]
                    }].map((proj, i) => (
                        <div key={i} className="bg-[#1a1a1a] p-6 rounded-xl shadow-md border border-zinc-700">
                            <img src={proj.image} alt={`${proj.title} image`} className="w-full h-48 object-cover rounded mb-4" />
                            <h3 className="text-2xl font-semibold text-indigo-500 mb-2">{proj.title}</h3>
                            <p className="italic text-zinc-400 mb-2">Tech stack: {proj.stack}</p>
                            <ul className="list-disc list-inside text-zinc-300 space-y-1">
                                {proj.desc.map((d, j) => <li key={j}>{d}</li>)}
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
                    { name: "JavaScript", icon: <SiJavascript className="w-8 h-8 text-blue-500" /> },
                    { name: "Dart", icon: <SiDart className="w-8 h-8 text-blue-500" /> },
                    { name: "React", icon: <SiReact className="w-8 h-8 text-blue-500" /> },
                    { name: "Next.js", icon: <SiNextdotjs className="w-8 h-8 text-blue-500" /> },
                    { name: "Flutter", icon: <SiFlutter className="w-8 h-8 text-blue-500" /> },
                    { name: "Node.js", icon: <SiNodedotjs className="w-8 h-8 text-blue-500" /> },
                    { name: "MySQL", icon: <SiMysql className="w-8 h-8 text-blue-500" /> },
                    { name: "Firebase", icon: <SiFirebase className="w-8 h-8 text-blue-500" /> },
                    { name: "Git", icon: <SiGit className="w-8 h-8 text-blue-500" /> },
                    { name: "REST API", icon: <BiCodeBlock className="w-8 h-8 text-blue-500" /> },
                    { name: "UI/UX", icon: <FaFigma className="w-8 h-8 text-blue-500" /> },
                    { name: "HTML", icon: <SiHtml5 className="w-8 h-8 text-blue-500" /> },
                    { name: "CSS", icon: <SiCss3 className="w-8 h-8 text-blue-500" /> },
                ].map((skill, i) => (
                <div key={i} className="bg-[#1a1a1a] rounded-lg py-3 hover:bg-zinc-700 transition text-zinc-300 flex items-center gap-2">
                    {skill.icon}
                    <span>{skill.name}</span>
                </div>
                ))}
            </div>
            </div>
        </section>

        {/* EDUCATION */}
        <section className="py-24 px-6 md:px-20 bg-[#111]" id="education">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold text-center md:text-left mb-12">Pendidikan</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "SMK MadinatulQuran – RPL (2023 – Sekarang)",
                            desc: "Fokus pada pengembangan software berbasis proyek nyata."
                        },
                        {
                            title: "SMP Ma’had Bina Tahfidz (2020 – 2023)",
                            desc: "Mendalami ilmu agama dan membangun kedisiplinan tinggi."
                        },
                        {
                            title: "SDIT Asy-Syafi’i (2014 – 2020)",
                            desc: "Berprestasi akademik dan aktif kegiatan teknologi dasar."
                        }
                    ].map((edu, i) => (
                        <div key={i} className="bg-[#1a1a1a] rounded-lg p-6 shadow-md border border-zinc-700">
                            <h3 className="text-xl font-semibold text-blue-500">{edu.title}</h3>
                            <p className="text-blue-300">{edu.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

                    {/* CERTIFICATIONS */}
                        <section className="py-20 px-6 md:px-20 bg-[#0f0f0f]" id="certifications">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12">Sertifikat</h2>
                <div className="grid md:grid-cols-2 gap-8">
                {[
                    {
                    title: "Belajar Dasar AI – Dicoding",
                    date: "2024",
                    img: "/assets/img/ai.png",
                    },
                    {
                    title: "Belajar Dasar Pemograman web – Dicoding",
                    date: "2024",
                    img: "/assets/img/web.png",
                    },
                    {
                    title: "Google I/O Extended 2025 (Bogor)",
                    date: "2024",
                    img: "/assets/img/gdg.png",
                    },
                ].map((cert, i) => (
                    <div
                    key={i}
                    className="bg-[#1a1a1a] p-4 rounded-xl border border-zinc-700 shadow-md hover:shadow-lg transition "
                    >
                    <div className="relative w-full h-64 rounded-md overflow-hidden mb-4">
                        <Image
                        src={cert.img}
                        alt={cert.title}
                        fill
                        style={{ objectFit: "contain" }}
                        className="rounded-md"
                        priority
                        />
                    </div>
                    <div className="text-center">
                        <h3 className="text-lg font-semibold text-blue-500">{cert.title}</h3>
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
                <div className="bg-[#222] rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
                    <div className="flex items-center gap-3">
                        <Phone className="text-blue-500" />
                        <div className="text-lg text-zinc-300">
                            0895-0114-2147
                        </div>
                    </div>
                </div>
                <div className="bg-[#222] rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
                    <div className="flex items-center gap-3">
                        <Mail className="text-blue-500" />
                        <div className="text-lg text-zinc-300">
                            idris.prodev@gmail.com
                        </div>
                    </div>
                </div>
                <div className="bg-[#222] rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
                    <div className="flex items-center gap-3">
                        <MapPin className="text-blue-500" />
                        <div className="text-lg text-zinc-300">
                            Jakarta, Indonesia
                        </div>
                    </div>
                </div>
                <div className="bg-[#222] rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
                    <div className="flex items-center gap-3">
                        <Globe className="text-blue-500" />
                        <div className="text-lg text-zinc-300">
                            http://linkedin.com/in/idris-96033b344/
                        </div>
                    </div>
                </div>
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
