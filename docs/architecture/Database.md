# Database

PIZZEria's database is **optional**. Without it, the site serves the
static menu from `src/lib/menu-data.ts`.

## Why Firebase Firestore

[Firebase Firestore](https://firebase.google.com/docs/firestore) is a fully managed, scalable NoSQL document database. It is a natural fit for serverless Next.js App Router deployments on Vercel or any containerized environment:

- **No local SQLite lockouts / ephemeral disk issues:** Firestore is cloud-native and serverless.
- **Console UI:** Menu items and categories can also be inspected and edited directly from the Firebase Console dashboard.
- **Generous Free Tier:** Easily covers personal showcase and production restaurant menu traffic on the Spark plan.

## Data Structure

Defined in `src/db/types.ts`:

- **`categories`** (Collection)
  - Document ID: `slug` (e.g. `pizza`, `pasta`)
  - `name` (string)
  - `sortOrder` (number)

- **`menu_items`** (Collection)
  - Document ID: auto-generated string
  - `categorySlug` (string)
  - `name` (string)
  - `description` (string)
  - `priceCents` (number — integer cents to avoid floating-point errors)
  - `sortOrder` (number)

Prices are stored as integer cents; `formatPrice()` in `src/lib/menu-data.ts` handles display formatting.

## Setting up Firebase

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/).
2. Enable **Firestore Database** in production or test mode.
3. Go to **Project Settings → Service Accounts** and click **Generate new private key**.
4. Add credentials to `.env.local` (see `.env.example`):

```bash
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-service-account-email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
```

*(Or set `FIREBASE_SERVICE_ACCOUNT_KEY` with the full raw JSON string).*

5. Seed the database from the static menu:

```bash
npm run db:seed
```

`getMenu()` (`src/lib/get-menu.ts`) automatically fetches from Firebase Firestore once credentials are configured, and falls back to the static menu on any error or when unset.
