"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

interface Order {
  id: string;
  user_name: string;
  user_email: string;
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

const STATUS_MAP: Record<string, { label: string; color: string; icon: string }> = {
  menunggu_konfirmasi: { label: "Menunggu Konfirmasi", color: "text-amber-700 bg-amber-50 border-amber-200", icon: "schedule" },
  dikonfirmasi: { label: "Dikonfirmasi Admin", color: "text-blue-700 bg-blue-50 border-blue-200", icon: "verified" },
  dalam_proses: { label: "Sedang Diproses", color: "text-purple-700 bg-purple-50 border-purple-200", icon: "build_circle" },
  selesai: { label: "Selesai ✓", color: "text-emerald-700 bg-emerald-50 border-emerald-200", icon: "check_circle" },
  dibatalkan: { label: "Dibatalkan", color: "text-slate-600 bg-slate-100 border-slate-200", icon: "cancel" },
};

export default function PaymentPage() {
  const { orderId } = useParams() as { orderId: string };
  const router = useRouter();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const fetchOrder = useCallback(async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (data.success && data.orders) {
        const found = data.orders.find((o: Order) => o.id === orderId);
        if (found) {
          setOrder(found);
        } else {
          setError("Pesanan tidak ditemukan atau bukan milik Anda.");
        }
      } else {
        setError("Gagal mengambil data pesanan.");
      }
    } catch {
      setError("Terjadi gangguan koneksi.");
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    fetchOrder();
    // Poll status setiap 30 detik
    const interval = setInterval(fetchOrder, 30000);
    return () => clearInterval(interval);
  }, [fetchOrder]);

  const copyOrderId = () => {
    navigator.clipboard.writeText(orderId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-500 font-medium">Memuat data pesanan...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="text-center max-w-sm">
          <span className="material-symbols-outlined text-[48px] text-slate-300 mb-4 block">error</span>
          <h2 className="text-lg font-black text-slate-800 mb-2">Pesanan Tidak Ditemukan</h2>
          <p className="text-sm text-slate-500 mb-6">{error || "ID pesanan tidak valid."}</p>
          <div className="flex gap-3 justify-center">
            <Link href="/booking" className="tech-btn-primary text-sm px-4 py-2">Booking Baru</Link>
            <Link href="/my-orders" className="tech-btn-secondary text-sm px-4 py-2">Pesanan Saya</Link>
          </div>
        </div>
      </div>
    );
  }

  const statusInfo = STATUS_MAP[order.status] ?? STATUS_MAP.menunggu_konfirmasi;
  const bookingFormatted = new Date(order.booking_date).toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
  const createdFormatted = new Date(order.created_at).toLocaleString("id-ID", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  });

  const waNumber = siteConfig.contact.whatsappClean;
  const waMessage = encodeURIComponent(
    `Halo BClub, saya ingin konfirmasi pesanan:\nID: ${orderId}\nLayanan: ${order.service_type}\nPerangkat: ${order.device_brand} ${order.device_model}\nTanggal Booking: ${bookingFormatted}\n\nMohon dikonfirmasi. Terima kasih!`
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Nav Mini */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1.5 group">
            <Image src="/images/bclub-logo.png" alt={siteConfig.name} width={36} height={36} className="h-8 w-auto object-contain" />
            <span className="font-black text-xl tracking-tight text-slate-900 group-hover:text-primary transition-colors">CLUB</span>
          </Link>
          <Link href="/my-orders" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[16px]">receipt_long</span>
            Pesanan Saya
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-10">
        {/* Success Banner */}
        {order.status === "menunggu_konfirmasi" && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-6 flex items-start gap-4">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px] text-emerald-600">check_circle</span>
            </div>
            <div>
              <h2 className="font-black text-emerald-800 text-sm">Pesanan Berhasil Dibuat!</h2>
              <p className="text-xs text-emerald-700 mt-1">
                Tim BClub akan mengkonfirmasi pesanan Anda dalam <strong>1×24 jam</strong> melalui WhatsApp <strong>{order.whatsapp}</strong>.
              </p>
            </div>
          </div>
        )}

        {/* Dikonfirmasi Banner */}
        {order.status === "dikonfirmasi" && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-6 flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px] text-blue-600">verified</span>
            </div>
            <div>
              <h2 className="font-black text-blue-800 text-sm">Pesanan Dikonfirmasi! 🎉</h2>
              <p className="text-xs text-blue-700 mt-1">
                Selamat, pembayaran Anda telah dikonfirmasi! Silakan tunggu informasi selanjutnya dari admin melalui WhatsApp.
              </p>
              {order.admin_note && (
                <div className="mt-2 p-2.5 bg-blue-100 rounded-lg text-xs text-blue-800 font-medium">
                  <strong>Catatan Admin:</strong> {order.admin_note}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Selesai Banner */}
        {order.status === "selesai" && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-6 flex items-start gap-4">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px] text-emerald-600">task_alt</span>
            </div>
            <div>
              <h2 className="font-black text-emerald-800 text-sm">Layanan Selesai! Terima kasih telah mempercayai BClub. ✓</h2>
              {order.admin_note && (
                <p className="text-xs text-emerald-700 mt-1"><strong>Catatan:</strong> {order.admin_note}</p>
              )}
            </div>
          </div>
        )}

        {/* Order Detail Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="bg-slate-900 text-white p-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-slate-400 font-medium mb-1">Nomor Pesanan</p>
              <div className="flex items-center gap-2">
                <code className="text-sm font-black tracking-wide text-rose-400">{orderId.toUpperCase().slice(0, 16)}</code>
                <button
                  onClick={copyOrderId}
                  className="p-1 rounded hover:bg-slate-700 transition-colors"
                  title="Salin ID Pesanan"
                >
                  <span className="material-symbols-outlined text-[16px] text-slate-400">
                    {copied ? "check" : "content_copy"}
                  </span>
                </button>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Dibuat: {createdFormatted}</p>
            </div>
            <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1.5 rounded-full border ${statusInfo.color}`}>
              <span className="material-symbols-outlined text-[13px]">{statusInfo.icon}</span>
              {statusInfo.label}
            </span>
          </div>

          <div className="p-5 grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Layanan</p>
              <p className="font-bold text-slate-900">{order.service_type}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Perangkat</p>
              <p className="font-bold text-slate-900">{order.device_brand} {order.device_model}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Tanggal Booking</p>
              <p className="font-bold text-slate-900">{bookingFormatted}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">WhatsApp</p>
              <p className="font-bold text-slate-900">{order.whatsapp}</p>
            </div>
            <div className="col-span-2">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Keluhan / Deskripsi</p>
              <p className="text-slate-700 text-sm">{order.complaint}</p>
            </div>
            {order.estimated_price > 0 && (
              <div className="col-span-2 pt-3 border-t border-slate-100">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimasi Biaya</span>
                  <span className="text-lg font-black text-primary">
                    Rp {order.estimated_price.toLocaleString("id-ID")}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 text-right">*Biaya final dikonfirmasi teknisi setelah diagnosa</p>
              </div>
            )}
          </div>
        </div>

        {/* QRIS Section — hanya tampil jika belum selesai/dibatalkan */}
        {!["selesai", "dibatalkan"].includes(order.status) && (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-6">
            <div className="text-center mb-5">
              <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-full mb-3">
                <span className="material-symbols-outlined text-[14px]">qr_code_2</span>
                Pembayaran via QRIS
              </div>
              <h3 className="text-lg font-black text-slate-900">Scan untuk Membayar</h3>
              <p className="text-xs text-slate-500 mt-1">
                Gunakan aplikasi dompet digital atau m-banking (GoPay, OVO, Dana, BCA, dll.)
              </p>
            </div>

            <div className="flex justify-center mb-5">
              <div className="p-4 bg-white border-2 border-slate-200 rounded-2xl shadow-inner inline-block">
                <Image
                  src="/images/qris-bclub.svg"
                  alt="QRIS BClub - Scan untuk Pembayaran"
                  width={260}
                  height={286}
                  className="w-64 h-auto"
                  priority
                />
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600 space-y-2">
              <p className="font-black text-slate-800 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px] text-primary">info</span>
                Cara Membayar:
              </p>
              <ol className="list-decimal list-inside space-y-1 pl-1">
                <li>Buka aplikasi dompet digital atau m-banking Anda</li>
                <li>Pilih menu <strong>Scan QR / QRIS</strong></li>
                <li>Scan barcode di atas (kode berlabel <strong>BClub Kelapa Gading</strong>)</li>
                <li>Masukkan nominal sesuai estimasi biaya di atas</li>
                <li>Konfirmasi pembayaran dan simpan bukti transfer</li>
                <li>Admin akan mengkonfirmasi pesanan Anda dalam 1×24 jam</li>
              </ol>
            </div>
          </div>
        )}

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={`https://wa.me/${waNumber}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm py-3 rounded-xl transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            Hubungi via WhatsApp
          </a>
          <Link href="/my-orders" className="flex-1 tech-btn-secondary flex items-center justify-center gap-2 text-sm py-3">
            <span className="material-symbols-outlined text-[18px]">receipt_long</span>
            Lihat Semua Pesanan
          </Link>
          <Link href="/booking" className="flex-1 tech-btn-secondary flex items-center justify-center gap-2 text-sm py-3">
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            Booking Baru
          </Link>
        </div>
      </main>
    </div>
  );
}
