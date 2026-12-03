# Studio

The site of Studio Marlow, an invented design studio: Croon's walkthrough
video is recorded with it, and each client demo runs a copy of it. It reads a
Croon's Content API in English (`/`) and Spanish (`/es`), server-rendered
(Nuxt SSR), with draft previews.

```bash
pnpm install
pnpm dev   # http://localhost:3010
```

- Another Croon: `NUXT_CROON_URL`.
- `mamp-root-ca.pem` is the public root certificate of MAMP PRO, so that Node
  trusts `croon.local`. If MAMP makes a new one, export it again:
  `security find-certificate -c MAMP_PRO_Root_CA -p > mamp-root-ca.pem`.
- Previews: in Croon, Schema › Integrations › Previews, set
  `http://localhost:3010/api/preview`. Open the panel and the site in Chrome.

## Client demos

Each client gets a Croon of their own, which they use as if it were theirs
(admin, structure open, no reset), and a Vercel project of this site reading
it. For a client called `acme`:

1. **Croon.** In Hestia, add `acme-demo.croon.dev` with SSL, the `croon` nginx
   template, and FastCGI cache off. Upload Croon and open `/install`:
   production, structure open, **empty project** (not the example), and your
   own admin account.
2. **Content.** In the panel, Settings › Packages: upload
   `demo/studio-demo.zip` and import it. The first import brings the
   structure; apply the schema changes it proposes, then import the same
   package again for the content and pictures.
3. **Site.** In Vercel (Marc's Hobby account), Add New › Project, import
   `marctaule/croon-studio`, name it `acme-demo`, and add
   `NUXT_CROON_URL=https://acme-demo.croon.dev` (no trailing slash). Every
   push to `main` redeploys every demo.
4. **Previews.** In the client's Croon, Schema › Integrations › Previews:
   `https://<the Vercel address>/api/preview`.
5. **The client.** Settings › Users › Invite, role Admin, and send them the
   link.

The repository is under a personal GitHub account because Vercel's Hobby plan
does not deploy private repositories of an organization.

`demo/studio-demo.zip` is a complete package (structure, content, pictures; no
people or secrets) exported from the walkthrough's throwaway Croon after
`video/seed.mjs` and `video/posts.mjs` ([video/README.md](video/README.md)).
To change the demo's content, change it there and export a new one with
`packages.create` (`type: complete`).
