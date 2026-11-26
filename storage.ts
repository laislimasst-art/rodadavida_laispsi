import type { AppData, Assessment, Score } from './types'

/**
 * Persistência 100% local (localStorage).
 * Nada é enviado a servidores: não há backend, banco de dados, login ou rastreamento.
 * Os dados ficam vinculados ao navegador e ao dispositivo usados pela participante.
 */
const KEY = 'eu-me-escolho:v1'

export function newId(): string {
  try {
    if (typeof crypto.randomUUID === 'function') return crypto.randomUUID()
    const b = new Uint8Array(16)
    crypto.getRandomValues(b)
    return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('')
  } catch {
    return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
  }
}

export function emptyAssessment(): Assessment {
  const now = new Date().toISOString()
  return { scores: Array<Score>(8).fill(null), reflections: {}, startedAt: now, updatedAt: now, completedAt: null }
}

export function emptyData(): AppData {
  return { version: 1, participantId: newId(), consentAt: null, initial: null, final: null }
}

function cleanAssessment(raw: unknown): Assessment | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Partial<Assessment>
  const scores: Score[] = Array.from({ length: 8 }, (_, i) => {
    const v = Array.isArray(r.scores) ? r.scores[i] : null
    return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 10 ? v : null
  })
  const reflections: Record<string, string> = {}
  if (r.reflections && typeof r.reflections === 'object') {
    for (const [k, v] of Object.entries(r.reflections)) if (typeof v === 'string') reflections[k] = v
  }
  const str = (v: unknown, fb: string) => (typeof v === 'string' ? v : fb)
  const now = new Date().toISOString()
  return {
    scores,
    reflections,
    startedAt: str(r.startedAt, now),
    updatedAt: str(r.updatedAt, now),
    completedAt: typeof r.completedAt === 'string' ? r.completedAt : null,
  }
}

export function isStorageAvailable(): boolean {
  try {
    const k = '__eme_test__'
    localStorage.setItem(k, '1')
    localStorage.removeItem(k)
    return true
  } catch {
    return false
  }
}

export function loadData(): AppData | null {
  try {
    const txt = localStorage.getItem(KEY)
    if (!txt) return null
    const raw = JSON.parse(txt) as Partial<AppData>
    if (!raw || typeof raw !== 'object') return null
    return {
      version: 1,
      participantId: typeof raw.participantId === 'string' && raw.participantId ? raw.participantId : newId(),
      consentAt: typeof raw.consentAt === 'string' ? raw.consentAt : null,
      initial: cleanAssessment(raw.initial),
      final: cleanAssessment(raw.final),
    }
  } catch {
    return null
  }
}

export function saveData(data: AppData): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

export function clearData(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* sem acesso ao armazenamento: nada a apagar */
  }
}

export const STORAGE_KEY = KEY
