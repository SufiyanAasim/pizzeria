import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { isAdminRequest } from "@/lib/admin-auth";

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function POST(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (!db) {
    return NextResponse.json(
      { error: "No database configured (Firebase credentials unset)." },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  if (!name) {
    return NextResponse.json({ error: "Category name is required." }, { status: 400 });
  }

  const slug = slugify(name);
  if (!slug) {
    return NextResponse.json({ error: "Could not derive a slug from that name." }, { status: 400 });
  }

  const docRef = db.collection("categories").doc(slug);
  const docSnap = await docRef.get();
  if (docSnap.exists) {
    return NextResponse.json({ error: "A category with that name already exists." }, { status: 409 });
  }

  const lastSnapshot = await db.collection("categories").orderBy("sortOrder", "desc").limit(1).get();
  const lastSortOrder = lastSnapshot.empty ? -1 : (lastSnapshot.docs[0].data().sortOrder ?? -1);
  const sortOrder = lastSortOrder + 1;

  await docRef.set({ slug, name, sortOrder });
  return NextResponse.json({ ok: true, slug }, { status: 201 });
}
