import { STRING_NAMES, type Column } from './tab'

const LABEL_W = 36
const OPEN_W = 52
const FRET_W = 62
const ROW_H = 38

// fret -> number of inlay dots
const INLAYS: Record<number, number> = { 3: 1, 5: 1, 7: 1, 9: 1, 12: 2, 15: 1 }

type Props = {
  numFrets: number
  pending: Column
  lastColumn: Column | null
  onPick: (string: number, fret: number) => void
}

export function Fretboard({ numFrets, pending, lastColumn, onPick }: Props) {
  const boardW = LABEL_W + OPEN_W + numFrets * FRET_W
  const frets = Array.from({ length: numFrets + 1 }, (_, f) => f)

  return (
    <div className="fretboard-scroll">
      <div className="fretboard" style={{ width: boardW }}>
        <div className="fret-numbers">
          <span style={{ width: LABEL_W }} />
          {frets.map((f) => (
            <span
              key={f}
              className="fret-number"
              style={{ width: f === 0 ? OPEN_W : FRET_W }}
            >
              {f}
            </span>
          ))}
        </div>

        <div className="strings-area">
          {Object.entries(INLAYS).map(([fret, count]) => {
            const f = Number(fret)
            if (f > numFrets) return null
            const left = LABEL_W + OPEN_W + (f - 0.5) * FRET_W
            return count === 2 ? (
              <span key={f}>
                <span className="inlay" style={{ left, top: '33%' }} />
                <span className="inlay" style={{ left, top: '67%' }} />
              </span>
            ) : (
              <span key={f} className="inlay" style={{ left, top: '50%' }} />
            )
          })}

          {STRING_NAMES.map((name, s) => (
            <div className="string-row" key={s} style={{ height: ROW_H }}>
              <span className="string-label" style={{ width: LABEL_W }}>
                {name}
              </span>
              <span
                className={`string-line ${s >= 3 ? 'wound' : ''}`}
                style={{ left: LABEL_W, height: 1 + s * 0.45 }}
              />
              {frets.map((f) => {
                const isPending = pending[s] === f
                const isLast = !isPending && lastColumn?.[s] === f
                return (
                  <button
                    key={f}
                    className={`cell ${f === 0 ? 'open' : ''}`}
                    style={{ width: f === 0 ? OPEN_W : FRET_W }}
                    onClick={() => onPick(s, f)}
                    aria-label={`String ${name}, fret ${f}`}
                  >
                    {isPending && <span className="dot pending">{f}</span>}
                    {isLast && <span className="dot last">{f}</span>}
                    {!isPending && <span className="dot ghost">{f}</span>}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
