import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="w-full pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50"
    >
      {/* Ambient Subtle Highlights */}
      <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-rose-500/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Copy, CTAs, Stats */}
        <div className="lg:col-span-7 flex flex-col gap-6 z-10">
          {/* Tag Badge (Pill rounded-full for status chip) */}
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 bg-rose-50 border border-rose-200 rounded-full text-rose-700">
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
            <span className="font-extrabold text-xs uppercase tracking-wider">
              {siteConfig.badge}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
            {siteConfig.hero.titlePrefix}
            <span className="text-rose-600 relative inline-block">
              {siteConfig.hero.titleHighlight}
            </span>
            {siteConfig.hero.titleSuffix}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
            {siteConfig.hero.description}
          </p>

          {/* CTAs (Clean ergonomic rounded-xl, not bubbly pill) */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="#services"
              className="tech-btn-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base"
            >
              <span>Jelajahi Produk & Layanan</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
            <Link
              href="#contact"
              className="tech-btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base"
            >
              <span className="material-symbols-outlined text-[18px] text-purple-600">build</span>
              <span>Konsultasi & Servis</span>
            </Link>
          </div>

          {/* Stats Matrix: Kotak Presisi (Structured rectangular tiles with neat 8px-10px corners) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            {siteConfig.stats.map((stat, idx) => (
              <div
                key={idx}
                className="tech-stat-box p-3.5 flex flex-col justify-center"
              >
                <div className="flex items-center gap-1">
                  <span
                    className={`text-2xl sm:text-3xl font-black ${
                      stat.highlight
                        ? "text-purple-600"
                        : "text-slate-900"
                    }`}
                  >
                    {stat.value}
                  </span>
                  {stat.star && (
                    <span
                      className="material-symbols-outlined text-amber-500 text-[18px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Visual Showcase (Structured rectangular frame with 18px corners) */}
        <div className="lg:col-span-5 relative flex items-center justify-center mt-6 lg:mt-0">
          <div className="relative w-full aspect-square max-w-[460px] rounded-2xl bg-white p-2.5 border border-slate-200 shadow-md">
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-950 group">
              <Image
                src={siteConfig.hero.image}
                alt={`${siteConfig.name} - ${siteConfig.hero.productName}`}
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

              {/* Bottom HUD Bar Inside Frame */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-rose-300">
                    {siteConfig.hero.productSeries}
                  </p>
                  <h3 className="text-sm sm:text-base font-bold">
                    {siteConfig.hero.productName}
                  </h3>
                </div>
                {/* Status chip with corner-rounded pill */}
                <span className="px-3 py-1 bg-rose-600 text-white text-xs font-bold rounded-full">
                  {siteConfig.hero.productStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Floating Badges with rounded-xl */}
          <div className="absolute -top-3 -left-2 sm:-left-3 bg-white text-slate-900 p-3 rounded-xl border border-slate-200 shadow-md flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">verified</span>
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase text-slate-900">Flagship Ready</p>
              <p className="text-[11px] text-slate-500">Kirim Hari Ini</p>
            </div>
          </div>

          <div className="absolute -bottom-3 -right-2 sm:-right-3 bg-white text-slate-900 p-3 rounded-xl border border-slate-200 shadow-md flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">autorenew</span>
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase text-slate-900">Garansi Ganti Baru</p>
              <p className="text-[11px] text-slate-500">14 Hari Bebas Cemas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
