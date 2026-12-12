# Personal site (Astro)

A minimal blog, portfolio and CV.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Make it yours

| What                          | Where                      |
| ----------------------------- | -------------------------- |
| Name, intro, email, links     | `src/config.ts`            |
| Blog posts (Markdown)         | `src/content/posts/*.md`   |
| Projects                      | `src/data/work.ts`         |
| CV entries                    | `src/data/cv.ts`           |
| Colors, fonts, spacing        | `src/styles/global.css`    |
| Your domain (for RSS)         | `astro.config.mjs`         |

Add a post by creating a new `.md` file in `src/content/posts/` with `title`, `description` and `date` in the frontmatter. Add `draft: true` to hide it.

Put a `cv.pdf` in `public/` for the CV download link.
