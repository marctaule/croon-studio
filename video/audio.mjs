// Where each recorded voice is cut, in seconds: the middle of its silences.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
const cuts = { 1: [5.55], 2: [1.81, 4.75, 9.93, 13.6], 3: [2.7, 5.83, 7.47], 4: [], 5: [3.1, 7.3, 10.1, 13.57, 17.8, 21.55], 6: [1.8, 3.5, 9.9, 13.1], 7: [3.6, 7.8], 8: [3.55], 9: [3.1, 6.1, 7.3], 10: [2.15, 4.3, 6.75, 9.24], 11: [1.57, 5.6, 13.0], 12: [2.22, 4.96, 8.27], 13: [1.62, 5.82], 14: [2.77], 15: [1.8, 6.55, 11.39, 14.17] }
/** A recording, in `~/Sites/croon/audio` or still on the Desktop. */
export function audioFile(name) {
  const kept = resolve(import.meta.dirname, '../../audio', name)
  return existsSync(kept) ? kept : `${process.env.HOME}/Desktop/${name}`
}
export const voiceFile = (n) => audioFile(`${n}.mp3`)
export function segments(n) {
  const total = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', voiceFile(n)]))
  const edges = [0, ...cuts[n], total]
  return edges.slice(0, -1).map((from, i) => ({ from, to: edges[i + 1] }))
}
