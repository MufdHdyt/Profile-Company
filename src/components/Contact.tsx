"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";

export default function Contact() {
  const { contact, facilities } = siteConfig;
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    device: "",
    service: "repair",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-10">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full self-start border border-rose-200">
            Akses Langsung
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Hubungi Kami & Kunjungi Gerai
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
            Konsultasikan keluhan smartphone Anda secara instan atau booking jadwal servis untuk menghindari antrean.
          </p>
        </div>

        {/* 2-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Contact Info Panel + Interactive Form */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Contact Detail Cards (Structured rectangular tiles with neat 10px corners) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="tech-card p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">location_on</span>
                </div>
                <div className="flex flex-col">
                  <h4 className="text-sm font-bold text-slate-900">Alamat Gerai Flagship</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {contact.address}
                  </p>
                </div>
              </div>

              <div className="tech-card p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">support_agent</span>
                </div>
                <div className="flex flex-col">
                  <h4 className="text-sm font-bold text-slate-900">WhatsApp CS 24/7</h4>
                  <a
                    href={`https://wa.me/${contact.whatsappClean}?text=Halo%20BClub%2C%20saya%20ingin%20konsultasi%20layanan%20smartphone`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-black text-rose-600 hover:text-rose-700 mt-0.5 inline-flex items-center gap-1"
                  >
                    <span>{contact.whatsapp}</span>
                    <span className="material-symbols-outlined text-[13px]">open_in_new</span>
                  </a>
                  <p className="text-[11px] text-slate-400">Respon rata-rata &lt; 5 menit</p>
                </div>
              </div>

              <div className="tech-card p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">mail</span>
                </div>
                <div className="flex flex-col">
                  <h4 className="text-sm font-bold text-slate-900">Surel Resmi</h4>
                  <p className="text-xs text-slate-600 mt-0.5">{contact.email}</p>
                  <p className="text-[11px] text-slate-400">{contact.emailB2b} (Kerjasama)</p>
                </div>
              </div>

              <div className="tech-card p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">schedule</span>
                </div>
                <div className="flex flex-col">
                  <h4 className="text-sm font-bold text-slate-900">Jam Operasional</h4>
                  <p className="text-xs font-semibold text-slate-700 mt-0.5">
                    {contact.hours}
                  </p>
                  <span className="text-[11px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full self-start mt-1 border border-rose-200">
                    {contact.hoursNote}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Booking & Consultation Form (Clean structured panel with 12px corners) */}
            <div className="bg-white p-6 sm:p-7 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Formulir Layanan Cepat
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Dapatkan perkiraan biaya dan nomor antrean langsung ke WhatsApp
                  </p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">flash_on</span>
                </div>
              </div>

              {formSubmitted ? (
                <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl text-center animate-fadeIn">
                  <div className="w-12 h-12 mx-auto bg-emerald-600 text-white rounded-full flex items-center justify-center mb-2.5 shadow-sm">
                    <span className="material-symbols-outlined text-[28px]">check</span>
                  </div>
                  <h4 className="text-base font-bold text-emerald-950">Permintaan Terkirim!</h4>
                  <p className="text-xs sm:text-sm text-emerald-800 mt-1.5 max-w-md mx-auto leading-relaxed">
                    Terima kasih, <strong>{formData.name || "Pelanggan"}</strong>. Tim teknisi spesialis BClub akan menghubungi WhatsApp Anda (
                    <strong>{formData.phone}</strong>) dalam kurun 5 menit dengan estimasi biaya dan konfirmasi jadwal.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: "", phone: "", device: "", service: "repair", notes: "" });
                    }}
                    className="mt-4 px-5 py-2 bg-emerald-700 text-white text-xs font-bold rounded-lg hover:bg-emerald-800 transition-all"
                  >
                    Kirim Formulir Baru
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="input-name" className="text-xs font-bold uppercase text-slate-600 tracking-wider">
                        Nama Lengkap
                      </label>
                      <input
                        id="input-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Contoh: Raditya Pratama"
                        className="tech-input w-full px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="input-phone" className="text-xs font-bold uppercase text-slate-600 tracking-wider">
                        Nomor WhatsApp Aktif
                      </label>
                      <input
                        id="input-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Contoh: 08123456789"
                        className="tech-input w-full px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="input-device" className="text-xs font-bold uppercase text-slate-600 tracking-wider">
                        Tipe Smartphone
                      </label>
                      <input
                        id="input-device"
                        type="text"
                        required
                        value={formData.device}
                        onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                        placeholder="iPhone 15 Pro / Galaxy S24"
                        className="tech-input w-full px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="select-service" className="text-xs font-bold uppercase text-slate-600 tracking-wider">
                        Keperluan Layanan
                      </label>
                      <select
                        id="select-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="tech-input w-full px-3.5 py-2.5 text-sm"
                      >
                        <option value="repair">Reparasi Kilat (Layar/Baterai/Mesin)</option>
                        <option value="tradein">Trade-In (Tukar Tambah Unit)</option>
                        <option value="purchase">Beli Smartphone Baru Flagship</option>
                        <option value="warranty">Klaim Garansi & Gadget Care</option>
                        <option value="b2b">Pengadaan Korporasi (B2B)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="input-notes" className="text-xs font-bold uppercase text-slate-600 tracking-wider">
                      Detail Masalah / Catatan Tambahan
                    </label>
                    <textarea
                      id="input-notes"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Tuliskan kendala perangkat Anda atau tipe aksesoris yang ingin dicari..."
                      className="tech-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="tech-btn-primary w-full py-3.5 text-sm sm:text-base flex items-center justify-center gap-2 mt-1"
                  >
                    <span className="material-symbols-outlined text-[18px]">send</span>
                    <span>Kirim Tiket & Dapatkan Estimasi Instan</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Map Component & Direction Action */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Google Maps Container (Structured architectural box with 14px corners) */}
            <div className="w-full rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm flex flex-col">
              <div className="relative w-full h-80 bg-slate-100">
                <iframe
                  title="Peta Lokasi BClub Flagship Store"
                  src={contact.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Map Footer Bar with Direct GPS Action */}
              <div className="p-4 bg-white border-t border-slate-100 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse" />
                    <div>
                      <p className="text-xs font-extrabold uppercase text-slate-900">
                        BClub Flagship Center
                      </p>
                      <p className="text-[11px] text-slate-500">
                        GPS: {contact.gpsCoords}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                    Gerai Aktif
                  </span>
                </div>

                <a
                  href={contact.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">directions</span>
                  <span>Buka Rute Google Maps</span>
                </a>
              </div>
            </div>

            {/* Store Facilities Snippet (Neat rectangular chips with 8px corners) */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3">
              <h4 className="text-sm font-bold text-slate-900">Fasilitas Gerai Flagship Kami</h4>
              <div className="grid grid-cols-2 gap-2.5">
                {facilities.map((facility, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs font-medium text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/80"
                  >
                    <span className="material-symbols-outlined text-[16px] text-rose-600 shrink-0">
                      check_circle
                    </span>
                    <span>{facility}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
