import { INTRO_TEXT } from '../content'
import type { AppData } from '../types'
import { fmtDateTime, isComplete, ratedCount } from '../utils'

interface Props {
  data: AppData | null
  storageOk: boolean
  onStart: () => void
  onContinueInitial: () => void
  onViewInitial: () => void
  onStartFinal: () => void
  onContinueFinal: () => void
  onViewFinal: () => void
  onViewCompare: () => void
  onPrivacy: () => void
  onDelete: () => void
}

function Ornament() {
  return (
    <svg className="ornament" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="0.8">
      {[18, 30, 42, 54].map((r) => (
        <circle key={r} cx="60" cy="60" r={r} opacity={0.35 + (r / 54) * 0.4} />
      ))}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (Math.PI / 4) * i + Math.PI / 8
        return <line key={i} x1="60" y1="60" x2={60 + 54 * Math.cos(a)} y2={60 + 54 * Math.sin(a)} opacity="0.5" />
      })}
    </svg>
  )
}

export default function Home(p: Props) {
  const { data } = p
  const hasInitial = !!data?.initial && ratedCount(data.initial) > 0
  const initialDone = isComplete(data?.initial) && !!data?.initial?.completedAt
  const hasFinal = !!data?.final && ratedCount(data.final) > 0
  const finalDone = isComplete(data?.final) && !!data?.final?.completedAt

  return (
    <section className="screen home">
      <Ornament />
      <h1 className="serif title">EU ME ESCOLHO</h1>
      <p className="subtitle">Minha Roda da Vida</p>

      {!hasInitial && !data?.initial?.startedAt ? (
        <>
          <div className="intro">
            {INTRO_TEXT.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <button type="button" className="btn btn-primary btn-lg" onClick={p.onStart}>
            COMEÇAR MINHA RODA DA VIDA
          </button>
        </>
      ) : (
        <>
          <div className="welcome-back card">
            <h2 className="serif">Que bom ter você de volta</h2>
            <p>
              Encontramos a sua roda salva neste navegador.
              {data?.initial?.updatedAt && (
                <>
                  {' '}
                  Última atualização: <strong>{fmtDateTime(data.initial.updatedAt)}</strong>.
                </>
              )}
            </p>
          </div>

          <div className="actions">
            {!initialDone && (
              <button type="button" className="btn btn-primary btn-lg" onClick={p.onContinueInitial}>
                CONTINUAR MINHA RODA DA VIDA
              </button>
            )}
            {initialDone && !hasFinal && (
              <button type="button" className="btn btn-secondary btn-lg" onClick={p.onViewInitial}>
                VER MINHA AVALIAÇÃO INICIAL
              </button>
            )}
            {initialDone && !hasFinal && (
              <button type="button" className="btn btn-primary btn-lg" onClick={p.onStartFinal}>
                REFAZER MINHA RODA DA VIDA
              </button>
            )}
            {initialDone && !hasFinal && <p className="note">A segunda avaliação é indicada ao final dos 15 dias do desafio. Sua avaliação inicial continuará guardada.</p>}

            {hasFinal && !finalDone && (
              <>
                <button type="button" className="btn btn-primary btn-lg" onClick={p.onContinueFinal}>
                  CONTINUAR MINHA AVALIAÇÃO FINAL
                </button>
                <button type="button" className="btn btn-secondary btn-lg" onClick={p.onViewInitial}>
                  VER MINHA AVALIAÇÃO INICIAL
                </button>
              </>
            )}
            {finalDone && (
              <>
                <button type="button" className="btn btn-primary btn-lg" onClick={p.onViewCompare}>
                  VER MINHA EVOLUÇÃO
                </button>
                <div className="btn-row">
                  <button type="button" className="btn btn-secondary" onClick={p.onViewInitial}>
                    Avaliação inicial
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={p.onViewFinal}>
                    Avaliação final
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}

      <aside className={`notice ${p.storageOk ? '' : 'notice-warn'}`}>
        {p.storageOk ? (
          <>
            <strong>Suas respostas ficam apenas neste navegador e neste aparelho.</strong> Não é uma conta online nem um backup na nuvem. Para
            voltar às suas respostas, use sempre o mesmo navegador e o mesmo dispositivo. Limpar os dados do navegador, trocar de aparelho ou usar outro navegador pode fazer
            você perder o acesso a elas — por isso, guarde seu resultado em PDF ou imagem.
          </>
        ) : (
          <>
            <strong>Atenção:</strong> este navegador não está permitindo salvar dados (provavelmente a aba anônima está ativa). Você poderá preencher a roda, mas ela
            será perdida ao fechar a página. Exporte seu resultado em PDF ou imagem antes de sair.
          </>
        )}
      </aside>

      <div className="home-links">
        <button type="button" className="link" onClick={p.onPrivacy}>
          Privacidade e dados
        </button>
        {data && (
          <button type="button" className="link link-danger" onClick={p.onDelete}>
            Apagar meus dados deste navegador
          </button>
        )}
      </div>
    </section>
  )
}
