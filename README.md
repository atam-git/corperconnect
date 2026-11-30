# Corpers Connect

Clickable front-end prototypes of Corpers Connect: a social network and a hiring and opportunity marketplace (jobs, items, accommodation, events) for NYSC corps members.

**Version 2 (30 Nov 2026) adds hiring.** The approved first version is the git tag `demo-locked-2026-11-22`. Version 2 follows the product compromise with the boss: two kinds of account (corper and business), only approved businesses post jobs, corpers apply with one tap, businesses can also search corpers who are open to work, and chat exists only between a corper and a business.

No build step. Sample data only; nothing is saved or sent.

| Page | File | What it is |
|---|---|---|
| Member app | `index.html` | The mobile-first member app. Responsive: phone, tablet, desktop |
| Admin console | `admin.html` (`/admin`) | Desktop-first admin prototype with login, role switcher, verification review with ID viewer, moderation, listings, communities, announcements, camp schedules, support, analytics with the feed mix cap, settings, audit log, and admins, roles and permissions |
| Landing page | `landing.html` (`/landing`) | Public marketing page. Version 2 (30 Nov 2026) gives social and jobs equal weight, with separate corper and business journeys and a hiring section |
| Info pages | `info.html` (`/terms`, `/privacy`, `/guidelines`, `/safety`, `/help`, `/contact`, `/about`) | Terms, privacy, guidelines, safety tips, help centre, contact |
| Status pages | `404.html`, `maintenance.html`, `error.html` | Not found, maintenance and error pages |

- Sample media lives in `media/` (photos from picsum.photos, portraits from randomuser.me, short CC0/test videos). `media/id/` holds clearly fake sample ID cards for the admin review demo. Swap in real content before any public demo.
- Admin prototype: sign in with any email and any 6-digit code. Use "Demo: view as" at the top to switch roles and see how pages and buttons follow permissions.
- Deploy: import this repo in Vercel and click Deploy. `vercel.json` sets clean URLs and routes.

## Hiring (version 2)

The new code lives in `hiring.js` (loaded after the main script in `index.html`). The rest of the app changed only where the new flow touches it.

**As a corper** (Skip and explore as a demo corper)
- Bottom nav is Home, Community, **Jobs**, Explore, Profile. Create is now the floating **+** on Home (and a Create post entry in the desktop sidebar). The Create sheet no longer offers jobs.
- **Jobs** tab: open-to-work switch, hiring profile, type filters, jobs from approved businesses. Job pages show the business and an **Apply** button instead of a phone number.
- First **Apply** asks for the hiring profile (degree, school, skills), then sends. **My applications** (Jobs tab, top right, or Profile) shows New, Shortlisted, Not selected, Hired, and lets you withdraw.
- **Messages** icon in the Jobs top bar (next to My applications), with an orange unread count that also shows on the **Jobs** tab. Notifications show an orange count too. Corpers can reply to a business, not start a chat.

**As a business** (Skip and explore as an approved business, or sign up from the welcome screen)
- Sign-up goes to a pending screen. Staff approve it in the admin console (Businesses). The pending screen has a demo skip.
- Nav is My jobs, Applicants, Find talent, Chat, Business. Three open jobs are free. Posting needs pay and a closing date, and blocks "pay to apply" wording.
- **Applicants:** shortlist, not selected, hired, and Message (starts the chat).
- **Find talent:** search by degree, place, skill and school. Only corpers who turned on Open to work appear, with a shortened name. Invite to apply. Try Chemical Engineering in Lokoja.

**In the admin console** (sign in with any email and password)
- New **Businesses** screen and permission `BUSINESSES_REVIEW`: a queue of sign-ups, a risk warning for businesses with no registration number, and approve, reject or suspend with a reason.

Updated 30 Nov 2026: Explore no longer has a Jobs tab, a "Jobs for you" section or a Jobs search chip. The "3 new posts" pill is hidden. On phones `#app` is `position:fixed` so the bottom nav and the + button stay inside the visible window of an installed app.
