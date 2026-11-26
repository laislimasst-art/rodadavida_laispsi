import { useCallback, useEffect, useRef, useState } from 'react'
import ConfirmModal from './components/ConfirmModal'
import Header from './components/Header'
import { BRAND } from './config'
import Compare from './screens/Compare'
import Consent from './screens/Consent'
import Home from './screens/Home'
import Privacy from './screens/Privacy'
import Reflection from './screens/Reflection'
import Result from './screens/Result'
import WheelStep from './screens/WheelStep'
import Why from './screens/Why'
import { clearData, emptyAssessment, emptyData, isStorageAvailable, loadData, saveData, STORAGE_KEY } from './storage'
import type { AppData, Assessment, Phase, View } from './types'
import { fmtDateTime, isComplete } from './utils'

type Modal = null | 'delete' | 'redo'

export default function App() {
  const [data, setData] = useState<AppData | null>(() => loadData())
  const [storageOk] = useState(() => isStorageAvailable())
  const [view, setView] = useState<View>('home')
  const [phase, setPhase] = useState<Phase>('initial')
  const [modal, setModal] = useState<Modal>(null)
  const [flash, setFlash] = useState(false)
  const skipSave = useRef(true)
  const flashTimer = useRef<number | undefined>(undefined)

  /* ---------- Salvamento automático: toda alteração em `data` vai para o localStorage ---------- */
  useEffect(() => {
    if (skipSave.current) {
      skipSave.current = false
      return
    }
    if (!data) return
    if (saveData(data)) {
      setFlash(true)
      window.clearTimeout(flashTimer.current)
      flashTimer.current = window.setTimeout(() => setFlash(false), 2200)
      // Pede ao navegador para não descartar estes dados por falta de espaço (melhor esforço).
      void navigator.storage?.persist?.().catch(() => undefined)
    }
  }, [data])

  /* Se a mesma página estiver aberta em outra aba, mantém as duas coerentes. */
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return
      skipSave.current = true
      setData(loadData())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [view, phase])

  /* ---------- Atualizações ---------- */
  const updateAssessment = useCallback((ph: Phase, fn: (a: Assessment) => Assessment) => {
    setData((prev) => {
      const base = prev ?? emptyData()
      const cur = base[ph] ?? emptyAssessment()
      return { ...base, [ph]: { ...fn(cur), updatedAt: new Date().toISOString() } }
    })
  }, [])

  const ensure = useCallback(
    (ph: Phase) => {
      if (!data?.[ph]) updateAssessment(ph, (a) => a)
    },
    [data, updateAssessment],
  )

  const go = (v: View, ph: Phase = phase) => {
    setPhase(ph)
    setView(v)
  }

  const acceptConsent = () => {
    setData((prev) => {
      const base = prev ?? emptyData()
      return base.consentAt ? base : { ...base, consentAt: new Date().toISOString() }
    })
    go('why', 'initial')
  }

  const setScore = (i: number, s: number) =>
    updateAssessment(phase, (a) => {
      const scores = [...a.scores]
      scores[i] = s
      return { ...a, scores }
    })

  const setReflection = (key: string, value: string) =>
    updateAssessment(phase, (a) => ({ ...a, reflections: { ...a.reflections, [key]: value } }))

  const finishWheel = () => {
    updateAssessment(phase, (a) => ({ ...a, completedAt: a.completedAt ?? new Date().toISOString() }))
    setView('reflect')
  }

  const saveNow = (): string => {
    const now = new Date().toISOString()
    updateAssessment(phase, (a) => a)
    return fmtDateTime(now)
  }

  const deleteAll = () => {
    clearData()
    skipSave.current = true
    setData(null)
    setModal(null)
    setPhase('initial')
    setView('home')
  }

  const startFinal = () => {
    setModal(null)
    ensure('final')
    go('wheel', 'final')
  }

  const initialDone = isComplete(data?.initial) && !!data?.initial?.completedAt
  const finalDone = isComplete(data?.final) && !!data?.final?.completedAt
  const current = data?.[phase] ?? null

  /* ---------- Telas ---------- */
  let screen: React.ReactNode
  switch (view) {
    case 'consent':
      screen = <Consent alreadyConsented={!!data?.consentAt} onAccept={acceptConsent} onBack={() => go('home')} />
      break
    case 'why':
      screen = (
        <Why
          onBack={() => go('consent', 'initial')}
          onNext={() => {
            ensure('initial')
            go('wheel', 'initial')
          }}
        />
      )
      break
    case 'wheel':
      screen = current ? (
        <WheelStep
          key={phase}
          phase={phase}
          assessment={current}
          onScore={setScore}
          onContinue={finishWheel}
          onBack={() => (phase === 'initial' && !initialDone ? go('why') : go('home'))}
        />
      ) : null
      break
    case 'reflect':
      screen = current ? (
        <Reflection
          phase={phase}
          assessment={current}
          onChange={setReflection}
          onBack={() => setView('wheel')}
          onNext={() => setView(phase === 'final' ? 'compare' : 'result')}
        />
      ) : null
      break
    case 'result':
      screen = data?.[phase] ? (
        <Result
          phase={phase}
          initial={data.initial}
          final={data.final}
          onSave={saveNow}
          onEdit={() => setView('wheel')}
          onRedo={phase === 'initial' && !finalDone ? () => (data.final ? go('wheel', 'final') : setModal('redo')) : null}
          onCompare={finalDone ? () => go('compare') : null}
          onHome={() => go('home')}
        />
      ) : null
      break
    case 'compare':
      screen =
        data?.initial && data.final ? (
          <Compare
            initial={data.initial}
            final={data.final}
            onViewInitial={() => go('result', 'initial')}
            onEditFinal={() => go('wheel', 'final')}
            onHome={() => go('home')}
          />
        ) : null
      break
    case 'privacy':
      screen = <Privacy hasData={!!data} storageOk={storageOk} onDelete={() => setModal('delete')} onBack={() => go('home')} />
      break
    default:
      screen = (
        <Home
          data={data}
          storageOk={storageOk}
          onStart={() => (data?.consentAt ? go('why', 'initial') : go('consent', 'initial'))}
          onContinueInitial={() => go(initialDone ? 'reflect' : 'wheel', 'initial')}
          onViewInitial={() => go('result', 'initial')}
          onStartFinal={() => setModal('redo')}
          onContinueFinal={() => go('wheel', 'final')}
          onViewFinal={() => go('result', 'final')}
          onViewCompare={() => go('compare')}
          onPrivacy={() => go('privacy')}
          onDelete={() => setModal('delete')}
        />
      )
  }

  return (
    <div className="app">
      <Header view={view} phase={phase} flash={flash} storageOk={storageOk} onHome={() => go('home', 'initial')} />
      <main className="main">{screen ?? <Home data={data} storageOk={storageOk} onStart={() => go('consent')} onContinueInitial={() => go('wheel', 'initial')} onViewInitial={() => go('result', 'initial')} onStartFinal={() => setModal('redo')} onContinueFinal={() => go('wheel', 'final')} onViewFinal={() => go('result', 'final')} onViewCompare={() => go('compare')} onPrivacy={() => go('privacy')} onDelete={() => setModal('delete')} />}</main>

      <footer className="footer">
        <p>
          {BRAND.psychologist} · {BRAND.title} · {BRAND.crp}
        </p>
        <p className="tiny">Ferramenta de reflexão e autoconhecimento. Não é teste psicológico, diagnóstico ou avaliação clínica.</p>
        <button type="button" className="link" onClick={() => go('privacy')}>
          Privacidade e dados
        </button>
      </footer>

      {modal === 'delete' && (
        <ConfirmModal title="Apagar todos os meus dados?" confirmLabel="Sim, apagar tudo" danger onConfirm={deleteAll} onCancel={() => setModal(null)}>
          <p>
            Isso remove deste navegador as suas notas, reflexões, datas e o identificador anônimo — das avaliações inicial e final. <strong>Não é possível desfazer.</strong>
          </p>
          <p>Se quiser guardar uma cópia, cancele e baixe seu resultado em PDF ou imagem antes.</p>
        </ConfirmModal>
      )}
      {modal === 'redo' && (
        <ConfirmModal title="Refazer a minha Roda da Vida" confirmLabel="Começar avaliação final" onConfirm={startFinal} onCancel={() => setModal(null)}>
          <p>
            Você vai preencher uma nova roda, indicada para o final dos 15 dias. <strong>A sua avaliação inicial não será alterada nem apagada</strong> — ela fica guardada e será
            comparada com a nova.
          </p>
        </ConfirmModal>
      )}
    </div>
  )
}
