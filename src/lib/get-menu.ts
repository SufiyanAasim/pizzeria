import { db } from "@/db/client";
import { MENU, type MenuCategory } from "./menu-data";
import type { DbCategory, DbMenuItem } from "@/db/types";

/**
 * Reads the menu from Firebase Firestore when configured, otherwise serves the
 * static fallback so the site never breaks without a database.
 */
export async function getMenu(): Promise<MenuCategory[]> {
  if (!db) return MENU;

  try {
    const catsSnapshot = await db.collection("categories").orderBy("sortOrder", "asc").get();
    if (catsSnapshot.empty) return MENU;

    const cats: DbCategory[] = catsSnapshot.docs.map((doc) => ({
      slug: doc.id || doc.data().slug,
      name: doc.data().name,
      sortOrder: doc.data().sortOrder ?? 0,
    }));

    const itemsSnapshot = await db.collection("menu_items").orderBy("sortOrder", "asc").get();
    const items: DbMenuItem[] = itemsSnapshot.docs.map((doc) => ({
      id: doc.id,
      categorySlug: doc.data().categorySlug,
      name: doc.data().name,
      description: doc.data().description,
      priceCents: doc.data().priceCents,
      sortOrder: doc.data().sortOrder ?? 0,
    }));

    return cats.map((c) => ({
      slug: c.slug,
      name: c.name,
      items: items
        .filter((i) => i.categorySlug === c.slug)
        .map((i) => ({
          name: i.name,
          description: i.description,
          priceCents: i.priceCents,
        })),
    }));
  } catch (err) {
    console.error("Error fetching menu from Firebase Firestore:", err);
    return MENU;
  }
}
