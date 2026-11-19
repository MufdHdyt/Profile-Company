import { NextResponse } from "next/server";
import { db, News } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const filter = status ? { status } : undefined;
    const newsList = await db.getTable<News>("News", filter);

    // Urutkan dari berita terbaru
    newsList.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return NextResponse.json({ success: true, news: newsList });
  } catch (error) {
    console.error("Fetch news error:", error);
    return NextResponse.json({ success: false, error: "Gagal memuat berita" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { title, excerpt, content, thumbnail_path, status } = await req.json();

    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: "Judul dan konten berita wajib diisi" },
        { status: 400 }
      );
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const newArticle = await db.insert<News>("News", {
      title,
      slug,
      excerpt: excerpt || (content.replace(/<[^>]*>?/gm, "").substring(0, 150) + "..."),
      content,
      thumbnail_path: thumbnail_path || "/images/news-1.svg",
      status: status === "published" ? "published" : "draft",
      author_id: session.email,
    });

    return NextResponse.json({
      success: true,
      news: newArticle,
      message: "Berita berhasil disimpan!",
    });
  } catch (error) {
    console.error("Create news error:", error);
    return NextResponse.json({ success: false, error: "Gagal membuat berita" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id, title, excerpt, content, thumbnail_path, status } = await req.json();

    if (!id) {
      return NextResponse.json({ success: false, error: "ID berita wajib disertakan" }, { status: 400 });
    }

    const updatePayload: Record<string, unknown> = {};
    if (title) {
      updatePayload.title = title;
      updatePayload.slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    }
    if (excerpt !== undefined) updatePayload.excerpt = excerpt;
    if (content !== undefined) updatePayload.content = content;
    if (thumbnail_path !== undefined) updatePayload.thumbnail_path = thumbnail_path;
    if (status !== undefined) updatePayload.status = status;

    await db.update("News", id, updatePayload);

    return NextResponse.json({
      success: true,
      message: "Berita berhasil diperbarui!",
    });
  } catch (error) {
    console.error("Update news error:", error);
    return NextResponse.json({ success: false, error: "Gagal memperbarui berita" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "ID berita wajib disertakan" }, { status: 400 });
    }

    await db.delete("News", id);
    return NextResponse.json({ success: true, message: "Berita berhasil dihapus" });
  } catch (error) {
    console.error("Delete news error:", error);
    return NextResponse.json({ success: false, error: "Gagal menghapus berita" }, { status: 500 });
  }
}
