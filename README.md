# www

The website for [Ody](https://github.com/odybrowser/ody), served at
[odybrowser.com](https://odybrowser.com).

It is a Next.js app exported as static files and hosted on Cloudflare Workers.

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # writes the site to out/
pnpm check      # Biome and TypeScript
```

## Pages

- `/` shows the hero, Spaces, three feature previews and the Ody Basics link shortcuts.
- `/features/` shows the recent-tab switcher and grouped inline demos above a searchable directory of every feature.

## Where the content comes from

- **Preview descriptions and anchors** are keyed by inventory feature name in `lib/features.ts`.
- **The full list and its counts** are read at build time from
  [`docs/features/README.md`](https://github.com/odybrowser/ody/blob/main/docs/features/README.md)
  in the `ody` repository. To build offline, point `ODY_INVENTORY` at a local copy of that file.
- **The download** is the `.dmg` of the latest release of the `ody` repository, read at build time.
  Before the first release the page links to the releases list.
- **The site rebuilds** on every push to `main` and once a day, so inventory changes show up without a commit here.

## Components and styles

- Each component is a folder with an `index.tsx` and a `styles.ts`, plus a hook when it has logic of its own.
  A component's folder holds the components only it renders, so `Home/FeatureFilms/Film/` is
  part of the home page and nothing else.
- Shared components live in their nearest shared folder. The drawn window, `Nav`, `Footer` and `Fit`
  sit at the top of `components/`.
- The pages in `app/` fetch data and render one component each.
- Styles are written with [StyleX](https://stylexjs.com) and compiled to static CSS at build time.
- `styles/tokens.stylex.ts` has the colours, fonts, spacing and the media queries more than one file uses.
  `styles/ui.ts` has the styles more than one page uses.
- `styles/global.css` has the few element defaults, and the `@stylex` line that the compiled rules replace.

## Deploys

- A push to `main` builds the site and runs `wrangler deploy`.
- A pull request from a branch of this repository gets a preview, linked in a comment and removed when it closes.
- Both need the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.
- After a deploy, a smoke test requests every page on workers.dev, a missing page for the 404, and the domain.

## Domains

- `odybrowser.com` is a Workers Custom Domain of the `www` Worker, set in `wrangler.jsonc`.
  Cloudflare makes its DNS record and certificate.
- `www.odybrowser.com` is a proxied `AAAA 100::` record with a Single Redirect rule to `https://odybrowser.com`,
  both set in the Cloudflare dashboard, not here.
- Until launch, `odybrowser.com` shows a holding page with the latest Mac download and release notes.
  `worker/index.ts` serves the static HTML built from `app/coming-soon/`.
  The site itself is at https://www.odybrowser.workers.dev.
- To launch: delete `worker/index.ts` and `app/coming-soon/`, remove `main`, `assets.binding` and `assets.run_worker_first` from
  `wrangler.jsonc`, and change the smoke test to check pages on `odybrowser.com`.

## Feature visuals

The homepage films in `public/clips/milos/` combine Ody's Weekend window capture with illustrated
travel pages and browser interactions. Each has a WebP poster, a VP9 WebM and an H.264 MP4.
They play one at a time as they come into view. Reduced motion keeps the posters until someone presses play.

Ody Basics uses four silent Ody recordings in `public/clips/basics/`. Each poster shows the result.
The desktop and mobile coastline illustrations in `public/basics/` sit behind the demos.
The gold markers use percentages of the video frame so they stay aligned as the previews resize.
Hover to play one demo once. The marker fades out during playback and pulses once at the end.
Moving the pointer away restores the result. Tap or use the keyboard to play or stop a demo.
Reduced motion disables hover playback, enlargement and the pulse.

The Features page pairs illustrations in `public/features/` with inline Ody recordings.
Hover to play, or tap or use the keyboard to start and stop a demo. Reduced motion disables hover playback.
The guide checks its examples against supported inventory rows before showing each section.
The directory uses recordings from `public/clips/`, drawings from `components/Features/Postcard/Scenes/`,
and support notes from the inventory. Keep the keys in `lib/features.ts` in sync when inventory rows are renamed.

Recordings must be made in Ody. Arc's own footage is not used here.

The Spaces, Picture-in-Picture, Peek and Split View recordings include material from
[Big Buck Bunny](https://www.bigbuckbunny.org/), © 2008 Blender Foundation, licensed under
[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Peek uses a film frame and production
artwork. Split View uses production artwork. Images in both demos are cropped and scaled.
