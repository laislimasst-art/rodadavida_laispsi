import { FINAL_QUESTIONS, INITIAL_QUESTIONS } from '../content'
import type { Assessment, Phase } from '../types'

interface Props {
  phase: Phase
  assessment: Assessment
  onChange: (key: string, value: string) => void
  onNext: () => void
  onBack: () => void
}

export default function Reflection({ phase, assessment, onChange, onNext, onBack }: Props) {
  const questions = phase === 'final' ? FINAL_QUESTIONS : INITIAL_QUESTIONS

  return (
    <section className="screen">
      <h2 className="serif h2">{phase === 'final' ? 'Para finalizar, um olhar para dentro' : 'Agora, olhe para a sua roda com carinho.'}</h2>
      <p className="lead">
        {phase === 'final'
          ? 'Responda do jeito que fizer sentido para você.'
          : 'Responda do jeito que fizer sentido para você.'}{' '}
        Estas perguntas são <strong>opcionais</strong> — você pode pular qualquer uma delas, e o que escrever é salvo automaticamente apenas neste navegador.
      </p>

      {questions.map((q, i) => (
        <div className="card question" key={q.key}>
          <label htmlFor={`q-${q.key}`}>
            <span className="q-num">{i + 1}</span>
            {q.text}
          </label>
          <textarea
            id={`q-${q.key}`}
            rows={4}
            value={assessment.reflections[q.key] ?? ''}
            placeholder="Escreva aqui, se quiser…"
            onChange={(e) => onChange(q.key, e.target.value)}
          />
        </div>
      ))}

      <div className="nav-row">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Voltar às notas
        </button>
        <button type="button" className="btn btn-primary" onClick={onNext}>
          {phase === 'final' ? 'Ver minha evolução' : 'Ver minha roda'}
        </button>
      </div>
    </section>
  )
}
