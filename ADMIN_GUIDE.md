# Carnaval da Chittagong College — Admin Console Guide

The festival site is a static React app, but **all of its content comes from one
editable document** stored in Supabase (a hosted Postgres + Auth + file storage
service). The **Admin Console** at `/admin` edits that document. No code, no
Git, no rebuild — press **Save & Publish** and the whole site updates live.

---

## 1 · One-time setup (site owner, ~10 minutes)

### Step 1 — Create a Supabase project
1. Go to <https://supabase.com> and sign up (free tier is enough).
2. **New project** → name it e.g. `cdcc-site` → pick the Singapore/closest region → set a strong database password (you won't need it day-to-day) → wait for provisioning (~2 min).

### Step 2 — Create the tables & security rules
1. In the Supabase dashboard, open **SQL Editor** → **New query**.
2. Paste the entire contents of [`supabase/schema.sql`](supabase/schema.sql) and press **Run**.
3. It creates: the `site_content` table (the single published content document), the `site-images` public bucket (uploaded photos), and Row Level Security policies — **everyone can read the site; only signed-in committee accounts can change it.**

### Step 3 — Create committee accounts
1. **Authentication → Users → Add user → Create new user**.
2. Enter each committee member's email + a password, and tick **Auto Confirm User**.
3. Hand each person their login. Only trusted committee members should get one — any account can publish the whole site.

### Step 4 — Connect the site
1. **Project Settings → API** → copy **Project URL** and the **anon / public** key (NOT `service_role`).
2. For local testing: `cp .env.example .env.local`, paste both values in, restart `npm run dev`.
3. For production (Vercel): Project → **Settings → Environment Variables** → add
   `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Production + Preview + Development), then **redeploy**.

### Step 5 — Verify
1. Open `https://your-domain/admin` → sign in with a committee account.
2. Change something harmless (e.g. Festival Basics → edition) → **Save & Publish**.
3. Open the homepage in another browser/tab — the change is live. (Open tabs sync live via realtime; a refresh always shows the newest version.)

---

## 2 · The committee's 2-minute guide

1. Go to **`/admin`** and sign in.
2. Pick a section in the sidebar — everything is grouped and labelled:

| Section | What you can change |
| --- | --- |
| Festival Basics | **Registration & Tickify Portal Status** (Not Opened Yet vs. Registration Open — hides all Tickify sections/buttons site-wide while keeping Group Segment Pre-Registration live, or turns everything on with one click), festival name, edition, tagline, dates & venue text, the **countdown target**, the **Tickify registration link**, prize pool, footfall, institutions — plus the top **Announcement Ribbon** |
| Social Links | Facebook / Instagram / YouTube / … URLs in the footer & menu |
| The Four Houses | Club names, short names, house names, mottos, sigils, logos, lore, achievements, points, members, links — and each house's **Chronicle** (leaders, portraits, pillars, photo moments) |
| Segments & Trials | Every competition: name, host house, **trial group** (Group / Solo / Online — this decides which banner it appears under on the Segments page), **pre-registration link** (Group Segments only — powers the “Pre-Register” button beside “TBA” on the Segments page), subject category, prize, team size, venue, date/time, description, rules, judging criteria, tags, featured flag. Three counters at the top show exactly which segments are in each banner |
| Schedule & Arenas | The two-day schedule (days, dates, events, times, venues, types) and the campus venue records powering the arena map. Leave every **time as “TBA”** until the hour is fixed — the public schedule prints “TBA” until then, never a guessed time |
| Sponsors & Brands | Tier names, pitches, perks, **brand names at each tier**, card styling |
| Small Council | The Chief Patron card + every organizer (name, role, quote, portrait, contact links) |
| FAQs & Sorting Quiz | The home-page FAQ accordion + the House Sorting quiz questions |
| Realm Map | Seat names, aliases, blurbs and pin positions on the Menu map |
| Page Headers | The photo banner (image / eyebrow / headline / intro) on the Clubs, Segments, Sponsorships and Organizers pages |
| SEO & Sharing | What Google & social apps show for every page (title, description, keywords, share image) |
| Theme & Colors | Default snowfall; the site's full accent palette (background, cards, borders, accent teal, silver headings, body text) |

3. Type your changes into the forms. **Nothing goes live until you press
   Save & Publish.** A gold bar appears at the bottom whenever you have
   unpublished changes; “Discard” throws them away.
4. Images (logos, portraits, gallery photos): click **Upload** next to any
   image field — it goes to the site's storage bucket and is resized nowhere —
   or paste an existing path like `/images/council/person.webp`. Keep images
   under 5 MB; landscape photos for headers should be ≥ 1600 px wide.
5. **Save & Publish** section has extras:
   - **Download backup** — a full `.json` snapshot of the site content. Keep one before any big change.
   - **Restore from backup** — loads a snapshot back into the editor (still needs Save & Publish).
   - **Danger zone → Reset to factory defaults** — wipes every edit and restores the original built-in copy.

### Good to know
- **Multiple editors at once:** if someone else publishes while you're editing, your unsaved draft is never overwritten — but when in doubt, save first, then hard-refresh (`Ctrl+F5`).
- **Password changes:** in Supabase → Authentication → Users → select the user → send a password-reset or set a new one.
- **Wrong edit published?** Restore the last backup (see above), or fix the field and re-publish.
- **Preview mode:** if `/admin` opens with a yellow “Preview mode” banner, the site isn't connected to the database yet — ask the owner to finish Step 1–4.

---

## 3 · What the admin does *not* control (yet)

- **Layout & artwork** — section order, decorative copy baked into page design (e.g. flourishes, fixed decorative headings) and the crest artwork itself. Those are part of the design system, edited in code.
- **The Golden Lamp gold theme** — it's a separate hand-tuned palette the accent-color overrides don't touch.
- **Static HTML head tags** — per-route Open Graph tags baked at build time (until the next deploy they describe the site as shipped; the runtime SEO applies to everyone browsing live).

---

## 4 · Troubleshooting

| Symptom | Fix |
| --- | --- |
| `/admin` shows “Preview mode” banner | Env vars missing/redeployed without them — see Step 4. |
| Can’t sign in (“Invalid login credentials”) | Wrong password or the user wasn’t auto-confirmed — check Authentication → Users. |
| “row-level security policy violated” on save | You’re signed out or the policies weren't installed — re-run `supabase/schema.sql`, sign in again. |
| Uploaded image doesn’t appear | Bucket missing/not public — re-run the storage part of `schema.sql`. |
| Site still shows old text | Hard-refresh; check the Publish toast said “Published”; check Supabase table `site_content` has row `published`. |
| Accidentally deleted everything | PublishSection → Restore from your latest backup `.json`. |
