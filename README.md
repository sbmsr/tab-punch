# Tab Punch

A free, minimal guitar tab writer. Click a visual fretboard to punch notes into a standard ASCII tab.

## Features

- **Serial mode** — every tap on the fretboard adds one note to the tab.
- **Chord mode** — taps stack up into a chord (one fret per string, tap again to remove); hit **Add chord** to commit it.
- Fret 0 is the open string (the zone left of the nut).
- Standard 6-line ASCII tab output that wraps into systems, with multi-digit fret support.
- Undo, clear, copy to clipboard, and download as `.txt`.

## Development

```bash
pnpm install
pnpm dev
```

Built with Vite + React + TypeScript.
