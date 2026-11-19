"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";

interface Order {
  id: string;
  service_type: string;
  device_brand: string;
  device_model: string;
  complaint: string;
  booking_date: string;
  whatsapp: string;
  estimated_price: number;
  status: string;
  admin_note: string;
  created_at: string;
}

interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

const STATUS_MAP: Record<string, { label: string; color: string; icon: string; bg: string }> = {
  menunggu_konfirmasi: { label: "Menunggu Konfirmasi", color: "text-amber-700", icon: "schedule", bg: "bg-amber-50 border-amber-200" },
  dikonfirmasi: { label: "Dikonfirmasi", color: "text-blue-700", icon: "verified", bg: "bg-blue-50 border-blue-200" },
  dalam_proses: { label: "Dalam Proses", color: "text-purple-700", icon: "build_circle", bg: "bg-purple-50 border-purple-200" },
  selesai: { label: "Selesai", color: "text-emerald-700", icon: "check_circle", bg: "bg-emerald-50 border-emerald-200" },
  dibatalkan: { label: "Dibatalkan", color: "text-slate-600", icon: "cancel", bg: "bg-slate-100 border-slate-200" },
};

export default function MyOrdersPage() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Cek session dulu
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.user) {
          setUser(d.user);
          // Ambil orders
          return fetch("/api/orders");
        } else {
          router.push("/login?redirect=/my-orders");
          return null;
        }
      })
      .then((r) => r?.json())
      .then((d) => {
        if (d?.success) {
          setOrders(d.orders || []);
        } else if (d) {
          setError(d.error || "Gagal mengambil pesanan.");
        }
      })
      .catch(() => setError("Terjadi gangguan koneksi."))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-500 font-medium">Memuat pesanan Anda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Nav */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1.5 group">
            <Image src="/images/bclub-logo.png" alt={siteConfig.name} width={36} height={36} className="h-8 w-auto object-contain" />
            <span className="font-black text-xl tracking-tight text-slate-900 group-hover:text-primary transition-colors">CLUB</span>
          </Link>
          <div className="flex items-center gap-3">
            {user && (
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {user.name}
              </div>
            )}
            <Link href="/booking" className="tech-btn-primary text-sm px-4 py-2 inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">add_circle</span>
              Booking Baru
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold px-3 py-1.5 rounded-full mb-3">
            <span className="material-symbols-outlined text-[14px]">receipt_long</span>
            Riwayat Pesanan
          </div>
          <h1 className="text-3xl font-black text-slate-900">Pesanan Saya</h1>
          {user && <p className="text-sm text-slate-500 mt-1">Akun: <strong>{user.email}</strong></p>}
        </div>

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-sm text-rose-700 mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">error</span>
            {error}
          </div>
        )}

        {/* Empty State */}
        {orders.length === 0 && !error && (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl">
            <span className="material-symbols-outlined text-[56px] text-slate-200 block mb-4">receipt_long</span>
            <h3 className="font-black text-slate-700 text-lg mb-2">Belum ada pesanan</h3>
            <p className="text-sm text-slate-400 mb-6">Buat booking pertama Anda dan nikmati layanan profesional BClub</p>
            <Link href="/booking" className="tech-btn-primary inline-flex items-center gap-2 text-sm px-6 py-3">
              <span className="material-symbols-outlined text-[18px]">calendar_month</span>
              Booking Sekarang
            </Link>
          </div>
        )}

        {/* Orders List */}
        {orders.length > 0 && (
          <div className="flex flex-col gap-4">
            {orders.map((order) => {
              const statusInfo = STATUS_MAP[order.status] ?? STATUS_MAP.menunggu_konfirmasi;
              const bookingFormatted = new Date(order.booking_date).toLocaleDateString("id-ID", {
                weekday: "short", day: "numeric", month: "short", year: "numeric",
              });
              const createdFormatted = new Date(order.created_at).toLocaleString("id-ID", {
                day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
              });

              return (
                <div key={order.id} className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col gap-1 flex-1">
                      {/* Status Badge + Service */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-full border ${statusInfo.bg} ${statusInfo.color}`}>
                          <span className="material-symbols-outlined text-[12px]">{statusInfo.icon}</span>
                          {statusInfo.label}
                        </span>
                        <span className="text-xs text-slate-400">{createdFormatted}</span>
                      </div>

                      <h3 className="font-black text-slate-900 text-base mt-1">{order.service_type}</h3>
                      <p className="text-sm text-slate-600">{order.device_brand} {order.device_model}</p>
                      <div className="flex items-center gap-4 mt-1 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[13px]">calendar_today</span>
                          Booking: {bookingFormatted}
                        </span>
                        {order.estimated_price > 0 && (
                          <span className="flex items-center gap-1 font-bold text-primary">
                            <span className="material-symbols-outlined text-[13px]">payments</span>
                            Rp {order.estimated_price.toLocaleString("id-ID")}
                          </span>
                        )}
                      </div>

                      {order.admin_note && (
                        <div className="mt-2 p-2.5 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-800">
                          <strong>Catatan Admin:</strong> {order.admin_note}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 shrink-0">
                      <Link
                        href={`/payment/${order.id}`}
                        className="tech-btn-primary text-xs px-4 py-2 inline-flex items-center justify-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-[14px]">visibility</span>
                        Detail & QRIS
                      </Link>
                      {order.status !== "selesai" && order.status !== "dibatalkan" && (
                        <a
                          href={`https://wa.me/${siteConfig.contact.whatsappClean}?text=${encodeURIComponent(`Halo BClub, saya ingin menanyakan pesanan ID: ${order.id}`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tech-btn-secondary text-xs px-4 py-2 inline-flex items-center justify-center gap-1.5"
                        >
                          <span className="material-symbols-outlined text-[14px]">chat</span>
                          Chat Admin
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
