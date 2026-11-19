import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 text-slate-300 pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-800">
        {/* Brand & Overview */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white px-3.5 py-2 rounded-xl inline-flex items-center gap-2.5 shadow-sm">
              <Image
                src="/images/bclub-logo.png"
                alt={`${siteConfig.name} Logo`}
                width={48}
                height={48}
                className="h-9 w-auto object-contain"
              />
              <span className="font-black text-xl tracking-tight text-slate-900">
                CLUB
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            {siteConfig.description}
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            <span className="text-[11px] uppercase font-bold text-rose-400 bg-rose-950/60 px-2.5 py-1 rounded-full border border-rose-900/50">
              Terdaftar Kemenperin
            </span>
            <span className="text-[11px] uppercase font-bold text-purple-400 bg-purple-950/60 px-2.5 py-1 rounded-full border border-purple-900/50">
              Apple & Android Certified
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <h4 className="text-sm font-black uppercase tracking-wider text-white">
            Navigasi
          </h4>
          <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-400">
            <li>
              <Link href="#home" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="#about" className="hover:text-white transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link href="#news" className="hover:text-white transition-colors">
                News
              </Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services Links */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h4 className="text-sm font-black uppercase tracking-wider text-white">
            Layanan Kami
          </h4>
          <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-400">
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                Retail Flagship & Aksesoris
              </Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                Express Repair 30 Menit
              </Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                Trade-In Plus (Tukar Tambah)
              </Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                BClub Total Gadget Care
              </Link>
            </li>
            <li>
              <Link href="#services" className="hover:text-white transition-colors">
                B2B & Pengadaan Korporat
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Snippet */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h4 className="text-sm font-black uppercase tracking-wider text-white">
            Kantor & Gerai
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            {siteConfig.contact.address}
          </p>
          <div className="flex flex-col gap-1 text-xs text-slate-300 pt-1">
            <p>
              <strong className="text-white">WA:</strong> {siteConfig.contact.whatsapp}
            </p>
            <p>
              <strong className="text-white">Email:</strong> {siteConfig.contact.email}
            </p>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-[1280px] mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {siteConfig.name}. Seluruh Hak Cipta Dilindungi Undang-Undang.</p>
        <div className="flex items-center gap-6">
          <Link href="#home" className="hover:text-slate-300 transition-colors">
            Kebijakan Privasi
          </Link>
          <Link href="#home" className="hover:text-slate-300 transition-colors">
            Syarat & Ketentuan
          </Link>
          <Link href="/login" className="hover:text-rose-400 transition-colors font-bold">
            Portal Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
