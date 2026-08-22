import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { MENU } from "../src/lib/menu-data";

async function main() {
  const rawServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!rawServiceAccount && !(projectId && clientEmail && privateKey) && !projectId) {
    console.error(
      "Firebase credentials are not set. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY (or FIREBASE_SERVICE_ACCOUNT_KEY) in .env.local first."
    );
    process.exit(1);
  }

  const app =
    getApps().length > 0
      ? getApps()[0]
      : initializeApp(
          rawServiceAccount
            ? { credential: cert(JSON.parse(rawServiceAccount)) }
            : projectId && clientEmail && privateKey
            ? { credential: cert({ projectId, clientEmail, privateKey }) }
            : { projectId }
        );

  const db = getFirestore(app);

  console.log("Connecting to Firestore and seeding initial menu data...");

  // Delete existing categories
  const catsSnap = await db.collection("categories").get();
  const batch1 = db.batch();
  catsSnap.docs.forEach((doc) => batch1.delete(doc.ref));
  await batch1.commit();

  // Delete existing items
  const itemsSnap = await db.collection("menu_items").get();
  const batch2 = db.batch();
  itemsSnap.docs.forEach((doc) => batch2.delete(doc.ref));
  await batch2.commit();

  // Seed categories and items
  let totalItems = 0;
  for (const [catIndex, category] of MENU.entries()) {
    await db.collection("categories").doc(category.slug).set({
      slug: category.slug,
      name: category.name,
      sortOrder: catIndex,
    });

    for (const [itemIndex, item] of category.items.entries()) {
      await db.collection("menu_items").add({
        categorySlug: category.slug,
        name: item.name,
        description: item.description,
        priceCents: item.priceCents,
        sortOrder: itemIndex,
      });
      totalItems++;
    }
  }

  console.log(`Successfully seeded ${MENU.length} categories and ${totalItems} menu items to Firebase Firestore!`);
}

main().catch((err) => {
  console.error("Seeding error:", err);
  process.exit(1);
});
