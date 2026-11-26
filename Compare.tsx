import { useRef } from 'react'
import ExportActions from '../components/ExportActions'
import ExportCard from '../components/ExportCard'
import Wheel from '../components/Wheel'
import { AREAS, COMPARE_MESSAGE, FINAL_QUESTIONS } from '../content'
import type { Assessment } from '../types'
import { average, diffKind, fmtAvg, fmtDateTime, pointsLabel } from '../utils'

interface Props {
  initial: Assessment
  final: Assessment
  onViewInitial: () => void
  onEditFinal: () => void
  onHome: () => void
}

export default function Compare({ initial, final, onViewInitial, onEditFinal, onHome }: Props) {
  const exportRef = useRef<HTMLDivElement>(null)
  const avgI = average(initial.scores)
  const avgF = average(final.scores)
  const avgDiff = avgI !== null && avgF !== null ? Math.round((avgF - avgI) * 10) / 10 : 0
  const avgKind = diffKind(avgDiff)
  const answered = FINAL_QUESTIONS.filter((q) => final.reflections[q.key]?.trim())

  return (
    <section className="screen screen-wide">
      <h2 className="serif h2">Minha evolução</h2>
      <p className="lead center">Duas fotografias do seu momento: a de quando você começou e a de agora.</p>

      <div className="compare-wheels">
        <figure>
          <Wheel scores={initial.scores} label="Roda da Vida inicial" />
          <figcaption>
            <strong>Avaliação inicial</strong>
            <span>{fmtDateTime(initial.completedAt ?? initial.updatedAt)}</span>
          </figcaption>
        </figure>
        <figure>
          <Wheel scores={final.scores} label="Roda da Vida final" />
          <figcaption>
            <strong>Avaliação final</strong>
            <span>{fmtDateTime(final.completedAt ?? final.updatedAt)}</span>
          </figcaption>
        </figure>
      </div>

      <div className="card">
        <h3 className="serif h3">As duas rodas, juntas</h3>
        <div className="overlay-wrap">
          <Wheel scores={final.scores} outline={initial.scores} label="Roda final sobre o contorno da roda inicial" />
        </div>
        <p className="tiny muted center">
          <span className="key key-fill" /> Roda final &nbsp;&nbsp; <span className="key key-line" /> Contorno da roda inicial
        </p>
      </div>

      <div className="card">
        <table className="cmp-table">
          <thead>
            <tr>
              <th>Área</th>
              <th>Inicial</th>
              <th>Final</th>
              <th>Variação</th>
            </tr>
          </thead>
          <tbody>
            {AREAS.map((a, i) => {
              const d = (final.scores[i] ?? 0) - (initial.scores[i] ?? 0)
              return (
                <tr key={a.id}>
                  <td>
                    <span className="sl-num">{a.id}</span>
                    {a.name}
                  </td>
                  <td>{initial.scores[i]}</td>
                  <td>{final.scores[i]}</td>
                  <td>
                    <span className={`delta ${diffKind(d)}`}>{pointsLabel(d)}</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr>
              <td>Média geral</td>
              <td>{fmtAvg(avgI)}</td>
              <td>{fmtAvg(avgF)}</td>
              <td>
                <span className={`delta ${avgKind}`}>
                  {avgDiff === 0 ? 'manteve' : `${avgDiff > 0 ? '+' : '−'}${Math.abs(avgDiff).toFixed(1).replace('.', ',')}`}
                </span>
              </td>
            </tr>
          </tfoot>
        </table>
        <p className="tiny muted">A média é apenas uma referência descritiva, sem interpretação clínica. Aumentar, diminuir ou manter faz parte do processo — nenhuma dessas variações é certa ou errada.</p>
      </div>

      <div className="card card-warm message">
        <p className="serif quote">{COMPARE_MESSAGE}</p>
      </div>

      {answered.length > 0 && (
        <div className="card">
          <h3 className="serif h3">Minhas reflexões finais</h3>
          {answered.map((q) => (
            <div key={q.key} className="recap">
              <p className="recap-q">{q.text}</p>
              <p className="recap-a">{final.reflections[q.key]}</p>
            </div>
          ))}
        </div>
      )}

      <div className="save-block">
        <p className="tiny muted center">Sua comparação já está salva neste navegador. Baixe-a para guardar com você:</p>
        <ExportActions getNode={() => exportRef.current} baseName="roda-da-vida-evolucao" />
      </div>

      <div className="stack-actions">
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={onViewInitial}>
            Ver avaliação inicial
          </button>
          <button type="button" className="btn btn-secondary" onClick={onEditFinal}>
            Ajustar avaliação final
          </button>
        </div>
        <button type="button" className="btn btn-secondary" onClick={onHome}>
          Ir para o início
        </button>
      </div>

      <ExportCard ref={exportRef} mode="compare" initial={initial} final={final} />
    </section>
  )
}
