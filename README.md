# Café Marlow — Demo Site

A Next.js (App Router) demo site for a fictional bistro/café, built as a portfolio piece for pitching restaurant, café, and bar clients.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploy

Push this folder to a GitHub repo, then import it in [Vercel](https://vercel.com) — it'll detect Next.js automatically and deploy for free.

## Structure

- `app/layout.js` — root layout, loads Cormorant Garamond / Manrope / Caveat fonts
- `app/page.js` — the full one-page site (hero, menu, gallery, hours, testimonial, reservation)
- `app/ReservationForm.js` — the reservation form as a client component
- `app/globals.css` — all styling

## To make this real for an actual client

- Swap the gallery placeholders for real interior/food photos
- Wire the reservation form to email/a real reservation system (OpenTable, Resy, or a simple email webhook)
- Replace the placeholder map box with a real embedded Google Map
- Swap the placeholder testimonial and specials board content once you have a real client's menu
