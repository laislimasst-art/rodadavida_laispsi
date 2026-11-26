import { forwardRef } from 'react'
import { BRAND } from '../config'
import { AREAS, COMPARE_MESSAGE, FINAL_QUESTIONS, INITIAL_QUESTIONS, RESULT_MESSAGE } from '../content'
import type { Assessment } from '../types'
import { average, diffKind, fmtAvg, fmtDateTime, pointsLabel } from '../utils'
import Wheel from './Wheel'

interface Props {
  mode: 'initial' | 'final' | 'compare'
  initial: Assessment | null
  final: Assessment | null
}

function Reflections({ a, kind }: { a: Assessment; kind: 'initial' | 'final' }) {
  const qs = kind === 'final' ? FINAL_QUESTIONS : INITIAL_QUESTIONS
  const filled = qs.filter((q) => a.reflections[q.key]?.trim())
  if (filled.length === 0) return null
  return (
    <div className="ex-reflect">
      <h4 className="serif">Minhas reflexões{kind === 'final' ? ' — avaliação final' : ''}</h4>
      {filled.map((q) => (
        <div key={q.key}>
          <p className="ex-q">{q.text}</p>
          <p className="ex-a">{a.reflections[q.key]}</p>
        </div>
      ))}
    </div>
  )
}

/**
 * Cartão usado apenas para gerar a imagem/PDF. Fica fora da tela e usa largura fixa,
 * para o arquivo sair sempre com o mesmo aspecto, independentemente do aparelho.
 */
const ExportCard = forwardRef<HTMLDivElement, Props>(function ExportCard({ mode, initial, final }, ref) {
  const single = mode === 'final' ? final : initial
  const compare = mode === 'compare' && initial && final

  return (
    <div className="export-offscreen" aria-hidden="true">
      <div className="export-card" ref={ref}>
        <div className="ex-head">
          <p className="ex-kicker">{BRAND.appName.toUpperCase()}</p>
          <h3 className="serif">{compare ? 'Minha evolução na Roda da Vida' : mode === 'final' ? 'Minha Roda da Vida — avaliação final' : 'Minha Roda da Vida'}</h3>
        </div>

        {compare ? (
          <>
            <div className="ex-two">
              <div>
                <p className="ex-cap">Avaliação inicial · {fmtDateTime(initial.completedAt ?? initial.updatedAt)}</p>
                <Wheel scores={initial.scores} label="Roda inicial" />
              </div>
              <div>
                <p className="ex-cap">Avaliação final · {fmtDateTime(final.completedAt ?? final.updatedAt)}</p>
                <Wheel scores={final.scores} label="Roda final" />
              </div>
            </div>
            <table className="ex-table">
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
                        {a.id}. {a.name}
                      </td>
                      <td>{initial.scores[i]}</td>
                      <td>{final.scores[i]}</td>
                      <td>
                        <span className={`delta ${diffKind(d)}`}>{pointsLabel(d)}</span>
                      </td>
                    </tr>
                  )
                })}
                <tr className="ex-avg">
                  <td>Média geral (referência descritiva)</td>
                  <td>{fmtAvg(average(initial.scores))}</td>
                  <td>{fmtAvg(average(final.scores))}</td>
                  <td />
                </tr>
              </tbody>
            </table>
            <p className="ex-msg">{COMPARE_MESSAGE}</p>
            <Reflections a={final} kind="final" />
          </>
        ) : single ? (
          <>
            <p className="ex-cap center">Preenchida em {fmtDateTime(single.completedAt ?? single.updatedAt)}</p>
            <div className="ex-one">
              <Wheel scores={single.scores} label="Minha roda" />
            </div>
            <table className="ex-table">
              <tbody>
                {AREAS.map((a, i) => (
                  <tr key={a.id}>
                    <td>
                      {a.id}. {a.name}
                    </td>
                    <td className="right">{single.scores[i]} / 10</td>
                  </tr>
                ))}
                <tr className="ex-avg">
                  <td>Média geral (referência descritiva)</td>
                  <td className="right">{fmtAvg(average(single.scores))}</td>
                </tr>
              </tbody>
            </table>
            <p className="ex-msg">{RESULT_MESSAGE}</p>
            <Reflections a={single} kind={mode === 'final' ? 'final' : 'initial'} />
          </>
        ) : null}

        <p className="ex-foot">
          Ferramenta de reflexão e autoconhecimento — não é teste psicológico nem avaliação clínica.
          <br />
          {BRAND.psychologist} · {BRAND.title} · {BRAND.crp}
        </p>
      </div>
    </div>
  )
})

export default ExportCard
