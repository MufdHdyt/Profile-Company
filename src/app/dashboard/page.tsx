"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

interface UserItem {
  id: string;
  name: string;
  email: string;
  role_id: string;
  role_name: string;
  status: "active" | "inactive";
  created_at: string;
}

interface RoleItem {
  id: string;
  name: string;
  description: string;
  permissions: string;
  is_system: boolean | string;
}

interface NewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail_path: string;
  status: "draft" | "published";
  author_id: string;
  created_at: string;
  updated_at: string;
}

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface OrderItem {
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

export default function DashboardPage() {
  const router = useRouter();

  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "news" | "users" | "roles" | "orders" | "security">("overview");

  // Data states
  const [users, setUsers] = useState<UserItem[]>([]);
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter
  const [userSearch, setUserSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("");

  // News Modal / Form State
  const [showNewsModal, setShowNewsModal] = useState(false);
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsTitle, setNewsTitle] = useState("");
  const [newsExcerpt, setNewsExcerpt] = useState("");
  const [newsContent, setNewsContent] = useState("");
  const [newsStatus, setNewsStatus] = useState<"draft" | "published">("published");
  const [newsThumbnail, setNewsThumbnail] = useState("/images/news-1.svg");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [newsFormError, setNewsFormError] = useState("");

  // Role Form State
  const [newRoleName, setNewRoleName] = useState("");
  const [newRoleDesc, setNewRoleDesc] = useState("");
  const [newRolePerms, setNewRolePerms] = useState("read");
  const [roleFormMsg, setRoleFormMsg] = useState("");

  // Password Form State
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [passMsg, setPassMsg] = useState<{ text: string; error: boolean } | null>(null);
  const [savingPass, setSavingPass] = useState(false);

  // Global Toast
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Fetch initial data
  const fetchData = async () => {
    try {
      setLoading(true);
      // 1. Session check
      const meRes = await fetch("/api/auth/me");
      const meData = await meRes.json();
      if (!meData.success || meData.user?.role !== "admin") {
        router.push("/login");
        return;
      }
      setCurrentUser(meData.user);

      // 2. Load Users
      const usersRes = await fetch("/api/admin/users");
      const usersData = await usersRes.json();
      if (usersData.success) setUsers(usersData.users);

      // 3. Load Roles
      const rolesRes = await fetch("/api/admin/roles");
      const rolesData = await rolesRes.json();
      if (rolesData.success) setRoles(rolesData.roles);

      // 4. Load News
      const newsRes = await fetch("/api/admin/news");
      const newsData = await newsRes.json();
      if (newsData.success) setNewsList(newsData.news);

      // 5. Load Orders
      const ordersRes = await fetch("/api/admin/orders");
      const ordersData = await ordersRes.json();
      if (ordersData.success) setOrders(ordersData.orders);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle Logout
  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  // Handle Image Upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setNewsFormError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setNewsFormError(data.error || "Gagal mengunggah file");
      } else {
        setNewsThumbnail(data.filePath);
        showToast("Gambar thumbnail berhasil diunggah ke public/uploads/!");
      }
    } catch {
      setNewsFormError("Terjadi kesalahan jaringan saat upload gambar");
    } finally {
      setUploadingImage(false);
    }
  };

  // Handle Save News
  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsFormError("");

    if (!newsTitle.trim() || !newsContent.trim()) {
      setNewsFormError("Judul dan isi berita wajib diisi");
      return;
    }

    try {
      if (editingNewsId) {
        // Update
        const res = await fetch("/api/admin/news", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingNewsId,
            title: newsTitle,
            excerpt: newsExcerpt,
            content: newsContent,
            thumbnail_path: newsThumbnail,
            status: newsStatus,
          }),
        });
        const data = await res.json();
        if (data.success) {
          showToast("Berita berhasil diperbarui!");
          setShowNewsModal(false);
          fetchData();
        } else {
          setNewsFormError(data.error || "Gagal memperbarui berita");
        }
      } else {
        // Create
        const res = await fetch("/api/admin/news", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: newsTitle,
            excerpt: newsExcerpt,
            content: newsContent,
            thumbnail_path: newsThumbnail,
            status: newsStatus,
          }),
        });
        const data = await res.json();
        if (data.success) {
          showToast("Berita baru berhasil ditambahkan!");
          setShowNewsModal(false);
          fetchData();
        } else {
          setNewsFormError(data.error || "Gagal menambahkan berita");
        }
      }
    } catch {
      setNewsFormError("Gangguan server saat menyimpan berita");
    }
  };

  // Open Edit News
  const handleEditNews = (item: NewsItem) => {
    setEditingNewsId(item.id);
    setNewsTitle(item.title);
    setNewsExcerpt(item.excerpt);
    setNewsContent(item.content);
    setNewsThumbnail(item.thumbnail_path);
    setNewsStatus(item.status);
    setShowNewsModal(true);
  };

  // Handle Delete News
  const handleDeleteNews = async (id: string, title: string) => {
    if (!confirm(`Hapus berita: "${title}"?`)) return;

    try {
      const res = await fetch(`/api/admin/news?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        showToast("Berita berhasil dihapus!");
        fetchData();
      } else {
        alert(data.error || "Gagal menghapus berita");
      }
    } catch {
      alert("Gangguan server");
    }
  };

  // Handle User Role / Status Change
  const handleUpdateUser = async (id: string, updates: { role_id?: string; status?: "active" | "inactive" }) => {
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...updates }),
      });
      const data = await res.json();
      if (data.success) {
        showToast("Perubahan user berhasil disimpan!");
        fetchData();
      } else {
        alert(data.error || "Gagal mengubah user");
      }
    } catch {
      alert("Gangguan server");
    }
  };

  // Handle Delete User
  const handleDeleteUser = async (id: string, name: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus pengguna "${name}"?`)) return;

    try {
      const res = await fetch(`/api/admin/users?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        showToast("Pengguna berhasil dihapus!");
        fetchData();
      } else {
        alert(data.error || "Gagal menghapus pengguna");
      }
    } catch {
      alert("Gangguan server");
    }
  };

  // Handle Create Role
  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoleName.trim()) return;

    try {
      const res = await fetch("/api/admin/roles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newRoleName,
          description: newRoleDesc,
          permissions: newRolePerms,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast("Role baru berhasil dibuat!");
        setNewRoleName("");
        setNewRoleDesc("");
        setRoleFormMsg("");
        fetchData();
      } else {
        setRoleFormMsg(data.error || "Gagal membuat role");
      }
    } catch {
      setRoleFormMsg("Gangguan server");
    }
  };

  // Handle Delete Role
  const handleDeleteRole = async (id: string, name: string) => {
    if (!confirm(`Hapus role custom "${name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/roles?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        showToast("Role berhasil dihapus!");
        fetchData();
      } else {
        alert(data.error || "Gagal menghapus role");
      }
    } catch {
      alert("Gangguan server");
    }
  };

  // Handle Change Password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassMsg(null);

    if (newPass !== confirmPass) {
      setPassMsg({ text: "Password baru dan konfirmasi tidak cocok!", error: true });
      return;
    }

    if (newPass.length < 6) {
      setPassMsg({ text: "Password baru minimal 6 karakter!", error: true });
      return;
    }

    setSavingPass(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: currentPass, newPassword: newPass }),
      });
      const data = await res.json();
      if (data.success) {
        setPassMsg({ text: "Password berhasil diubah! Kredensial default aman.", error: false });
        setCurrentPass("");
        setNewPass("");
        setConfirmPass("");
        showToast("Password akun admin berhasil diubah!");
      } else {
        setPassMsg({ text: data.error || "Gagal mengubah password", error: true });
      }
    } catch {
      setPassMsg({ text: "Gangguan server", error: true });
    } finally {
      setSavingPass(false);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col text-slate-900">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-lg border border-slate-700 flex items-center gap-2 animate-fadeIn">
          <span className="material-symbols-outlined text-[20px] text-emerald-400">check_circle</span>
          <span className="text-xs font-bold">{toast}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-1.5">
              <Image src="/images/bclub-logo.png" alt="Club Logo" width={32} height={32} className="h-7 w-auto object-contain" />
              <span className="font-black text-lg tracking-tight text-slate-900">CLUB</span>
            </Link>
            <span className="text-slate-300 font-light">|</span>
            <span className="text-xs font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200">
              Admin Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200"
            >
              <span className="material-symbols-outlined text-[16px]">visibility</span>
              <span>Lihat Website</span>
            </Link>

            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                {currentUser?.email?.[0]?.toUpperCase() || "A"}
              </div>
              <div className="hidden md:flex flex-col">
                <span className="text-xs font-bold text-slate-900 leading-tight">{currentUser?.name || "Admin"}</span>
                <span className="text-[10px] text-slate-400">{currentUser?.email}</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="ml-2 p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                title="Keluar (Logout)"
              >
                <span className="material-symbols-outlined text-[20px]">logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 py-6 flex-1 flex flex-col gap-6">
        {/* Warning Banner Kredensial & Media (Skill Requirement) */}
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-900 shadow-sm">
          <div className="flex items-start gap-2.5">
            <span className="material-symbols-outlined text-amber-600 text-[22px] shrink-0">security</span>
            <div>
              <p className="font-bold">Peringatan Keamanan Akun & Penyimpanan:</p>
              <p className="text-amber-800 mt-0.5">
                Kredensial default admin adalah <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono">admin@gmail.com / 123456</code>.
                Sangat disarankan untuk segera mengganti password di tab <strong>Keamanan</strong> sebelum publikasi.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("security")}
            className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg shrink-0 text-xs shadow-sm"
          >
            Ganti Password
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === "overview"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-white"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">dashboard</span>
            <span>Ringkasan</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("news")}
            className={`px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === "news"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-white"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">newspaper</span>
            <span>CRUD Berita ({newsList.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === "users"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-white"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">group</span>
            <span>Pengguna ({users.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("roles")}
            className={`px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === "roles"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-white"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
            <span>Role ({roles.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === "orders"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-white"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">receipt_long</span>
            <span>Pesanan ({orders.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("security")}
            className={`px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === "security"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-white"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">lock_reset</span>
            <span>Keamanan Akun</span>
          </button>
        </div>

        {/* Tab Content */}
        {loading ? (
          <div className="bg-white p-12 rounded-xl border border-slate-200 text-center flex flex-col items-center justify-center gap-3">
            <span className="w-8 h-8 border-3 border-rose-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs text-slate-500 font-bold">Memuat data dari database...</p>
          </div>
        ) : (
          <>
            {/* TAB 1: OVERVIEW */}
            {activeTab === "overview" && (
              <div className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase">Total Pengguna</span>
                      <span className="p-2 rounded-lg bg-blue-50 text-blue-600 material-symbols-outlined text-[20px]">
                        group
                      </span>
                    </div>
                    <div className="mt-3">
                      <span className="text-3xl font-black text-slate-900">{users.length}</span>
                      <span className="text-xs text-slate-400 block mt-1">Akun terdaftar di sistem</span>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase">Berita Published</span>
                      <span className="p-2 rounded-lg bg-emerald-50 text-emerald-600 material-symbols-outlined text-[20px]">
                        check_circle
                      </span>
                    </div>
                    <div className="mt-3">
                      <span className="text-3xl font-black text-emerald-600">
                        {newsList.filter((n) => n.status === "published").length}
                      </span>
                      <span className="text-xs text-slate-400 block mt-1">Tampil di beranda website</span>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase">Draf Berita</span>
                      <span className="p-2 rounded-lg bg-amber-50 text-amber-600 material-symbols-outlined text-[20px]">
                        edit_document
                      </span>
                    </div>
                    <div className="mt-3">
                      <span className="text-3xl font-black text-amber-600">
                        {newsList.filter((n) => n.status === "draft").length}
                      </span>
                      <span className="text-xs text-slate-400 block mt-1">Belum dipublikasi ke publik</span>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase">Pesanan Masuk</span>
                      <span className="p-2 rounded-lg bg-purple-50 text-purple-600 material-symbols-outlined text-[20px]">
                        receipt_long
                      </span>
                    </div>
                    <div className="mt-3">
                      <span className="text-3xl font-black text-purple-600">
                        {orders.filter((o) => o.status === "menunggu_konfirmasi").length}
                      </span>
                      <span className="text-xs text-slate-400 block mt-1">Menunggu konfirmasi admin</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions & Recent News */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-8 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-900">Berita Terbaru di Website</h3>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNewsId(null);
                          setNewsTitle("");
                          setNewsExcerpt("");
                          setNewsContent("");
                          setNewsThumbnail("/images/news-1.svg");
                          setNewsStatus("published");
                          setShowNewsModal(true);
                        }}
                        className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                        <span>Tambah Berita</span>
                      </button>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {newsList.slice(0, 4).map((item) => (
                        <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                              <Image src={item.thumbnail_path} alt={item.title} fill className="object-cover" />
                            </div>
                            <div className="flex flex-col">
                              <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1">{item.title}</h4>
                              <span className="text-[11px] text-slate-400">
                                {new Date(item.created_at).toLocaleDateString("id-ID")} • Oleh {item.author_id}
                              </span>
                            </div>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              item.status === "published"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                    <h3 className="text-sm font-bold text-slate-900">Aksi Cepat & Navigasi</h3>
                    <div className="flex flex-col gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNewsId(null);
                          setNewsTitle("");
                          setNewsExcerpt("");
                          setNewsContent("");
                          setNewsThumbnail("/images/news-1.svg");
                          setNewsStatus("published");
                          setShowNewsModal(true);
                        }}
                        className="p-3 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center gap-2.5 text-slate-700 font-bold transition-all text-left"
                      >
                        <span className="material-symbols-outlined text-rose-600 text-[20px]">post_add</span>
                        <span>Tulis & Publikasikan Berita Baru</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTab("users")}
                        className="p-3 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center gap-2.5 text-slate-700 font-bold transition-all text-left"
                      >
                        <span className="material-symbols-outlined text-blue-600 text-[20px]">manage_accounts</span>
                        <span>Kelola Pengguna & Hak Akses</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTab("security")}
                        className="p-3 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center gap-2.5 text-slate-700 font-bold transition-all text-left"
                      >
                        <span className="material-symbols-outlined text-purple-600 text-[20px]">key</span>
                        <span>Ganti Password Administrator</span>
                      </button>

                      <Link
                        href="/"
                        target="_blank"
                        className="p-3 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center gap-2.5 text-slate-700 font-bold transition-all text-left"
                      >
                        <span className="material-symbols-outlined text-emerald-600 text-[20px]">open_in_new</span>
                        <span>Cek Tampilan Halaman Depan</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: CRUD BERITA */}
            {activeTab === "news" && (
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Manajemen Berita & Artikel</h3>
                    <p className="text-xs text-slate-500">
                      Berita berstatus <strong>published</strong> akan langsung tayang pada section News di Landing Page.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNewsId(null);
                      setNewsTitle("");
                      setNewsExcerpt("");
                      setNewsContent("");
                      setNewsThumbnail("/images/news-1.svg");
                      setNewsStatus("published");
                      setShowNewsModal(true);
                    }}
                    className="tech-btn-primary px-4 py-2.5 text-xs inline-flex items-center gap-1.5 self-start"
                  >
                    <span className="material-symbols-outlined text-[18px]">add_circle</span>
                    <span>Tulis Berita Baru</span>
                  </button>
                </div>

                {/* News Table */}
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700 uppercase">
                        <th className="p-3.5">Thumbnail</th>
                        <th className="p-3.5">Judul & Ringkasan</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5">Tanggal</th>
                        <th className="p-3.5 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {newsList.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-slate-400">
                            Belum ada berita. Klik tombol &quot;Tulis Berita Baru&quot; di atas.
                          </td>
                        </tr>
                      ) : (
                        newsList.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="p-3.5 w-20">
                              <div className="relative w-14 h-14 rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
                                <Image src={item.thumbnail_path} alt={item.title} fill className="object-cover" />
                              </div>
                            </td>
                            <td className="p-3.5 max-w-md">
                              <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{item.title}</h4>
                              <p className="text-slate-500 line-clamp-2 mt-0.5">{item.excerpt}</p>
                              <span className="text-[10px] text-slate-400 font-mono mt-1 block">/{item.slug}</span>
                            </td>
                            <td className="p-3.5">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                  item.status === "published"
                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : "bg-amber-50 text-amber-700 border border-amber-200"
                                }`}
                              >
                                {item.status}
                              </span>
                            </td>
                            <td className="p-3.5 text-slate-500 whitespace-nowrap">
                              {new Date(item.created_at).toLocaleDateString("id-ID")}
                            </td>
                            <td className="p-3.5 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleEditNews(item)}
                                  className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                                  title="Edit Berita"
                                >
                                  <span className="material-symbols-outlined text-[18px]">edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteNews(item.id, item.title)}
                                  className="p-1.5 rounded-lg text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                                  title="Hapus Berita"
                                >
                                  <span className="material-symbols-outlined text-[18px]">delete</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: MANAJEMEN USER */}
            {activeTab === "users" && (
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Manajemen Pengguna</h3>
                    <p className="text-xs text-slate-500">
                      Kelola hak akses role, aktifkan/nonaktifkan akun, atau hapus user.
                    </p>
                  </div>

                  <div className="w-full sm:w-72">
                    <input
                      type="text"
                      placeholder="Cari nama atau email..."
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      className="tech-input w-full px-3.5 py-2 text-xs"
                    />
                  </div>
                </div>

                {/* Users Table */}
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-700 uppercase">
                        <th className="p-3.5">Pengguna</th>
                        <th className="p-3.5">Email</th>
                        <th className="p-3.5">Role</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5">Terdaftar</th>
                        <th className="p-3.5 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredUsers.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-8 text-center text-slate-400">
                            Tidak ada pengguna yang cocok dengan pencarian.
                          </td>
                        </tr>
                      ) : (
                        filteredUsers.map((u) => {
                          const isSelf = u.id === currentUser?.id;
                          return (
                            <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                              <td className="p-3.5">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold">
                                    {u.name[0]?.toUpperCase() || "U"}
                                  </div>
                                  <div>
                                    <span className="font-bold text-slate-900 block">{u.name}</span>
                                    {isSelf && (
                                      <span className="text-[10px] text-rose-600 font-bold uppercase">(Akun Anda)</span>
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td className="p-3.5 text-slate-600">{u.email}</td>
                              <td className="p-3.5">
                                <select
                                  value={u.role_id}
                                  onChange={(e) => handleUpdateUser(u.id, { role_id: e.target.value })}
                                  disabled={isSelf}
                                  className="bg-slate-50 border border-slate-200 rounded px-2 py-1 text-xs font-semibold text-slate-800 focus:outline-none disabled:opacity-60"
                                >
                                  {roles.map((r) => (
                                    <option key={r.id} value={r.id}>
                                      {r.name.toUpperCase()}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-3.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleUpdateUser(u.id, {
                                      status: u.status === "active" ? "inactive" : "active",
                                    })
                                  }
                                  disabled={isSelf}
                                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors ${
                                    u.status === "active"
                                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                                      : "bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                                  } disabled:cursor-not-allowed`}
                                >
                                  {u.status === "active" ? "Aktif" : "Nonaktif"}
                                </button>
                              </td>
                              <td className="p-3.5 text-slate-500 whitespace-nowrap">
                                {new Date(u.created_at).toLocaleDateString("id-ID")}
                              </td>
                              <td className="p-3.5 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteUser(u.id, u.name)}
                                  disabled={isSelf}
                                  className="p-1.5 rounded-lg text-rose-600 hover:text-rose-700 hover:bg-rose-50 disabled:opacity-30 disabled:cursor-not-allowed"
                                  title={isSelf ? "Tidak bisa menghapus diri sendiri" : "Hapus Pengguna"}
                                >
                                  <span className="material-symbols-outlined text-[18px]">delete</span>
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: MANAJEMEN ROLE */}
            {activeTab === "roles" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                  <h3 className="text-base font-bold text-slate-900">Daftar Role Sistem</h3>
                  <p className="text-xs text-slate-500">
                    Role bawaan sistem (<code className="font-bold text-slate-700">admin</code> &amp;{" "}
                    <code className="font-bold text-slate-700">user</code>) ditandai <em>is_system</em> dan tidak dapat dihapus.
                  </p>

                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                    {roles.map((r) => {
                      const isSys = r.is_system === true || String(r.is_system) === "true";
                      return (
                        <div key={r.id} className="p-4 flex items-center justify-between gap-4 bg-white">
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-slate-900 uppercase tracking-wide">{r.name}</span>
                              {isSys ? (
                                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-slate-100 text-slate-600 border border-slate-200">
                                  System Role
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-purple-50 text-purple-700 border border-purple-200">
                                  Custom Role
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">{r.description || "Tidak ada deskripsi"}</p>
                            <span className="text-[11px] text-slate-400 font-mono mt-0.5">Permissions: {r.permissions}</span>
                          </div>

                          {!isSys && (
                            <button
                              type="button"
                              onClick={() => handleDeleteRole(r.id, r.name)}
                              className="p-1.5 rounded-lg text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                              title="Hapus Role Custom"
                            >
                              <span className="material-symbols-outlined text-[18px]">delete</span>
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                  <h3 className="text-sm font-bold text-slate-900">Tambah Role Non-Sistem</h3>

                  {roleFormMsg && (
                    <div className="p-3 bg-rose-50 text-rose-700 rounded-lg text-xs font-semibold">{roleFormMsg}</div>
                  )}

                  <form onSubmit={handleCreateRole} className="flex flex-col gap-3.5 text-xs">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-bold text-slate-700 uppercase">Nama Role</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. editor / technician"
                        value={newRoleName}
                        onChange={(e) => setNewRoleName(e.target.value)}
                        className="tech-input w-full px-3 py-2 text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-bold text-slate-700 uppercase">Deskripsi</label>
                      <input
                        type="text"
                        placeholder="Tugas & wewenang role..."
                        value={newRoleDesc}
                        onChange={(e) => setNewRoleDesc(e.target.value)}
                        className="tech-input w-full px-3 py-2 text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="font-bold text-slate-700 uppercase">Permissions</label>
                      <select
                        value={newRolePerms}
                        onChange={(e) => setNewRolePerms(e.target.value)}
                        className="tech-input w-full px-3 py-2 text-xs"
                      >
                        <option value="read">Hanya Baca (Read Only)</option>
                        <option value="news_crud">Kelola Berita (News Editor)</option>
                        <option value="service_agent">Layanan & Tiket (CS)</option>
                      </select>
                    </div>

                    <button type="submit" className="tech-btn-primary w-full py-2.5 text-xs font-bold mt-1">
                      Simpan Role Baru
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* TAB 5: PESANAN */}
            {activeTab === "orders" && (
              <div className="flex flex-col gap-5">
                {/* Filter + Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-black text-slate-900">Manajemen Pesanan</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{orders.length} total pesanan masuk</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={orderStatusFilter}
                      onChange={(e) => setOrderStatusFilter(e.target.value)}
                      className="tech-input text-xs px-3 py-2"
                    >
                      <option value="">Semua Status</option>
                      <option value="menunggu_konfirmasi">Menunggu Konfirmasi</option>
                      <option value="dikonfirmasi">Dikonfirmasi</option>
                      <option value="dalam_proses">Dalam Proses</option>
                      <option value="selesai">Selesai</option>
                      <option value="dibatalkan">Dibatalkan</option>
                    </select>
                    <button
                      onClick={fetchData}
                      className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
                      title="Refresh data pesanan"
                    >
                      <span className="material-symbols-outlined text-[18px]">refresh</span>
                    </button>
                  </div>
                </div>

                {/* Orders Table */}
                {orders.filter(o => !orderStatusFilter || o.status === orderStatusFilter).length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
                    <span className="material-symbols-outlined text-[40px] text-slate-200 block mb-2">receipt_long</span>
                    <p className="text-sm font-bold text-slate-500">Belum ada pesanan</p>
                    <p className="text-xs text-slate-400 mt-1">Pesanan dari pelanggan akan muncul di sini</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {orders
                      .filter(o => !orderStatusFilter || o.status === orderStatusFilter)
                      .map((order) => {
                        const statusStyles: Record<string, string> = {
                          menunggu_konfirmasi: "text-amber-700 bg-amber-50 border-amber-200",
                          dikonfirmasi: "text-blue-700 bg-blue-50 border-blue-200",
                          dalam_proses: "text-purple-700 bg-purple-50 border-purple-200",
                          selesai: "text-emerald-700 bg-emerald-50 border-emerald-200",
                          dibatalkan: "text-slate-600 bg-slate-100 border-slate-200",
                        };
                        const statusIcons: Record<string, string> = {
                          menunggu_konfirmasi: "schedule",
                          dikonfirmasi: "verified",
                          dalam_proses: "build_circle",
                          selesai: "check_circle",
                          dibatalkan: "cancel",
                        };
                        const statusLabels: Record<string, string> = {
                          menunggu_konfirmasi: "Menunggu Konfirmasi",
                          dikonfirmasi: "Dikonfirmasi",
                          dalam_proses: "Dalam Proses",
                          selesai: "Selesai",
                          dibatalkan: "Dibatalkan",
                        };

                        return (
                          <div key={order.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                              <div className="flex-1 flex flex-col gap-2">
                                {/* Badge Status + Layanan */}
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-full border ${statusStyles[order.status] ?? "text-slate-600 bg-slate-100 border-slate-200"}`}>
                                    <span className="material-symbols-outlined text-[12px]">{statusIcons[order.status] ?? "receipt"}</span>
                                    {statusLabels[order.status] ?? order.status}
                                  </span>
                                  <span className="text-[11px] text-slate-400">{new Date(order.created_at).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
                                </div>
                                <div>
                                  <h4 className="font-black text-slate-900 text-sm">{order.service_type}</h4>
                                  <p className="text-xs text-slate-600">{order.device_brand} {order.device_model}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-500">
                                  <span><strong>Pelanggan:</strong> {order.user_name}</span>
                                  <span><strong>Email:</strong> {order.user_email}</span>
                                  <span><strong>WhatsApp:</strong> {order.whatsapp}</span>
                                  <span><strong>Booking:</strong> {new Date(order.booking_date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
                                </div>
                                <p className="text-xs text-slate-500 italic">"{order.complaint}"</p>
                                {order.estimated_price > 0 && (
                                  <p className="text-xs font-bold text-primary">Est: Rp {order.estimated_price.toLocaleString("id-ID")}</p>
                                )}
                              </div>

                              {/* Admin Actions */}
                              <div className="flex flex-col gap-2 shrink-0 min-w-[180px]">
                                {/* Ubah Status */}
                                <select
                                  value={order.status}
                                  onChange={async (e) => {
                                    const newStatus = e.target.value;
                                    const adminNote = newStatus === "dikonfirmasi"
                                      ? "Pembayaran Anda telah kami terima. Silakan datang ke gerai BClub pada jadwal yang telah dipilih."
                                      : newStatus === "selesai"
                                        ? "Layanan telah selesai. Terima kasih telah mempercayai BClub!"
                                        : "";
                                    const res = await fetch("/api/admin/orders", {
                                      method: "PATCH",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ id: order.id, status: newStatus, admin_note: adminNote }),
                                    });
                                    const data = await res.json();
                                    if (data.success) {
                                      showToast(`Status diubah → ${statusLabels[newStatus] ?? newStatus}`);
                                      fetchData();
                                    } else {
                                      showToast("Gagal mengubah status: " + data.error);
                                    }
                                  }}
                                  className="tech-input text-xs px-2.5 py-1.5 w-full"
                                >
                                  <option value="menunggu_konfirmasi">⏳ Menunggu Konfirmasi</option>
                                  <option value="dikonfirmasi">✅ Dikonfirmasi</option>
                                  <option value="dalam_proses">🔧 Dalam Proses</option>
                                  <option value="selesai">🎉 Selesai</option>
                                  <option value="dibatalkan">❌ Dibatalkan</option>
                                </select>

                                {/* WhatsApp Customer */}
                                <a
                                  href={`https://wa.me/${order.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Halo ${order.user_name}, ini konfirmasi pesanan BClub Anda (ID: ${order.id.slice(0, 8).toUpperCase()}). Layanan: ${order.service_type} — ${order.device_brand} ${order.device_model}. Tanggal booking: ${new Date(order.booking_date).toLocaleDateString("id-ID")}. Silakan hubungi kami jika ada pertanyaan.`)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center justify-center gap-1.5 text-[11px] font-bold py-1.5 px-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors"
                                >
                                  <span className="material-symbols-outlined text-[14px]">chat</span>
                                  Chat WhatsApp
                                </a>

                                {/* Hapus */}
                                <button
                                  onClick={async () => {
                                    if (!confirm("Hapus pesanan ini secara permanen?")) return;
                                    const res = await fetch("/api/admin/orders", {
                                      method: "DELETE",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ id: order.id }),
                                    });
                                    const data = await res.json();
                                    if (data.success) {
                                      showToast("Pesanan dihapus.");
                                      fetchData();
                                    } else {
                                      showToast("Gagal: " + data.error);
                                    }
                                  }}
                                  className="inline-flex items-center justify-center gap-1.5 text-[11px] font-bold py-1.5 px-3 border border-slate-200 text-slate-500 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 rounded-lg transition-colors"
                                >
                                  <span className="material-symbols-outlined text-[14px]">delete</span>
                                  Hapus
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 6: KEAMANAN & GANTI PASSWORD */}
            {activeTab === "security" && (
              <div className="max-w-xl bg-white p-7 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-5">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Ganti Password Administrator</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pastikan password baru Anda kuat (minimal 6 karakter) demi keamanan data sistem.
                  </p>
                </div>

                {passMsg && (
                  <div
                    className={`p-3.5 rounded-xl text-xs font-bold flex items-center gap-2 ${
                      passMsg.error
                        ? "bg-rose-50 text-rose-700 border border-rose-200"
                        : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {passMsg.error ? "error" : "check_circle"}
                    </span>
                    <span>{passMsg.text}</span>
                  </div>
                )}

                <form onSubmit={handleChangePassword} className="flex flex-col gap-4 text-xs">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-slate-700 uppercase tracking-wider">Password Lama</label>
                    <input
                      type="password"
                      required
                      placeholder="Masukkan password saat ini (default: 123456)"
                      value={currentPass}
                      onChange={(e) => setCurrentPass(e.target.value)}
                      className="tech-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-slate-700 uppercase tracking-wider">Password Baru</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      placeholder="Minimal 6 karakter"
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                      className="tech-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-bold text-slate-700 uppercase tracking-wider">Konfirmasi Password Baru</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      placeholder="Ulangi password baru"
                      value={confirmPass}
                      onChange={(e) => setConfirmPass(e.target.value)}
                      className="tech-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={savingPass}
                    className="tech-btn-primary w-full py-3 text-sm font-bold flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                  >
                    {savingPass ? "Menyimpan Password..." : "Simpan Password Baru"}
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal Tambah / Edit Berita */}
      {showNewsModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-7 flex flex-col gap-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingNewsId ? "Edit Berita & Wawasan" : "Tulis Berita Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setShowNewsModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <span className="material-symbols-outlined text-[22px]">close</span>
              </button>
            </div>

            {newsFormError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-xs font-semibold">
                {newsFormError}
              </div>
            )}

            <form onSubmit={handleSaveNews} className="flex flex-col gap-4 text-xs">
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-slate-700 uppercase">Judul Berita</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Tips Menjaga Suhu Baterai Smartphone Saat Fast Charging"
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  className="tech-input w-full px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-slate-700 uppercase">Ringkasan Singkat (Excerpt)</label>
                <textarea
                  rows={2}
                  placeholder="Ringkasan 1-2 kalimat untuk kartu depan..."
                  value={newsExcerpt}
                  onChange={(e) => setNewsExcerpt(e.target.value)}
                  className="tech-input w-full px-3.5 py-2 text-xs"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-slate-700 uppercase">Isi / Konten Berita</label>
                <textarea
                  rows={6}
                  required
                  placeholder="Tuliskan isi artikel lengkap di sini..."
                  value={newsContent}
                  onChange={(e) => setNewsContent(e.target.value)}
                  className="tech-input w-full px-3.5 py-2.5 text-xs font-sans"
                />
              </div>

              {/* Upload Thumbnail Media Lokal */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col gap-3">
                <label className="font-bold text-slate-700 uppercase">Thumbnail Berita (Media Lokal)</label>
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-lg bg-slate-200 overflow-hidden shrink-0 border border-slate-300">
                    <Image src={newsThumbnail} alt="Thumbnail Preview" fill className="object-cover" />
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1">
                    <input
                      type="file"
                      accept="image/png, image/jpeg, image/webp, image/svg+xml"
                      onChange={handleFileUpload}
                      disabled={uploadingImage}
                      className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-slate-900 file:text-white hover:file:bg-slate-800 cursor-pointer"
                    />
                    <span className="text-[10px] text-slate-400">
                      Disimpan ke <code>public/uploads/</code> (Maksimal 5MB, format JPG/PNG/WebP).
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-slate-700 uppercase">Status Publikasi</label>
                <select
                  value={newsStatus}
                  onChange={(e) => setNewsStatus(e.target.value as "draft" | "published")}
                  className="tech-input w-full px-3 py-2 text-xs"
                >
                  <option value="published">Published (Langsung tayang di landing page)</option>
                  <option value="draft">Draft (Disimpan sebagai draf)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowNewsModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                >
                  Batal
                </button>
                <button type="submit" className="tech-btn-primary px-6 py-2 text-xs font-bold">
                  {editingNewsId ? "Simpan Perubahan" : "Terbitkan Berita"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

