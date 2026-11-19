"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

const SERVICES = [
  { label: "Ganti Baterai", price: "Mulai Rp 350.000", icon: "battery_charging_full" },
  { label: "Ganti Layar", price: "Mulai Rp 750.000", icon: "phone_android" },
  { label: "Servis Berkala", price: "Mulai Rp 150.000", icon: "build_circle" },
  { label: "Perbaikan Kamera", price: "Mulai Rp 500.000", icon: "camera_alt" },
  { label: "Perbaikan Charging Port", price: "Mulai Rp 300.000", icon: "electric_bolt" },
  { label: "Pembelian Unit Baru", price: "Harga Sesuai Unit", icon: "storefront" },
  { label: "Trade-In / Tukar Tambah", price: "Estimasi di Gerai", icon: "swap_horiz" },
  { label: "Konsultasi Gratis", price: "Gratis", icon: "support_agent" },
];

const BRANDS = ["Apple", "Samsung", "Xiaomi", "OPPO", "Vivo", "Realme", "OnePlus", "Sony", "Lainnya"];

interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function BookingPage() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  // Form state
  const [serviceType, setServiceType] = useState("");
  const [deviceBrand, setDeviceBrand] = useState("");
  const [deviceModel, setDeviceModel] = useState("");
  const [complaint, setComplaint] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Tanggal minimum: besok
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.user) setUser(d.user);
      })
      .catch(() => {})
      .finally(() => setCheckingSession(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/login?redirect=/booking");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_type: serviceType,
          device_brand: deviceBrand,
          device_model: deviceModel,
          complaint,
          booking_date: bookingDate,
          whatsapp,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Gagal membuat pesanan. Silakan coba lagi.");
        setLoading(false);
        return;
      }

      // Redirect ke halaman pembayaran
      router.push(`/payment/${data.order.id}`);
    } catch {
      setErrorMsg("Terjadi gangguan koneksi. Silakan coba lagi.");
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-500 font-medium">Memeriksa sesi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Nav Mini */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-1.5 group">
            <Image src="/images/bclub-logo.png" alt={siteConfig.name} width={36} height={36} className="h-8 w-auto object-contain" />
            <span className="font-black text-xl tracking-tight text-slate-900 group-hover:text-primary transition-colors">CLUB</span>
          </Link>
          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {user.name}
              </div>
            ) : (
              <Link href="/login?redirect=/booking" className="tech-btn-primary text-sm px-4 py-2 inline-flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">lock</span>
                Login untuk Booking
              </Link>
            )}
            <Link href="/my-orders" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[16px]">receipt_long</span>
              Pesanan Saya
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        {/* Page Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold px-3 py-1.5 rounded-full mb-3">
            <span className="material-symbols-outlined text-[14px]">calendar_month</span>
            Booking & Pemesanan
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">
            Jadwalkan Layanan <span className="text-primary">BClub</span>
          </h1>
          <p className="text-slate-500 text-sm max-w-xl">
            Isi form di bawah untuk memesan layanan servis atau pembelian smartphone. Tim BClub akan mengkonfirmasi pesanan Anda dalam 1×24 jam.
          </p>
        </div>

        {/* Login Warning */}
        {!user && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
            <span className="material-symbols-outlined text-[22px] text-amber-500 shrink-0 mt-0.5">info</span>
            <div>
              <p className="text-sm font-bold text-amber-800">Anda belum login</p>
              <p className="text-xs text-amber-700 mt-0.5">
                Form bisa diisi, namun Anda perlu{" "}
                <Link href="/login?redirect=/booking" className="underline font-bold">login terlebih dahulu</Link>{" "}
                untuk mengirim pesanan dan melacak statusnya.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Kolom Kiri */}
          <div className="flex flex-col gap-5">
            {/* Pilih Layanan */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <h2 className="font-black text-slate-900 text-sm mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary">build</span>
                Pilih Jenis Layanan
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {SERVICES.map((svc) => (
                  <button
                    key={svc.label}
                    type="button"
                    onClick={() => setServiceType(svc.label)}
                    className={`p-3 rounded-xl border-2 text-left transition-all duration-150 group ${
                      serviceType === svc.label
                        ? "border-primary bg-rose-50 shadow-sm"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <span className={`material-symbols-outlined text-[20px] block mb-1 ${serviceType === svc.label ? "text-primary" : "text-slate-400"}`}>
                      {svc.icon}
                    </span>
                    <span className={`text-[11px] font-bold block leading-tight ${serviceType === svc.label ? "text-primary" : "text-slate-700"}`}>
                      {svc.label}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium mt-0.5 block">{svc.price}</span>
                  </button>
                ))}
              </div>
              {!serviceType && (
                <p className="text-[11px] text-slate-400 mt-3 text-center">Pilih salah satu layanan di atas</p>
              )}
            </div>

            {/* Merek & Model */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
              <h2 className="font-black text-slate-900 text-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary">phone_android</span>
                Informasi Perangkat
              </h2>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Merek Smartphone</label>
                <select
                  required
                  value={deviceBrand}
                  onChange={(e) => setDeviceBrand(e.target.value)}
                  className="tech-input w-full px-3.5 py-2.5 text-sm"
                >
                  <option value="">— Pilih Merek —</option>
                  {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Model / Tipe</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: iPhone 15 Pro, Galaxy S24 Ultra"
                  value={deviceModel}
                  onChange={(e) => setDeviceModel(e.target.value)}
                  className="tech-input w-full px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Kolom Kanan */}
          <div className="flex flex-col gap-5">
            {/* Detail Keluhan */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
              <h2 className="font-black text-slate-900 text-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary">description</span>
                Detail & Jadwal
              </h2>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Keluhan / Deskripsi Kebutuhan
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Jelaskan masalah atau kebutuhan Anda secara singkat. Contoh: Layar retak di bagian kiri, baterai drop cepat..."
                  value={complaint}
                  onChange={(e) => setComplaint(e.target.value)}
                  maxLength={500}
                  className="tech-input w-full px-3.5 py-2.5 text-sm resize-none"
                />
                <p className="text-[11px] text-slate-400 text-right">{complaint.length}/500</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Tanggal Booking</label>
                <input
                  type="date"
                  required
                  min={minDate}
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="tech-input w-full px-3.5 py-2.5 text-sm"
                />
                <p className="text-[11px] text-slate-400">Gerai buka Senin–Minggu, 10.00–21.00 WIB</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Nomor WhatsApp</label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: 08123456789"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="tech-input w-full px-3.5 py-2.5 text-sm"
                />
                <p className="text-[11px] text-slate-400">Untuk konfirmasi dari tim BClub</p>
              </div>
            </div>

            {/* Summary box */}
            <div className="bg-slate-900 text-white rounded-2xl p-5">
              <h3 className="font-black text-sm mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-rose-400">receipt</span>
                Ringkasan Pesanan
              </h3>
              <div className="flex flex-col gap-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Layanan</span>
                  <span className="font-bold">{serviceType || "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Perangkat</span>
                  <span className="font-bold">{deviceBrand && deviceModel ? `${deviceBrand} ${deviceModel}` : "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Tanggal</span>
                  <span className="font-bold">
                    {bookingDate ? new Date(bookingDate).toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "—"}
                  </span>
                </div>
                <div className="border-t border-slate-700 my-1" />
                <div className="flex justify-between">
                  <span className="text-slate-400">Est. Biaya</span>
                  <span className="font-black text-rose-400">
                    {serviceType ? (SERVICES.find((s) => s.label === serviceType)?.price ?? "—") : "—"}
                  </span>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 mt-3">Harga estimasi, biaya final dikonfirmasi teknisi setelah diagnosa</p>
            </div>

            {/* Error */}
            {errorMsg && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs font-medium text-rose-700 flex items-start gap-2">
                <span className="material-symbols-outlined text-[16px] shrink-0">error</span>
                {errorMsg}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !serviceType}
              className="tech-btn-primary w-full py-3.5 text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Memproses Pesanan...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  {user ? "Kirim Pesanan & Lanjut Bayar" : "Login & Lanjutkan"}
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
