import { useRef, useState } from 'react'
import ExportActions from '../components/ExportActions'
import ExportCard from '../components/ExportCard'
import Wheel from '../components/Wheel'
import { AREAS, RESULT_MESSAGE } from '../content'
import type { Assessment, Phase } from '../types'
import { average, fmtAvg, fmtDateTime } from '../utils'

interface Props {
  phase: Phase
  initial: Assessment | null
  final: Assessment | null
  onSave: () => string
  onEdit: () => void
  onRedo: (() => void) | null
  onCompare: (() => void) | null
  onHome: () => void
}

export default function Result({ phase, initial, final, onSave, onEdit, onRedo, onCompare, onHome }: Props) {
  const a = phase === 'final' ? final : initial
  const exportRef = useRef<HTMLDivElement>(null)
  const [savedAt, setSavedAt] = useState<string | null>(null)
  if (!a) return null
  const avg = average(a.scores)

  return (
    <section className="screen screen-wide">
      <h2 className="serif h2">{phase === 'final' ? 'Minha roda — avaliação final' : 'Minha Roda da Vida'}</h2>
      <p className="muted center">Preenchida em {fmtDateTime(a.completedAt ?? a.updatedAt)}</p>

      <div className="result-layout">
        <div className="wheel-wrap">
          <Wheel scores={a.scores} label="Minha Roda da Vida" />
        </div>

        <div className="result-side">
          <div className="card">
            <ul className="score-list">
              {AREAS.map((ar, i) => (
                <li key={ar.id}>
                  <span className="sl-name">
                    <span className="sl-num">{ar.id}</span>
                    {ar.name}
                  </span>
                  <span className="sl-bar" aria-hidden="true">
                    <span style={{ width: `${((a.scores[i] ?? 0) / 10) * 100}%` }} />
                  </span>
                  <span className="sl-val">{a.scores[i]}</span>
                </li>
              ))}
            </ul>
            <div className="avg">
              <span>Média geral das 8 áreas</span>
              <strong className="serif">{fmtAvg(avg)}</strong>
            </div>
            <p className="tiny muted">A média é apenas uma referência descritiva, sem interpretação clínica.</p>
          </div>
        </div>
      </div>

      <div className="card card-warm message">
        <p className="serif quote">{RESULT_MESSAGE}</p>
      </div>

      <div className="save-block">
        <button type="button" className="btn btn-primary btn-lg" onClick={() => setSavedAt(onSave())}>
          SALVAR MINHA RODA DA VIDA
        </button>
        {savedAt && (
          <p className="saved-ok" role="status">
            ✓ Roda salva neste navegador em {savedAt}. Ela também é salva automaticamente a cada alteração.
          </p>
        )}
        <p className="tiny muted center">
          Seus dados ficam apenas neste navegador e dispositivo. Trocar de aparelho, usar outro navegador ou limpar os dados do navegador pode causar a perda de acesso a eles.
          Baixe seu resultado para guardá-lo:
        </p>
        <ExportActions getNode={() => exportRef.current} baseName={phase === 'final' ? 'roda-da-vida-final' : 'roda-da-vida-inicial'} />
      </div>

      <div className="stack-actions">
        {phase === 'initial' && onRedo && (
          <button type="button" className="btn btn-primary btn-lg" onClick={onRedo}>
            REFAZER MINHA RODA DA VIDA
          </button>
        )}
        {onCompare && (
          <button type="button" className="btn btn-primary btn-lg" onClick={onCompare}>
            VER MINHA EVOLUÇÃO
          </button>
        )}
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={onEdit}>
            Ajustar notas ou reflexões
          </button>
          <button type="button" className="btn btn-secondary" onClick={onHome}>
            Ir para o início
          </button>
        </div>
        {phase === 'initial' && onRedo && <p className="note center">Indicado ao final dos 15 dias. Esta avaliação inicial continuará guardada, sem alterações.</p>}
      </div>

      <ExportCard ref={exportRef} mode={phase} initial={initial} final={final} />
    </section>
  )
}
