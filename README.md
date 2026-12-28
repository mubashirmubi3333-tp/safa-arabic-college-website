# Safa Arabic College — Official Public Website

University-model public website for **Safa Arabic College, Pookkattiri, Edayur P.O., Valanchery, Malappuram – 676552, Kerala** (Affiliated to the **University of Calicut**, AISHE Code: `C-62231`, Estd. `1998`).

## Highlights
- **Royal Burgundy Design System** (`#0C0C14`, `#44142C`, `#642444`, `#E4E4EC`, `#FFFFFF`) matching the Safa Student Portal.
- **Bilingual (English / മലയാളം)** instant switcher with saved preference.
- **Verified University of Calicut Programme**:
  - BA Afsal-ul-Ulama in Arabic (Honours) — 40 approved seats (FYUGP)
- **Career & Higher Studies Scope Explorer** (Higher Studies, India & Kerala Careers, Gulf & International, Competitive Exams).
- **Live Portal Integration** (read-only public REST fetch from `safa-arabic-edu-hub` Firebase for approved Notices and Arabic Day `Team Ar-Raad` vs `Team Al-Barq` house standings).
- **Admissions Guide & Quick Enquiry** (opens pre-filled official email or copies enquiry text).
- **Real Campus & Outreach Gallery** with lightbox viewer + direct Instagram link.
- **SEO & Accessibility**: Semantic HTML5, Open Graph, JSON-LD `CollegeOrUniversity` schema, `robots.txt`, `sitemap.xml`, keyboard-friendly navigation.
- **University-Style Portal Access**: Prominent **Student Portal** link (`https://safa-arabic-college-portal.safacollege.workers.dev`), plus a discreet **Staff Login** modal (footer & mobile drawer footer) opening the separate existing `teacher.html` and `admin.html` routes (`rel="nofollow"`) without combining or replacing authentication systems.

## Structure
- `wrangler.jsonc` — Cloudflare Workers static asset configuration (`./public`).
- `public/index.html` — Main single-page university-model website.
- `public/assets/style.css` — Vanilla CSS design system and responsive layouts.
- `public/assets/app.js` — Bilingual engine, live Firebase sync, interactivity.
- `public/assets/{logo,campus,outreach}.jpg` — Official emblem and campus photographs.

## Deploying on Cloudflare Workers
Connect this repository in Cloudflare Dashboard → **Workers & Pages** → **Create** → select `safa-arabic-college-website`. No build command is needed; static files are served directly from `./public`.

## Items Easy to Update Later
In `public/index.html` and `public/assets/app.js`:
- Principal portrait photo (`public/assets/principal.jpg`) & custom message
- Faculty directory profiles
- Official WhatsApp enquiry number (if desired)
- Additional campus & event gallery images
- Custom domain URL in `public/robots.txt`, `public/sitemap.xml`, and `og:url`
