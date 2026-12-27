# zuhair.fi

The personal site of Mohammad Zuhair Khan: <https://zuhair.fi>. Built with [Astro](https://astro.build) and served by GitHub Pages.

## Run it

Needs Node 22.12 or newer.

```bash
npm ci
npm run dev      # local preview with live reload
npm run check    # type check
npm run build    # writes dist/
npm test         # checks dist/, so build first
```

## Edit the content

| What | Where |
|---|---|
| Name, bio, contact links | `src/data/profile.ts` |
| Experience, leadership, education | `src/data/experience.ts`, `leadership.ts`, `education.ts` |
| Awards, certifications, talks, skills | `src/data/achievements.ts`, `certifications.ts`, `talks.ts`, `skills.ts` |
| Recent updates on the homepage | `src/data/updates.ts` |
| Projects and papers | `src/content/projects/`, `src/content/papers/` |
| Photos, logos, CV | `public/` |

The visual style is described in [BRAND.md](BRAND.md).

## Deploy

Pull requests are checked, built and tested. Merging to `main` publishes the site.

## Licence

The code is MIT. The text, photos and CV are all rights reserved, and logos and fonts keep their owners' terms. See [LICENSE](LICENSE).
