// String index 0 = high e (top line of tab), 5 = low E (bottom line).
export const STRING_NAMES = ['e', 'B', 'G', 'D', 'A', 'E'] as const
export const NUM_STRINGS = 6

/** One column of the tab: map of string index -> fret number. */
export type Column = Record<number, number>

export type Mode = 'serial' | 'chord'

const EMPTY_LINE_WIDTH = 40

/**
 * Render a song (list of columns) as standard ASCII tab.
 * Wraps into multiple systems when a line exceeds maxContentWidth chars.
 */
export function renderTab(song: Column[], maxContentWidth = 60): string {
  if (song.length === 0) {
    return STRING_NAMES.map((n) => `${n}|${'-'.repeat(EMPTY_LINE_WIDTH)}|`).join('\n')
  }

  // Width of each column = widest fret number in it (e.g. "12" needs 2 chars).
  const widths = song.map((col) =>
    Math.max(1, ...Object.values(col).map((f) => String(f).length)),
  )

  const systems: number[][] = []
  let current: number[] = []
  let currentWidth = 0
  song.forEach((_, i) => {
    const w = widths[i] + 2
    if (current.length > 0 && currentWidth + w > maxContentWidth) {
      systems.push(current)
      current = []
      currentWidth = 0
    }
    current.push(i)
    currentWidth += w
  })
  if (current.length > 0) systems.push(current)

  return systems
    .map((indices) =>
      STRING_NAMES.map((name, s) => {
        let line = `${name}|`
        for (const i of indices) {
          const fret = song[i][s]
          const cell = fret !== undefined ? String(fret) : ''
          line += `--${cell.padEnd(widths[i], '-')}`
        }
        return `${line}--|`
      }).join('\n'),
    )
    .join('\n\n')
}

/** Compact chord shape, low E to high e, e.g. "x32010" or "x-(10)-9-x-x-x". */
export function chordShape(col: Column): string {
  const parts: string[] = []
  for (let s = NUM_STRINGS - 1; s >= 0; s--) {
    const fret = col[s]
    if (fret === undefined) parts.push('x')
    else parts.push(fret > 9 ? `(${fret})` : String(fret))
  }
  return parts.join('')
}
