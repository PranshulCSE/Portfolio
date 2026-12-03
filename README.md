# Pranshul — Portfolio (Next.js)

A full-stack portfolio site rebuilt in Next.js (App Router), matching the feature set of the
original Express/EJS `portfolio-base` template: a public site (home, projects, certificates,
skills, contact) plus a password-protected admin CMS (dashboard, project/certificate CRUD,
profile editor, contact-message inbox).

The visual direction is a "code editor / terminal" theme — tabbed navigation styled like open
editor files, a typing-terminal hero, and monospace accents — since that fits an MERN developer
who works daily in VS Code, Cursor, and Judge0.

## Why it differs from the original template

The original template used **local disk storage** (`multer` + `/public/uploads`) for images and
a server-rendered EJS admin. That doesn't work on Vercel, whose serverless functions have no
writable/persistent filesystem. This version keeps the same *features* but swaps the
implementation to be serverless-friendly:

| Original (Express/EJS) | This version (Next.js) |
|---|---|
| Local file uploads via multer | Cloudinary (image URLs stored in MongoDB) |
| Sessions via cookie + server memory | Stateless JWT in an httpOnly cookie (`jose`) |
| EJS templates | React Server Components + Tailwind CSS |
| Custom `authMiddleware.js` | Next.js `middleware.js` (edge) protecting `/admin/*` |

## Tech stack

- **Next.js 14** (App Router, JavaScript)
- **MongoDB Atlas** via Mongoose
- **Tailwind CSS**
- **jose** for JWT signing/verification (edge + Node compatible)
- **bcryptjs** for password hashing
- **Cloudinary** for image uploads

## 1. Install dependencies

```bash
npm install
```

## 2. Set up MongoDB Atlas

1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a database user and allow network access (or `0.0.0.0/0` for simplicity while testing)
3. Copy the connection string (looks like `mongodb+srv://user:pass@cluster.mongodb.net/...`)

## 3. Set up Cloudinary (for image uploads)

1. Create a free account at https://cloudinary.com
2. From the dashboard, copy your **Cloud name**, **API Key**, and **API Secret**

> If you skip this, the site still works — the admin panel's image fields fall back to a plain
> "paste an image URL" input, so you can link to images hosted elsewhere.

## 4. Configure environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=some-long-random-string        # e.g. `openssl rand -hex 32`
ADMIN_USERNAME=pranshul
ADMIN_PASSWORD=choose-a-strong-password    # only used once, by the seed script
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

## 5. Seed the database

This creates your admin login and pre-fills your profile/projects/certificates from your resume
(you can edit everything afterward in `/admin`):

```bash
npm run seed
```

Re-running `npm run seed` is safe — it updates your admin password/profile but **won't
duplicate** projects/certificates if any already exist.

## 6. Run locally

```bash
npm run dev
```

- Public site: http://localhost:3000
- Admin login: http://localhost:3000/admin/login (use the `ADMIN_USERNAME` / `ADMIN_PASSWORD`
  you set in `.env.local`)

## 7. Deploy to Vercel

1. Push this project to a GitHub repo
2. Import it at https://vercel.com/new
3. Add the same environment variables from `.env.local` in the Vercel project settings
   (Settings → Environment Variables)
4. Deploy

After the first deploy, run `npm run seed` **locally** (pointed at your Atlas cluster — it's the
same `MONGODB_URI` either way) to create your admin account and seed content, since the seed
script isn't run automatically during a Vercel build.

## Project structure

```
src/
  app/
    (site)/            # public pages — home, projects, certificates, skills, contact
    admin/              # admin CMS — login, dashboard, CRUD, messages
    api/                # route handlers (REST API used by both site + admin)
  components/           # shared UI (Navbar, cards, forms, admin widgets)
  lib/                  # db connection, auth (JWT), Cloudinary helper
  models/                # Mongoose schemas: Admin, Profile, Project, Certificate, ContactMessage
  middleware.js          # protects /admin/* routes, redirects based on session cookie
  utils/seed.mjs         # one-time/repeatable content seed script
```

## Admin features

- **Dashboard** — quick counts (projects, certificates, messages, unread)
- **Projects** — create/edit/delete, mark as "featured" (shown on homepage), reorder via an
  `order` field, image upload
- **Certificates** — create/edit/delete, image upload
- **Profile** — edit your bio, contact info, socials, skills, education, and experience
  (skills/education/experience use a simple text format described inline in each field)
- **Messages** — view contact-form submissions, mark read/unread, delete

## Notes / things you'll likely want to customize

- The seeded certificates (Cisco, Security Blue Team, Simplilearn) are **placeholders** based on
  the issuers mentioned in your resume — edit them in `/admin/certificates` with your actual
  certificate titles and credential links.
- Add your real GitHub/LinkedIn/LeetCode/GFG URLs and a resume PDF link in `/admin/profile`.
- Add real project screenshots and GitHub/live links in `/admin/projects`.
