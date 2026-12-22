# BLITZ by MAISANGO TECHNOLOGIES — MVP starter

This is a mobile-responsive static website prototype for the BLITZ career and opportunity platform.

## Included
- Responsive homepage and navigation
- Searchable demo opportunity cards
- Category and work-mode filters
- Career-centre, employer and community sections
- No backend, account system, live vacancies or payment processing

## Run locally
Open `index.html` in a browser. For a local development server, use Python:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Before public launch
1. Replace all fictional demo listings with opportunities checked against official sources.
2. Replace `hello@YOURDOMAIN.com` with a real company email.
3. Replace the WhatsApp placeholder URL with an official community invite.
4. Add approved Privacy Policy, Terms of Use, Cookie Notice and contact details.
5. Add a secure backend, administrator login, moderation workflow and database before accepting user accounts or employer submissions.
6. Configure HTTPS, backups, security monitoring and analytics.
7. Confirm the company and BLITZ brand names are legally cleared before publishing as registered entities.

## Suggested next technical phase
Use a managed PostgreSQL backend (e.g. Supabase), a web application framework (e.g. Next.js), and later a shared React Native/Expo mobile app. Keep the job records and verification workflow in one shared backend.

## Brand
- Parent: MAISANGO TECHNOLOGIES (proposed; registration/name clearance pending)
- Product: BLITZ (proposed; trademark/domain clearance pending)
- Primary navy: #10243F
- Gold: #E9B65A
- Light background: #F5F7FA

This prototype is provided as a starting point, not a production-ready recruitment platform.

## Pro upgrade notes
- Sticky blurred header, search-led hero, "how it works", FAQ, richer footer
- Listings: save/bookmark (kept in the browser), sort, result count, detail dialog replacing alert()
- Accessibility: skip link, visible focus, aria-pressed filters, reduced-motion support
- SEO: description and Open Graph tags, SVG favicon
- Edit listings in jobs.js. Set CONTACT_EMAIL (and optional FORM_ENDPOINT) at the bottom of app.js
- privacy.html and terms.html are draft templates: fill the [brackets] and get a lawyer to review
- Still to do before launch: see the checklist above (email, WhatsApp link, verified listings, legal pages)
