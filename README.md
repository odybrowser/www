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

- `/` is the home page: the animated banner, eight basics, and the open-source and FAQ sections.
- `/features/` has a card for each headline feature, then every row of the feature inventory.
- `/download/` links the disk image of the latest `ody` release and explains the first launch.

## Where the content comes from

- **Headline cards** are written by hand in `lib/features.ts`.
- **The full list and its counts** are read at build time from
  [`docs/features/README.md`](https://github.com/odybrowser/ody/blob/main/docs/features/README.md)
  in the `ody` repository. To build offline, point `ODY_INVENTORY` at a local copy of that file.
- **The download** is the `.dmg` of the latest release of the `ody` repository, read at build time.
  Before the first release the page links to the releases list.
- **The site rebuilds** on every push to `main` and once a day, so inventory changes show up without a commit here.

## Deploys

- A push to `main` builds the site and runs `wrangler deploy`.
- A pull request from a branch of this repository gets a preview, linked in a comment and removed when it closes.
- Both need the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.

## Feature visuals

Each card shows the first of these that exists:

1. A recording at `public/clips/<card id>.mp4`.
2. A drawing from `components/scenes.tsx`.
3. A "Recording coming" placeholder.

Recordings must be made in Ody. Arc's own footage is not used here.
