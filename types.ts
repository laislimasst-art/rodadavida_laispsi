export type Score = number | null
export type Phase = 'initial' | 'final'

export interface Assessment {
  /** 8 notas (0–10). `null` = ainda não avaliada. */
  scores: Score[]
  /** Respostas reflexivas (opcionais), por chave de pergunta. */
  reflections: Record<string, string>
  startedAt: string
  updatedAt: string
  /** Preenchida quando as 8 áreas foram avaliadas e a participante seguiu adiante. */
  completedAt: string | null
}

export interface AppData {
  version: 1
  /** Identificador aleatório e anônimo, gerado neste navegador. Nunca sai do dispositivo. */
  participantId: string
  consentAt: string | null
  initial: Assessment | null
  final: Assessment | null
}

export type View =
  | 'home'
  | 'consent'
  | 'why'
  | 'wheel'
  | 'reflect'
  | 'result'
  | 'compare'
  | 'privacy'
