// Renders a scene's stills in motion, 30 frames a second: `node render.mjs <scene> [preview seconds…]`.
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { segments } from './audio.mjs'
import { chromium, here, work } from './lib.mjs'
const [, , name, ...peeks] = process.argv
const dir = join(work, 'scenes', name)
const { steps } = JSON.parse(readFileSync(join(dir, 'steps.json'), 'utf8'))
const voice = segments(Number(name)).map(({ from, to }) => to - from)
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
await page.goto(pathToFileURL(join(here, 'scene.html')).href)
const { seconds, cues } = await page.evaluate(([a, b, c]) => window.buildFilm(a, b, c), [steps, pathToFileURL(dir).href, voice])
writeFileSync(join(dir, 'cues.json'), JSON.stringify({ seconds, cues }))
console.log(name, seconds.toFixed(2), cues.map((c) => c.start.toFixed(1)).join(' '))
if (peeks.length) {
  for (const t of peeks[0] === 'all' ? Array.from({ length: Math.ceil(seconds / 1.5) }, (_, i) => i * 1.5 + 0.7) : peeks.map(Number)) { await page.evaluate((x) => window.seekFilm(x), t); await page.screenshot({ path: join(dir, `peek-${t.toFixed(1).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 70 }) }
} else {
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=full:in_color_matrix=bt601:flags=accurate_rnd+full_chroma_int,format=gbrp,scale=out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', join(dir, 'scene.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] })
  const total = Math.round(seconds * 30)
  for (let i = 0; i < total; i++) {
    await page.evaluate((x) => window.seekFilm(x), i / 30)
    const shot = await page.screenshot({ type: 'jpeg', quality: 98 })
    if (!ff.stdin.write(shot)) await new Promise((r) => ff.stdin.once('drain', r))
  }
  ff.stdin.end()
  await new Promise((r) => ff.on('close', r))
}
await browser.close()
