"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.user) {
          setUser(data.user);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="h-20 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 ml-4 sm:ml-10 md:ml-16 group focus:outline-none rounded-lg">
          <div className="flex items-center gap-2">
            <Image
              src="/images/bclub-logo.png"
              alt={`${siteConfig.name} Logo`}
              width={40}
              height={40}
              priority
              className="h-8 sm:h-9 w-auto object-contain transition-transform group-hover:scale-105 duration-200"
            />
            <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-primary transition-colors">
              CLUB
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/80">
          <Link
            href="#home"
            className="px-4 py-2 rounded-lg font-semibold text-sm text-slate-600 hover:text-primary hover:bg-white transition-all focus:outline-none"
          >
            Home
          </Link>
          <Link
            href="#about"
            className="px-4 py-2 rounded-lg font-semibold text-sm text-slate-600 hover:text-primary hover:bg-white transition-all focus:outline-none"
          >
            About
          </Link>
          <Link
            href="#services"
            className="px-4 py-2 rounded-lg font-semibold text-sm text-slate-600 hover:text-primary hover:bg-white transition-all focus:outline-none"
          >
            Services
          </Link>
          <Link
            href="#news"
            className="px-4 py-2 rounded-lg font-semibold text-sm text-slate-600 hover:text-primary hover:bg-white transition-all focus:outline-none"
          >
            News
          </Link>
          <Link
            href="#contact"
            className="px-4 py-2 rounded-lg font-semibold text-sm text-slate-600 hover:text-primary hover:bg-white transition-all focus:outline-none"
          >
            Contact
          </Link>
        </nav>

        {/* Actions Cluster */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2">
              {/* Link Booking & Pesanan untuk semua user yang login */}
              <Link
                href="/booking"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-slate-100"
              >
                <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                Booking
              </Link>
              <Link
                href="/my-orders"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-slate-100"
              >
                <span className="material-symbols-outlined text-[16px]">receipt_long</span>
                Pesanan Saya
              </Link>
              {user.role === "admin" ? (
                <Link
                  href="/dashboard"
                  className="tech-btn-primary inline-flex items-center justify-center gap-2 text-sm px-4 py-2"
                >
                  <span className="material-symbols-outlined text-[18px]">dashboard</span>
                  <span>Dashboard</span>
                </Link>
              ) : (
                <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>{user.name}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/booking"
                className="hidden sm:inline-flex items-center gap-1.5 tech-btn-secondary text-sm px-4 py-2"
              >
                <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                Booking
              </Link>
              <Link
                href="/login"
                className="tech-btn-primary inline-flex items-center justify-center gap-2 text-sm px-5 py-2.5"
              >
                <span className="material-symbols-outlined text-[18px]">lock</span>
                <span>Login</span>
              </Link>
            </div>
          )}

          {/* Mobile Menu Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl text-slate-700 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Buka menu navigasi"
            aria-expanded={mobileMenuOpen}
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Accessible Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pb-5 pt-2">
          <div className="bg-white border border-slate-200 rounded-2xl p-3 shadow-lg flex flex-col gap-1.5">
            <Link
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-700 hover:text-primary hover:bg-slate-50 transition-colors"
            >
              Home
            </Link>
            <Link
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              About
            </Link>
            <Link
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Services
            </Link>
            <Link
              href="#news"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              News
            </Link>
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Contact
            </Link>
            {user?.role === "admin" && (
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-bold text-sm text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors"
              >
                Dashboard Admin
              </Link>
            )}
            {user && (
              <>
                <Link
                  href="/booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-sm text-primary bg-rose-50 hover:bg-rose-100 transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                  Booking Layanan
                </Link>
                <Link
                  href="/my-orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px]">receipt_long</span>
                  Pesanan Saya
                </Link>
              </>
            )}
            {!user && (
              <Link
                href="/booking"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-bold text-sm text-primary bg-rose-50 hover:bg-rose-100 transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                Booking Layanan
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
