# Leith_Studios

Portfolio site for Leith Studios — interiors, brand and digital. No shop.

## Pages

- `/` — Home (hero, clients, work categories, about, process, contact)
- `/work` — Portfolio grid with Interiors / Brand / Digital
- `/work/[slug]` — Project detail (sticky hero + scrolling colour panel)
- `/about` — Studio / process
- `/contact` — Studio details + enquiry form (`mailto:hello@leithstudios.com`)

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Inter

Visual language matches [studio-gallery](https://studio-gallery.apps.grok.bot) / nicholasleith.com: sticky header, right slide-in menu with Work sub-nav, keylines, split rows, reveal-on-scroll.

## Local

```bash
npm install
npm run dev
```

```bash
npm run build
```

Static export lands in `out/` for Cloudflare Pages.

## Assets

Imagery is placeholder until real photography is supplied. Swap via `PlaceholderMedia` usages and `/public` as needed.

Contact: `hello@leithstudios.com` (forwards to nick@nicholascumbers.com).
