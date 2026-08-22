import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { isAdminRequest } from "@/lib/admin-auth";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (!db) {
    return NextResponse.json(
      { error: "No database configured (Firebase credentials unset)." },
      { status: 503 }
    );
  }

  const { slug } = await params;

  // Delete all items belonging to this category
  const itemsSnapshot = await db
    .collection("menu_items")
    .where("categorySlug", "==", slug)
    .get();

  const batch = db.batch();
  itemsSnapshot.docs.forEach((doc) => {
    batch.delete(doc.ref);
  });
  batch.delete(db.collection("categories").doc(slug));

  await batch.commit();

  return NextResponse.json({ ok: true });
}
