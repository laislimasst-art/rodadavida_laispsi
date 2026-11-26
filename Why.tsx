import { WHY_BENEFITS } from '../content'

interface Props {
  onNext: () => void
  onBack: () => void
}

export default function Why({ onNext, onBack }: Props) {
  return (
    <section className="screen">
      <h2 className="serif h2">Por que olhar para essas áreas é importante?</h2>
      <p className="lead">
        Pela perspectiva da psicologia, o autoconhecimento envolve reconhecer as nossas necessidades, emoções, prioridades, comportamentos e padrões de
        funcionamento.
      </p>

      <div className="card">
        <p className="card-title">Avaliar as diferentes áreas da vida pode ajudar a:</p>
        <ul className="check-list">
          {WHY_BENEFITS.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>

      <div className="card card-warm">
        <p>
          A Roda da Vida é uma <strong>ferramenta de reflexão e autoconhecimento</strong>. Ela <strong>não é um teste psicológico, um diagnóstico ou um instrumento de avaliação
          clínica</strong>.
        </p>
      </div>

      <div className="card">
        <p className="card-title">Como funciona</p>
        <p>
          Você vai atribuir uma nota de <strong>0 a 10</strong> para cada uma das 8 áreas. A nota <strong>0</strong> representa total insatisfação com aquela área neste
          momento; a nota <strong>10</strong>, satisfação plena. Responda com o que você sente <em>hoje</em> — não existe nota certa ou errada.
        </p>
      </div>

      <div className="nav-row">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Voltar
        </button>
        <button type="button" className="btn btn-primary" onClick={onNext}>
          Preencher minha roda
        </button>
      </div>
    </section>
  )
}
