# Studio

A small site for recording Croon's walkthrough video. It shows the example
project of the local Croon (`https://croon.local`) in English (`/`) and
Spanish (`/es`), with draft previews.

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
