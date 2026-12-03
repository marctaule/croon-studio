# Walkthrough video

`croon-walkthrough.mp4`, made from the real panel of a throwaway Croon
(`.work/croon`, port 8145), the Studio site reading it (port 3012), and the voice
in `~/Sites/croon/audio` (`1.mp3` … `15.mp3`).

1. `pnpm build` in the folder above, then `./serve.sh` (leave it running).
   Scenes 10 and 11 start in an empty Croon on port 8146, and scene 5 shows its installer.
2. `node art.mjs`, `node seed.mjs`, `node posts.mjs`, and `node people.mjs`, once:
   pictures, texts, the Journal posts, the developer and editor accounts, and the
   snapshots scenes start from.
3. `node capture.mjs <1–15>` after changing a scene in `scenes/`, and
   `./sheet.sh <1–15>` to see it as a contact sheet.
4. `node render.mjs <1–15>`, then `node assemble.mjs`.

New voice files with other pauses need their cuts in `audio.mjs`.

Captions and the lighter file for croon.dev: `node captions.mjs ../../web/app/assets/captions`,
and `croon-walkthrough-web.mp4` (uploaded to the CMS as `croon-walkthrough.mp4`).
