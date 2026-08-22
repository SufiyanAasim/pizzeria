# Deployment

PIZZEria is built for [Vercel](https://vercel.com), the natural fit
for a Next.js App Router project.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, **Add New Project** and import the repository.
   Framework preset is auto-detected as Next.js — no build command
   overrides are needed.
3. Add environment variables under **Settings → Environment
   Variables** (optional — omit to run static-only):

   | Variable                | Required | Description                     |
   | ----------------------- | -------- | -------------------------------- |
   | `FIREBASE_PROJECT_ID`   | No       | Firebase Project ID              |
   | `FIREBASE_CLIENT_EMAIL` | No       | Firebase service account email   |
   | `FIREBASE_PRIVATE_KEY`  | No       | Firebase private key string      |
   | `ADMIN_PASSWORD`        | No       | Enables `/admin` menu editing    |

4. Deploy. Every push to `main` deploys to production; every other
   branch/PR gets a preview deployment.

## Why Firebase Firestore on Vercel

Vercel's serverless functions run on a read-only, ephemeral
filesystem — a local SQLite file cannot durably persist writes, and
different invocations do not share the same disk. Firebase Firestore solves this
by being a network-accessible cloud database; see
[Database.md](../architecture/Database.md) for details.

## Environment parity

| Environment                      | Menu source                                   |
| -------------------------------- | ---------------------------------------------- |
| Local, no `.env.local`           | Static (`src/lib/menu-data.ts`)                |
| Local, with Firebase vars        | Firebase Firestore                             |
| Vercel, no env vars set          | Static                                         |
| Vercel, with Firebase vars set   | Firebase Firestore                             |

## Other hosts

Because the app has no server-only APIs beyond the optional Firebase
Firestore call, it can also be hosted on Docker, Netlify, Render, Railway, or VPS.
