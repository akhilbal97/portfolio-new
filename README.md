# Portfolio

Personal portfolio site built with Next.js 16 (App Router) and Tailwind CSS 4.

## Editing content

All site content lives in [`src/content/profile.ts`](src/content/profile.ts):
name, role, location, tagline, about and contact links.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Structure

- `src/app/page.tsx`: the single-page layout (hero, about, contact)
- `src/app/layout.tsx`: root layout and page metadata
- `src/app/globals.css`: theme colors (light and dark)
- `src/content/profile.ts`: site content
