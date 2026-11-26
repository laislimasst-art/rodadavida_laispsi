import type { Phase, View } from '../types'

const STEPS: Record<Phase, { label: string; view: View }[]> = {
  initial: [
    { label: 'Privacidade', view: 'consent' },
    { label: 'Autoconhecimento', view: 'why' },
    { label: 'Minha roda', view: 'wheel' },
    { label: 'Reflexão', view: 'reflect' },
    { label: 'Resultado', view: 'result' },
  ],
  final: [
    { label: 'Minha roda', view: 'wheel' },
    { label: 'Reflexão', view: 'reflect' },
    { label: 'Evolução', view: 'compare' },
  ],
}

interface Props {
  view: View
  phase: Phase
  flash: boolean
  storageOk: boolean
  onHome: () => void
}

export default function Header({ view, phase, flash, storageOk, onHome }: Props) {
  const steps = STEPS[phase]
  const idx = steps.findIndex((s) => s.view === view)
  const showProgress = idx >= 0 && !(phase === 'final' && view === 'result')

  return (
    <header className="header">
      <div className="header-row">
        <button type="button" className="brand" onClick={onHome} aria-label="Voltar ao início">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="5.5" />
              {Array.from({ length: 8 }, (_, i) => {
                const a = (Math.PI / 4) * i + Math.PI / 8
                return <line key={i} x1="12" y1="12" x2={12 + 10 * Math.cos(a)} y2={12 + 10 * Math.sin(a)} />
              })}
            </svg>
          </span>
          <span className="brand-name serif">Eu me escolho</span>
        </button>
        <span className={`save-pill ${flash ? 'flash' : ''} ${storageOk ? '' : 'warn'}`} role="status" aria-live="polite">
          {!storageOk ? 'Sem salvamento neste navegador' : flash ? '✓ Salvo neste dispositivo' : 'Dados só neste dispositivo'}
        </span>
      </div>

      {showProgress && (
        <nav className="progress" aria-label="Progresso">
          <div className="progress-text">
            Passo {idx + 1} de {steps.length} · <strong>{steps[idx].label}</strong>
          </div>
          <div className="progress-bar" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.view} className={i <= idx ? 'on' : ''} />
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
