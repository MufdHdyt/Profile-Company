import Image from "next/image";
import { siteConfig } from "@/config/site";

export default function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-10">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full self-start border border-rose-200">
            {about.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            {about.title}
          </h2>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Story & 3 Strengths Cards */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex flex-col gap-2.5">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800">
                {about.storyTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {about.storyParagraph}
              </p>
            </div>

            {/* 3 Distinct Strengths Cards (Kotak rapi dengan corner 12px) */}
            <div className="flex flex-col gap-3">
              {about.strengths.map((item) => {
                const iconBg =
                  item.color === "primary"
                    ? "bg-rose-50 text-rose-600 border-rose-200"
                    : item.color === "secondary"
                    ? "bg-purple-50 text-purple-600 border-purple-200"
                    : "bg-blue-50 text-blue-600 border-blue-200";

                return (
                  <div
                    key={item.id}
                    className="tech-card p-4 flex items-start gap-3.5"
                  >
                    {/* Icon container: kotak presisi dengan corner 8px */}
                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 border ${iconBg}`}
                    >
                      <span className="material-symbols-outlined text-[22px]">
                        {item.icon}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-sm sm:text-base font-bold text-slate-900">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Store Showcase Photo & Segmented Metric Panel */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="relative w-full h-[360px] sm:h-[400px] rounded-2xl overflow-hidden p-2 bg-slate-100 border border-slate-200 shadow-md group">
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-900">
                <Image
                  src={about.image}
                  alt={about.storeLocation}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                {/* Store Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center">
                      <span className="material-symbols-outlined text-rose-300 text-[22px]">
                        storefront
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold">{about.storeName}</h4>
                      <p className="text-xs text-slate-300">
                        {about.storeLocation}
                      </p>
                    </div>
                  </div>
                  {/* Status chip with rounded-full */}
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full font-bold text-xs uppercase tracking-wider text-white border border-white/30">
                    Open Daily
                  </span>
                </div>
              </div>
            </div>

            {/* Segmented Metric Panel: Kotak panel instrumen (Clean divide-x) */}
            <div className="grid grid-cols-3 divide-x divide-slate-200 bg-white border border-slate-200 rounded-xl shadow-sm p-4">
              {about.counters.map((counter, idx) => (
                <div key={idx} className="flex flex-col items-center text-center px-2">
                  <span className={`text-xl sm:text-2xl font-black ${counter.color}`}>
                    {counter.value}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500 uppercase mt-1">
                    {counter.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
