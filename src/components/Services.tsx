import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Services() {
  const { services } = siteConfig;

  return (
    <section id="services" className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full self-start border border-rose-200">
              Solusi Terintegrasi
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              Layanan Lengkap BClub
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Didukung standardisasi operasional ketat untuk menjamin keamanan perangkat, kenyamanan bertransaksi, dan kehandalan teknis kelas wahid.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="px-3.5 py-1.5 bg-white rounded-lg text-slate-700 font-bold text-xs uppercase tracking-wider border border-slate-200 shadow-sm">
              6 Layanan Utama
            </span>
          </div>
        </div>

        {/* 6-Grid Cards (Struktur Kotak Presisi Berpadu Aksen Badge Corner) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => {
            const isSecondary = service.badgeColor === "secondary";
            const iconBg =
              service.badgeColor === "primary"
                ? "bg-rose-50 text-rose-600 border-rose-200"
                : isSecondary
                ? "bg-purple-50 text-purple-600 border-purple-200"
                : "bg-blue-50 text-blue-600 border-blue-200";

            const badgeBg =
              service.badgeColor === "primary"
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : isSecondary
                ? "bg-purple-50 text-purple-700 border-purple-200"
                : "bg-slate-100 text-slate-700 border-slate-200";

            return (
              <div
                key={service.id}
                className="tech-card p-6 flex flex-col justify-between group"
              >
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between">
                    {/* Icon container: kotak presisi dengan corner 10px */}
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-105 duration-200 ${iconBg}`}>
                      <span className="material-symbols-outlined text-[24px]">
                        {service.icon}
                      </span>
                    </div>
                    {/* Status badge: pill rounded-full yang pas */}
                    <span className={`text-[11px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full border ${badgeBg}`}>
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                  {/* Warranty: label kotak rapi */}
                  <span className="text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-md">
                    {service.warranty}
                  </span>
                  <Link
                    href={`#contact?service=${service.id}`}
                    className={`font-bold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform ${
                      isSecondary ? "text-purple-600 hover:text-purple-700" : "text-rose-600 hover:text-rose-700"
                    }`}
                  >
                    <span>{service.actionText}</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
