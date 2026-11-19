"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface DisplayNews {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

export default function News() {
  const [articles, setArticles] = useState<DisplayNews[]>([]);

  useEffect(() => {
    async function loadNews() {
      try {
        const res = await fetch("/api/admin/news?status=published");
        const data = await res.json();
        if (data.success && data.news && data.news.length > 0) {
          const mapped = data.news.slice(0, 3).map((item: { id: string; title: string; slug: string; excerpt: string; thumbnail_path: string; created_at: string }, idx: number) => ({
            id: item.id,
            title: item.title,
            slug: item.slug,
            excerpt: item.excerpt,
            image: item.thumbnail_path || "/images/news-1.svg",
            date: new Date(item.created_at).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            }),
            category: idx === 0 ? "Tips & Trik" : idx === 1 ? "Ulasan Gadget" : "Wawasan Lab",
          }));
          setArticles(mapped);
          return;
        }
      } catch (err) {
        console.warn("Gagal mengambil berita database, menggunakan konfigurasi lokal:", err);
      }

      // Fallback ke siteConfig
      setArticles(
        siteConfig.news.map((n) => ({
          id: n.id,
          title: n.title,
          slug: n.slug,
          excerpt: n.excerpt,
          image: n.image,
          date: n.date,
          category: n.category,
        }))
      );
    }

    loadNews();
  }, []);

  return (
    <section id="news" className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-2 mb-10">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            Kabar & Wawasan Teknologi
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Update Terkini Dunia Gadget
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
            Edukasi praktis, telaah komparasi mendalam, dan berita resmi terkini dari database laboratorium BClub.
          </p>
        </div>

        {/* 3 Columns of Article Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {articles.map((article, idx) => {
            const badgeBg =
              idx === 0
                ? "bg-rose-600 text-white"
                : idx === 1
                ? "bg-purple-600 text-white"
                : "bg-slate-800 text-white";

            return (
              <article
                key={article.id}
                className="tech-card overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative w-full h-48 bg-slate-100 overflow-hidden border-b border-slate-200">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  {/* Category chip: pill rounded-full */}
                  <div
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${badgeBg}`}
                  >
                    {article.category}
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between gap-3.5">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-slate-400">
                      {article.date}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-rose-600 transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    href={`#news`}
                    className="text-xs sm:text-sm font-bold text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform pt-1"
                  >
                    <span>Baca Selengkapnya</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Centered Button */}
        <div className="flex justify-center mt-10">
          <Link
            href="#news"
            className="tech-btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3 text-sm"
          >
            <span>Jelajahi Semua Berita & Panduan</span>
            <span className="material-symbols-outlined text-[18px]">explore</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
