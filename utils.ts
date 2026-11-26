import type { Assessment, Score } from './types'

export function isComplete(a: Assessment | null | undefined): a is Assessment {
  return !!a && a.scores.every((s) => s !== null)
}

export function ratedCount(a: Assessment | null | undefined): number {
  return a ? a.scores.filter((s) => s !== null).length : 0
}

export function average(scores: Score[]): number | null {
  const vals = scores.filter((s): s is number => s !== null)
  if (vals.length === 0) return null
  return vals.reduce((x, y) => x + y, 0) / vals.length
}

export function fmtAvg(n: number | null): string {
  return n === null ? '—' : n.toFixed(1).replace('.', ',')
}

export function fmtDateTime(iso: string | null | undefined): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const date = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const time = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  return `${date} às ${time}`
}

export function pointsLabel(diff: number): string {
  if (diff === 0) return 'manteve'
  const abs = Math.abs(diff)
  const sign = diff > 0 ? '+' : '−'
  return `${sign}${abs} ${abs === 1 ? 'ponto' : 'pontos'}`
}

export function diffKind(diff: number): 'up' | 'down' | 'same' {
  return diff > 0 ? 'up' : diff < 0 ? 'down' : 'same'
}
