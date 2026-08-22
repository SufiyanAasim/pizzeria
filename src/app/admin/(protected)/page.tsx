import type { Metadata } from "next";
import { db } from "@/db/client";
import AdminDashboard from "@/components/admin/admin-dashboard";
import type { DbCategory, DbMenuItem } from "@/db/types";

export const metadata: Metadata = {
  title: "Admin — PIZZEria",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!db) {
    return (
      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-lg text-center">
          <h1 className="font-display text-3xl font-semibold text-cream">
            Admin panel needs a database
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-steel">
            The site runs fine without one, but editing categories and
            items requires Firebase Firestore. Set{" "}
            <code className="text-tomato-2">FIREBASE_PROJECT_ID</code>,{" "}
            <code className="text-tomato-2">FIREBASE_CLIENT_EMAIL</code>, and{" "}
            <code className="text-tomato-2">FIREBASE_PRIVATE_KEY</code> (or{" "}
            <code className="text-tomato-2">FIREBASE_SERVICE_ACCOUNT_KEY</code>), then run{" "}
            <code className="text-tomato-2">npm run db:seed</code> once to
            populate the initial menu. See{" "}
            <code className="text-tomato-2">docs/architecture/Database.md</code>.
          </p>
        </div>
      </section>
    );
  }

  const [catsSnapshot, itemsSnapshot] = await Promise.all([
    db.collection("categories").orderBy("sortOrder", "asc").get(),
    db.collection("menu_items").orderBy("sortOrder", "asc").get(),
  ]);

  const categories: DbCategory[] = catsSnapshot.docs.map((doc) => ({
    slug: doc.id || doc.data().slug,
    name: doc.data().name,
    sortOrder: doc.data().sortOrder ?? 0,
  }));

  const items: DbMenuItem[] = itemsSnapshot.docs.map((doc) => ({
    id: doc.id,
    categorySlug: doc.data().categorySlug,
    name: doc.data().name,
    description: doc.data().description,
    priceCents: doc.data().priceCents,
    sortOrder: doc.data().sortOrder ?? 0,
  }));

  return (
    <section className="px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
            Staff Only
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-cream md:text-4xl">
            Menu Admin
          </h1>
          <p className="mt-2 text-sm text-steel">
            Add categories, add items to them, edit prices and
            descriptions, or remove anything that&apos;s off the board. Changes
            are live on <code className="text-tomato-2">/menu</code> and{" "}
            <code className="text-tomato-2">/gallery</code> immediately.
          </p>
        </div>
        <AdminDashboard
          categories={categories}
          items={items.map((i) => ({
            id: i.id || "",
            categorySlug: i.categorySlug,
            name: i.name,
            description: i.description,
            priceCents: i.priceCents,
          }))}
        />
      </div>
    </section>
  );
}
