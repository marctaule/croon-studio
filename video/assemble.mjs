// Joins the rendered scenes with the voice, each phrase where its scene says it: `node assemble.mjs`.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { audioFile, segments, voiceFile } from './audio.mjs'
import { here, work } from './lib.mjs'
const FADE = 0.4
// The music, far behind the voice and always as loud, joined to itself to last the video.
const music = audioFile('51604229-parisian-groove-lofi-chill-524967.mp3')
const MUSIC_DB = -24
const inputs = [], filters = []
const scenes = [1, 10, 11, 12, 13, 4, 14, 2, 3, 15, 5, 6, 7, 8, 9].map((n) => ({ n, ...JSON.parse(readFileSync(join(work, 'scenes', String(n), 'cues.json'), 'utf8')) }))
for (const { n } of scenes) inputs.push('-i', join(work, 'scenes', String(n), 'scene.mp4'))
for (const { n } of scenes) inputs.push('-i', voiceFile(n))
inputs.push('-i', music, '-i', music)
let start = 0, video = '[0:v]'
const voices = []
for (const [i, scene] of scenes.entries()) {
  if (i > 0) { start -= FADE; filters.push(`${video}[${i}:v]xfade=transition=fade:duration=${FADE}:offset=${start.toFixed(3)}[v${i}]`); video = `[v${i}]` }
  const cut = segments(scene.n)
  filters.push(`[${scenes.length + i}:a]asplit=${scene.cues.length}${scene.cues.map(({ seg }) => `[r${i}_${seg}]`).join('')}`)
  for (const { seg, start: at } of scene.cues) {
    const { from, to } = cut[seg], name = `[a${i}_${seg}]`
    filters.push(`[r${i}_${seg}]atrim=${from}:${to},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=${(to - from - 0.03).toFixed(3)}:d=0.03,adelay=${Math.round((start + at) * 1000)}${name}`)
    voices.push(name)
  }
  start += scene.seconds
}
const track = scenes.length * 2
filters.push(`${voices.join('')}amix=inputs=${voices.length}:normalize=0:duration=longest,volume=8.5dB,alimiter=limit=0.8:level=false,apad=whole_dur=${start.toFixed(3)},aresample=48000,aformat=channel_layouts=stereo[voice]`)
filters.push(`[${track}:a][${track + 1}:a]acrossfade=d=5,atrim=0:${start.toFixed(3)},volume=${MUSIC_DB}dB,aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=2,afade=t=out:st=${(start - 3.5).toFixed(3)}:d=3.5[bed]`)
filters.push('[voice][bed]amix=inputs=2:normalize=0[a]')
filters.push(`${video}fade=t=out:st=${(start - 0.6).toFixed(3)}:d=0.6[out]`)
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-t', start.toFixed(3), '-movflags', '+faststart', join(here, 'croon-walkthrough.mp4')], { stdio: 'inherit' })
console.log(start.toFixed(1), 's')
