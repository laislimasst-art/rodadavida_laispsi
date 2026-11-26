import { useState } from 'react'
import Wheel from '../components/Wheel'
import { AREAS } from '../content'
import type { Assessment, Phase } from '../types'
import { ratedCount } from '../utils'

interface Props {
  phase: Phase
  assessment: Assessment
  onScore: (index: number, score: number) => void
  onContinue: () => void
  onBack: () => void
}

export default function WheelStep({ phase, assessment, onScore, onContinue, onBack }: Props) {
  const [sel, setSel] = useState(() => {
    const first = assessment.scores.findIndex((s) => s === null)
    return first === -1 ? 0 : first
  })
  const count = ratedCount(assessment)
  const area = AREAS[sel]
  const score = assessment.scores[sel]
  const all = count === 8

  return (
    <section className="screen screen-wide">
      <h2 className="serif h2">{phase === 'final' ? 'Minha roda — avaliação final' : 'Minha roda'}</h2>
      <p className="lead">
        Toque em uma área da roda (ou escolha abaixo) e atribua uma nota de 0 a 10 para como você se sente <em>hoje</em>.
      </p>

      <div className="wheel-layout">
        <div className="wheel-wrap">
          <Wheel scores={assessment.scores} selected={sel} onSelect={setSel} label="Roda da Vida interativa com oito áreas" />
          <p className="legend-note">
            Nota 0 = total insatisfação · Nota 10 = satisfação plena
          </p>
        </div>

        <div className="rate-panel card" aria-live="polite">
          <div className="rate-head">
            <span className="area-num">{area.id}</span>
            <div>
              <h3 className="serif h3">{area.name}</h3>
              <p className="hint">{area.hint}</p>
            </div>
          </div>

          <div className="current-score" aria-label={score === null ? 'Sem nota' : `Nota ${score} de 10`}>
            {score === null ? (
              <span className="muted">Escolha uma nota</span>
            ) : (
              <>
                <span className="big serif">{score}</span>
                <span className="of">/ 10</span>
              </>
            )}
          </div>

          <div className="score-grid" role="group" aria-label={`Nota para ${area.name}`}>
            {Array.from({ length: 11 }, (_, n) => (
              <button
                key={n}
                type="button"
                className={`score-btn ${score === n ? 'on' : ''}`}
                aria-pressed={score === n}
                onClick={() => onScore(sel, n)}
              >
                {n}
              </button>
            ))}
          </div>

          <div className="area-nav">
            <button type="button" className="btn btn-ghost" onClick={() => setSel((sel + 7) % 8)}>
              ← Anterior
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setSel((sel + 1) % 8)}>
              Próxima área →
            </button>
          </div>
        </div>
      </div>

      <div className="chips" role="list">
        {AREAS.map((a, i) => (
          <button
            key={a.id}
            role="listitem"
            type="button"
            className={`chip ${i === sel ? 'sel' : ''} ${assessment.scores[i] !== null ? 'rated' : ''}`}
            onClick={() => setSel(i)}
          >
            <span className="chip-num">{a.id}</span>
            <span className="chip-name">{a.name}</span>
            <span className="chip-score">{assessment.scores[i] ?? '–'}</span>
          </button>
        ))}
      </div>

      <div className="nav-row sticky-nav">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Voltar
        </button>
        <button type="button" className="btn btn-primary" disabled={!all} onClick={onContinue}>
          {all ? 'Continuar' : `${count} de 8 áreas avaliadas`}
        </button>
      </div>
    </section>
  )
}
