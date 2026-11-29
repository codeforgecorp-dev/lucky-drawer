# 🎁 Luck Now! (Lucky Drawer)

> **Host hype giveaways, share your link, and pick lucky fans!**  
> A full-stack Next.js web application built for creators, influencers, and community hosts to manage giveaways, collect participant entries via custom links, and execute fair lucky draws.

---

## 📌 Project Overview

**Luck Now!** streamlines giveaway management for online creators:
1. **Creator Dashboard**: Creators set up and manage custom giveaways and prize pools.
2. **Public Entry Link**: Fans enter their details (name, email, social handle) via a dedicated giveaway URL.
3. **Winner Draw Engine**: Hosts can randomly select verified winners with ticket numbers directly from their dashboard.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org) 16.4.6 (App Router, Turbopack)
- **Frontend**: [React](https://react.dev) 19.3.0
- **Styling**: [Tailwind CSS](https://tailwindcss.com) 4.3.3 with custom Google Fonts (*Sora*, *DM Sans*, *Geist*)
- **Icons**: `lucide-react` & `react-icons`
- **Authentication**: [Clerk](https://clerk.com) (`@clerk/nextjs` 7.10.10)
- **Database & ODM**: [MongoDB](https://www.mongodb.com) via [Mongoose](https://mongoosejs.com) 9.13.1
- **Local Tunneling**: `ngrok` (for testing Clerk webhooks locally)

---

## 📁 Repository Structure

```
lucky-drawer/
├── app/
│   ├── api/
│   │   ├── route.js                  # API route placeholder
│   │   └── webhooks/
│   │       ├── route.js              # Webhook placeholder
│   │       └── clerk/route.js        # Clerk webhook listener (verifies signature)
│   ├── components/
│   │   ├── Hero.js                   # Landing hero banner with CTAs & workflow steps
│   │   └── Navbar.js                 # Responsive header with logo & Clerk auth controls
│   ├── dashboard/
│   │   └── page.js                   # Creator admin dashboard (tabs: Draws & User Settings)
│   ├── models/
│   │   └── users.js                  # User schema placeholder for Mongoose
│   ├── favicon.ico / icon.svg        # App icons
│   ├── globals.css                   # Tailwind v4 configuration & font variables
│   ├── layout.js                     # Root layout wrapped in ClerkProvider
│   └── page.js                       # Home landing page (Navbar + Hero)
├── public/                           # Static assets & SVG icons (logo.svg, etc.)
├── middleware.ts                     # Clerk middleware protecting /dashboard(.*)
├── next.config.mjs                   # Turbopack CSS rules
├── package.json                      # Dependencies and scripts
└── tsconfig.json / jsconfig.json     # TypeScript/JavaScript configs with @/* alias
```

---

## 🚦 Current Implementation Status

| Feature / Area | Status | Description |
| :--- | :---: | :--- |
| **Landing Page UI** | ✅ Complete | Branded hero, feature cards, and responsive navigation. |
| **Authentication Shell** | ✅ Complete | Clerk `<ClerkProvider>`, sign-in/up modal triggers, user avatar button. |
| **Route Protection** | ✅ Complete | Next.js middleware guards `/dashboard(.*)` with `auth.protect()`. |
| **Creator Dashboard UI** | 🟡 Mocked | Visual layout and tabs exist, but statistics, giveaway cards, and entries use static dummy data. |
| **Database Connection** | 🔴 Not Started | Mongoose is installed, but no connection helper (`lib/db.js`) or schemas exist yet. |
| **Clerk User Sync** | 🟡 In Progress | Webhook verification is scaffolded in `api/webhooks/clerk`, but database user upsert is not implemented. |
| **Giveaway CRUD APIs** | 🔴 Not Started | Endpoints to create, update, list, and delete giveaways do not exist yet. |
| **Public Entry Page** | 🔴 Not Started | Fan-facing entry form page (e.g., `/draw/[id]` or `/giveaway/[slug]`) is not built yet. |
| **Winner Draw Logic** | 🔴 Not Started | Button exists on the dashboard, but random selection logic is not implemented. |

---

## ⚙️ Getting Started

### 1. Prerequisites
- **Node.js** 20.x or higher
- **npm**, **yarn**, **pnpm**, or **bun**
- A **Clerk** account ([clerk.com](https://clerk.com))
- A **MongoDB** database instance (local or MongoDB Atlas)

### 2. Environment Variables
Create a `.env.local` file in the root directory:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SIGNING_SECRET=whsec_...

# Database
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/lucky-drawer?retryWrites=true&w=majority

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Installation & Local Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To test Clerk webhooks locally:
```bash
# Forward port 3000 using ngrok
npx ngrok http 3000
```
Add `https://<your-ngrok-subdomain>.ngrok-free.app/api/webhooks/clerk` as an endpoint in your Clerk Dashboard under **Webhooks**.

---

## 📋 Implementation Roadmap / Next Steps

When resuming development, follow this sequence:

### Phase 1: Database Setup & Clerk User Sync
- [ ] Create `lib/db.js` with a cached Mongoose connection pattern for Next.js.
- [ ] Create `app/models/users.js` (or `models/User.js`) schema:
  - `clerkId`, `email`, `name`, `avatarUrl`, `socialLinks`, `createdAt`.
- [ ] In `app/api/webhooks/clerk/route.js`:
  - Handle `user.created`, `user.updated`, and `user.deleted` events to upsert/delete user records in MongoDB.
  - Fix error handling to return an appropriate `NextResponse.json({ error: ... }, { status: 400/500 })`.

### Phase 2: Giveaway & Entry Schemas
- [ ] Create `Giveaway` schema (`models/Giveaway.js`):
  - `creatorId`, `title`, `description`, `prize`, `slug`, `status` (`active`, `closed`, `drawn`), `endsAt`, `winnerCount`, `createdAt`.
- [ ] Create `Entry` schema (`models/Entry.js`):
  - `giveawayId`, `ticketNumber`, `name`, `email`, `socialHandle`, `status` (`eligible`, `winner`, `disqualified`), `enteredAt`.

### Phase 3: Dynamic Creator Dashboard
- [ ] Replace static cards in `app/dashboard/page.js` with live server/client data:
  - Create `/api/giveaways` (`GET`, `POST`).
  - Wire up "+ New Giveaway" modal or dedicated form page (`/dashboard/new`).
  - Wire up dynamic statistics (Total Draws, Total Entries, Active Giveaways).
  - Load real entries for each selected giveaway.

### Phase 4: Public Fan Entry Flow
- [ ] Create public entry page: `app/draw/[slug]/page.js` (or `/giveaway/[id]`).
- [ ] Form for fans to enter: full name, email, and social handle.
- [ ] Prevent duplicate entries (e.g. Unique index on `giveawayId` + `email`).
- [ ] Generate entry ticket number (e.g. `#LN-1001`) and display success confirmation screen with social share buttons.

### Phase 5: Winner Selection Algorithm
- [ ] Implement secure random draw endpoint: `POST /api/giveaways/[id]/draw`.
- [ ] Select `n` random winners from eligible entries using cryptographic random selection.
- [ ] Update winner entry status to `winner` and giveaway status to `drawn`.
- [ ] Add celebratory UI in the dashboard when drawing winners (confetti, winner card).

### Phase 6: Polish & Minor Fixes
- [ ] Replace hardcoded `http://localhost:3000/dashboard` in `Navbar.js` with relative `/dashboard`.
- [ ] Fix Hero CTA linking to external Clerk dev instance (`https://main-gull-3262.accounts.dev/...`) to use `/dashboard` or standard sign-in.
- [ ] Create missing placeholder pages for `/about` and `/contact`.
- [ ] Clean up empty files (`app/api/route.js`, `app/api/webhooks/route.js`).
