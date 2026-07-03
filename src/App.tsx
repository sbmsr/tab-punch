import { useState } from 'react'
import { Fretboard } from './Fretboard'
import { chordShape, renderTab, type Column, type Mode } from './tab'

const NUM_FRETS = 15

export default function App() {
  const [song, setSong] = useState<Column[]>([])
  const [mode, setModeState] = useState<Mode>('serial')
  const [pending, setPending] = useState<Column>({})
  const [copied, setCopied] = useState(false)

  const pendingCount = Object.keys(pending).length
  const lastColumn = song.length > 0 ? song[song.length - 1] : null
  const tabText = renderTab(song)

  const setMode = (m: Mode) => {
    setModeState(m)
    if (m === 'serial') setPending({})
  }

  const handlePick = (s: number, f: number) => {
    if (mode === 'serial') {
      setSong((prev) => [...prev, { [s]: f }])
    } else {
      setPending((prev) => {
        const next = { ...prev }
        if (next[s] === f) delete next[s]
        else next[s] = f
        return next
      })
    }
  }

  const submitChord = () => {
    if (pendingCount === 0) return
    setSong((prev) => [...prev, pending])
    setPending({})
  }

  const undo = () => {
    if (mode === 'chord' && pendingCount > 0) setPending({})
    else setSong((prev) => prev.slice(0, -1))
  }

  const clearAll = () => {
    setSong([])
    setPending({})
  }

  const copyTab = async () => {
    await navigator.clipboard.writeText(tabText)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const downloadTab = () => {
    const blob = new Blob([tabText + '\n'], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'tab.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="app">
      <header>
        <div className="brand">
          <h1>Tab Punch</h1>
          <p>Click the fretboard to punch in your tab.</p>
        </div>
        <div className="mode-toggle" role="tablist">
          <button
            role="tab"
            aria-selected={mode === 'serial'}
            className={mode === 'serial' ? 'active' : ''}
            onClick={() => setMode('serial')}
          >
            Serial
          </button>
          <button
            role="tab"
            aria-selected={mode === 'chord'}
            className={mode === 'chord' ? 'active' : ''}
            onClick={() => setMode('chord')}
          >
            Chord
          </button>
        </div>
      </header>

      <section className="panel">
        <Fretboard
          numFrets={NUM_FRETS}
          pending={pending}
          lastColumn={lastColumn}
          onPick={handlePick}
        />
        {mode === 'chord' && (
          <div className="chord-bar">
            <span className="chord-shape">
              {pendingCount > 0 ? chordShape(pending) : 'Tap strings to build a chord…'}
            </span>
            <div className="chord-actions">
              <button
                className="btn ghost-btn"
                onClick={() => setPending({})}
                disabled={pendingCount === 0}
              >
                Reset
              </button>
              <button
                className="btn primary"
                onClick={submitChord}
                disabled={pendingCount === 0}
              >
                Add chord
              </button>
            </div>
          </div>
        )}
        {mode === 'serial' && (
          <div className="chord-bar hint">
            Every tap adds a note to the tab. Fret 0 is the open string.
          </div>
        )}
      </section>

      <section className="panel output">
        <div className="output-header">
          <span className="count">
            {song.length} {song.length === 1 ? 'column' : 'columns'}
          </span>
          <div className="output-actions">
            <button className="btn" onClick={undo} disabled={song.length === 0 && pendingCount === 0}>
              Undo
            </button>
            <button className="btn" onClick={clearAll} disabled={song.length === 0 && pendingCount === 0}>
              Clear
            </button>
            <button className="btn" onClick={copyTab}>
              {copied ? 'Copied!' : 'Copy'}
            </button>
            <button className="btn" onClick={downloadTab}>
              Download .txt
            </button>
          </div>
        </div>
        <pre className="tab-text">{tabText}</pre>
      </section>
    </div>
  )
}
