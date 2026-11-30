# portfolio

My site: the portal at `/`, the portfolio at `/portfolio`, the blog at `/blog`.
Live at https://parjanya.vercel.app, deployed by Vercel from `main`.

Next.js (App Router), Tailwind v4, tRPC + Prisma for views/likes/comments, Notion for blog posts.

## Running it

```
pnpm install
pnpm dev
```

Only run one `pnpm dev` at a time in this folder. Two dev servers share `.next` and corrupt it.
If pages load without styles or a route 404s on its JS, stop the server, `rm -rf .next`, start again.

`pnpm build` is the real check before merging (same as Vercel).

## .env

```
DATABASE_URL            postgres, for views / likes / comments
NOTION_TOKEN            Notion integration secret
NOTION_DATABASE_ID      the blog database
SPOTIFY_CLIENT_ID       "currently listening" card
SPOTIFY_CLIENT_SECRET
SPOTIFY_REFRESH_TOKEN   get a new one via /api/spotify/callback if it stops working
SPOTIFY_REDIRECT_URI
```

Same values go in Vercel's project settings.

## Writing a blog post

In the Notion database, a post needs:

- **Title**, **Slug** (the URL), **Date**, **Excerpt**
- **Cover**: either a filename in `public/images/blog/` (e.g. `3am.jpg`) or a full image URL (Cloudinary works)
- **Published** ticked: the post page exists
- **Seen** ticked: it shows up in the blog list

The list refreshes about once a minute. Card colours come from the cover automatically.

## Where things live

- Portal: `src/app/page.tsx`
- Portfolio sections: `src/app/portfolio/`. Content is inline in each file:
  - experience: `timeline.tsx`
  - skills: `skills.tsx`
  - certificates: `Certifications.tsx`
  - projects: `projects.tsx` (add a screenshot later by setting `src: "/images/projects/<name>.png"`)
  - about cards: `cards/`
- Blog list and post pages: `src/app/blog/`
- Notion fetching: `src/lib/notion.ts`, `src/lib/getAllPosts.ts`, `src/lib/getAllPostPreviews.ts`
  (requests go 3 at a time with retries because Notion rate-limits; don't switch back to firing them all at once)
- Colours, fonts, shared styles (`panel`, `btn-primary`, `section-title`, …): `src/styles/globals.css`
- Database schema: `prisma/schema.prisma`
