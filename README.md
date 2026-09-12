# Aqua A2Z — SEO-first RO & Water Solutions Website

Built with Next.js + React and designed for Vercel.

## 1. Before launch — replace business details

Edit `data/site.ts`:
- `phone`
- `whatsapp`
- `email`
- `address`
- `url`

Also update the store hours in `app/contact/page.tsx`.

## 2. Install and run

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## 3. Deploy to Vercel

Push this folder to GitHub, import it into Vercel, and deploy. No backend/database is required.

## 4. SEO included

- Server-rendered Next.js pages
- Unique metadata for products, services and locations
- `sitemap.xml`
- `robots.txt`
- LocalBusiness JSON-LD
- Canonical URL
- English/Marathi/Hindi UI
- Browser-language detection + saved language preference
- Location/service landing pages
- Internal linking
- Mobile responsive layout

## Important SEO note

Do not create hundreds of thin city pages just to target keywords. Keep location pages for areas you genuinely serve and add real local information, service availability, landmarks/coverage, photos and customer FAQs over time.

## Recommended Google setup after deployment

1. Verify the domain in Google Search Console.
2. Submit `/sitemap.xml`.
3. Create/claim the real Google Business Profile for Aqua A2Z.
4. Keep the business name, phone, address and hours consistent across the website and Google Business Profile.
5. Add real store/service photos and genuine reviews.
6. Add a Google Maps link/embed after the exact store address is finalized.

## Language/SEO architecture

The UI automatically chooses English, Marathi or Hindi based on the browser language and lets users switch manually.

For stronger multilingual SEO later, consider separate locale routes such as:
- `/en/...`
- `/mr/...`
- `/hi/...`

That gives search engines distinct URLs for each translated page. The current version is intentionally simple and backend-free.
