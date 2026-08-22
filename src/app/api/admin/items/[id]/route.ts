import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { isAdminRequest } from "@/lib/admin-auth";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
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

  const { id } = await params;
  if (!id || typeof id !== "string") {
    return NextResponse.json({ error: "Invalid item id." }, { status: 400 });
  }

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const description = typeof body?.description === "string" ? body.description.trim() : "";
  const priceCents = Number(body?.priceCents);

  if (!name || !description || !Number.isFinite(priceCents) || priceCents <= 0) {
    return NextResponse.json(
      { error: "name, description, and a positive priceCents are required." },
      { status: 400 }
    );
  }

  const docRef = db.collection("menu_items").doc(id);
  const docSnap = await docRef.get();
  if (!docSnap.exists) {
    return NextResponse.json({ error: "Item not found." }, { status: 404 });
  }

  await docRef.update({
    name,
    description,
    priceCents: Math.round(priceCents),
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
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

  const { id } = await params;
  if (!id || typeof id !== "string") {
    return NextResponse.json({ error: "Invalid item id." }, { status: 400 });
  }

  await db.collection("menu_items").doc(id).delete();
  return NextResponse.json({ ok: true });
}
