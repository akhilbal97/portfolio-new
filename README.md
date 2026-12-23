# Portfolio

Personal portfolio site built with Next.js 16 (App Router) and Tailwind CSS 4.

## Editing content

All site content lives in [`src/content/profile.ts`](src/content/profile.ts):
name, tagline, about, experience, projects, education, skills and contact links.
Entries marked `TODO` are placeholders.

To offer a resume download, add the PDF at `public/resume.pdf`. The
"Download resume" button appears automatically once the file exists.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Structure

- `src/app/page.tsx`: the single-page layout (hero, about, resume, contact)
- `src/app/layout.tsx`: root layout and page metadata
- `src/app/globals.css`: theme colors (light and dark)
- `src/content/profile.ts`: site content
