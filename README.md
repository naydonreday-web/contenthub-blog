# Blog

ContentHub: an editorial blog and media site. Home page with a large featured
story and a "Featured Posts" rail, "Continue reading" for half-read articles
(with minutes left), latest posts, browse by topic, a newsletter band and the
latest podcast episodes; a paginated, filterable blog (category tabs, tag
chips, sort and page all in the URL); article pages with read time, a reading
progress bar, "resume where you left off", sticky table of contents, share
rail, bookmarks, rich blocks, author box and related posts; topic
(`/topics/:id`) and tag (`/tags/:tag`) landing pages; a Resources hub of
downloadable templates and guides with type tabs and a sample download form;
podcast pages (`/podcasts`, `/podcasts/:show`) with a sticky mini player that
keeps playing across pages; saved posts (`/saved`); Newsletters;
a search palette (Ctrl/Cmd K or `/`); a dark mode; a 404 page; and a live
[style guide](/styleguide) (`/styleguide`, also linked in the footer).

## Run it

```sh
bun install
bun run dev        # http://localhost:5186 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/blog/index.js (Worker)
```

## Edit it

- `src/data.ts` holds all content: site name and nav, categories, authors,
  newsletters and posts. Posts are typed data, not MDX. A post `body` is a list
  of blocks: `p`, `h2`, `h3`, `quote`, `image`, `code`, `callout`
  (`info`/`tip`/`warning`), `list` and `stat`. Inline text supports `**bold**`,
  `` `code` `` and `[links](https://...)`. `h2`/`h3` feed the table of contents.
  Set `hero: true` on the home page lead story and `featured: 1..5` for the rail.
- Images: `PHOTOS` in `src/data.ts` is the one place photo paths live (files in
  `public/images`). Replace those files or paths with your own photography. A
  cover can also be `{ art: n }`, a generated SVG composition from
  `src/components/Cover.tsx`, so a post never needs an image file.
- `src/styles.css` holds the tokens as raw CSS variables in two blocks, light
  (`:root`) and dark (`[data-theme='dark']`), mapped onto Tailwind utilities
  with `@theme inline` (`bg-bg`, `text-ink`, `ring-line`...). White canvas,
  ink `#111`, brand blue `#0b6cf2` for filled buttons, a slightly deeper
  `accent` for links and labels (AA contrast), hairline `#e6e6e6`, radii
  (8px controls, 12px cards, 16px media, 20px dialogs), tinted shadows,
  motion durations, and Plus Jakarta Sans. The theme toggle (header, mobile
  menu) is remembered in localStorage; until used, the OS setting applies.
  `index.html` sets the theme before first paint. Two utilities carry the hover motion: `title-link`
  (underline that grows from the left) and `zoom-media` (slow image zoom), both
  triggered by a parent `.group`.
- `src/components/` are the pieces, all shown at `/styleguide`: `ui.tsx`
  (Container, Button with `loading`, IconButton, Spinner, Input, Field,
  Select, Check/Checkbox, Chip, ChipLink, Tabs, Eyebrow, Badge, Avatar,
  SectionHeading, ArrowLink, PageHeader, EmptyState, ProgressBar, Kbd,
  Pagination), `Dialog` (the one overlay: Esc, scrim click, focus trap and
  restore, scroll lock), `Toaster`, `ThemeToggle`, `BookmarkButton`, `Cover`,
  `PostCard` (card, rail row, list item, byline), `PostGrid`, `Blocks`,
  `Toc`, `ReadingProgress`, `ContinueReading`, `Resource` (card + sample
  download dialog), `Podcast` (PlayButton, EpisodeRow, Equalizer,
  MiniPlayer), `SearchOverlay`, `Newsletter`, `Nav`, `Footer`, `Reveal`.
- `src/pages/` are the screens: `Home`, `Listing` (blog), `Article`, `Topic`
  (topic and tag), `Resources`, `Podcasts` (index and show), `Saved`,
  `Newsletters`, `NotFound`, `StyleGuide`.
- `src/lib/` holds the state: `storage.ts` (a tiny persisted store used for
  theme, bookmarks, reading progress, the player and the download lead),
  `player.ts` (global podcast player), `meta.ts` (per-route title and
  share-card tags), `params.ts` (`?page=` and filter URLs), `motion.ts`
  (motion tokens mirrored from the CSS).
- Resources and podcasts live in `src/data.ts` too (`RESOURCES`, `SHOWS`,
  `EPISODES`). Episodes have no audio in this template, so the player runs a
  clock; set `audio` on an episode and drive an `<audio>` element from
  `lib/player.ts` for real playback. Listing page size is `PAGE_SIZE`.
- Motion uses `motion`: page transitions, staggered hero entrance, scroll
  reveals, animated filter grid, overlays. `prefers-reduced-motion` is
  respected.
- `src/worker/index.ts` is the Cloudflare Worker:
  - `POST /api/subscribe` validates `{ email, lists }` and acknowledges;
    connect it to your email provider (key in Sites -> Secrets) or D1.
  - `POST /api/resources/:id/download` validates sample form details and returns
    the public `/api/resources/:id/file` URL. Files are generated from each
    resource's outline and are not private. Details are remembered only in this
    browser; no email is sent. For private downloads, use Sites auth and R2 and
    check authorization before serving file contents.
  - `GET /rss.xml` (optionally `?topic=ai`), `/feeds/:show.xml` (podcast
    feed with iTunes tags), `/sitemap.xml` and `/robots.txt`.
  - For every HTML page it rewrites the title, description and Open Graph /
    Twitter tags for that URL (article cover as the share image) and returns
    status 404 for unknown URLs, so crawlers and link previews see the right
    card without running JavaScript.

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool (or the Sites API) from this directory.
