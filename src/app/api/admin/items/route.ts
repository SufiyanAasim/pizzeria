import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { isAdminRequest } from "@/lib/admin-auth";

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
  const categorySlug = typeof body?.categorySlug === "string" ? body.categorySlug : "";
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const description = typeof body?.description === "string" ? body.description.trim() : "";
  const priceCents = Number(body?.priceCents);

  if (!categorySlug || !name || !description || !Number.isFinite(priceCents) || priceCents <= 0) {
    return NextResponse.json(
      { error: "categorySlug, name, description, and a positive priceCents are required." },
      { status: 400 }
    );
  }

  // Verify category exists
  const catDoc = await db.collection("categories").doc(categorySlug).get();
  if (!catDoc.exists) {
    return NextResponse.json({ error: "Category does not exist." }, { status: 400 });
  }

  const lastSnapshot = await db
    .collection("menu_items")
    .where("categorySlug", "==", categorySlug)
    .orderBy("sortOrder", "desc")
    .limit(1)
    .get();

  const lastSortOrder = lastSnapshot.empty ? -1 : (lastSnapshot.docs[0].data().sortOrder ?? -1);
  const sortOrder = lastSortOrder + 1;

  const itemData = {
    categorySlug,
    name,
    description,
    priceCents: Math.round(priceCents),
    sortOrder,
  };

  const docRef = await db.collection("menu_items").add(itemData);

  return NextResponse.json({ ok: true, item: { id: docRef.id, ...itemData } }, { status: 201 });
}
