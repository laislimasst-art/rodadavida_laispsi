import type { KeyboardEvent } from 'react'
import { AREAS } from '../content'
import type { Score } from '../types'

const C = 220 // centro (viewBox 440 x 440)
const R = 180 // raio da escala (nota 10)
const STEP = 360 / 8

// Cores e estilos vão como atributos SVG (e não só por classe CSS) para que a roda
// também saia correta nos arquivos exportados (PDF/imagem).
const ROSE = '#B26D70'
const WINE = '#7A3340'
const OFFWHITE = '#FFFDFB'
const ROSE_TINT = '#F7ECEC'
const FONT = "Montserrat, system-ui, sans-serif"

const rad = (deg: number) => (deg * Math.PI) / 180
const pt = (r: number, deg: number) => ({ x: C + r * Math.cos(rad(deg)), y: C + r * Math.sin(rad(deg)) })
/** Ângulo central da fatia i (a fatia 1 fica no topo). */
const mid = (i: number) => -90 + STEP * i

function wedge(r: number, i: number): string {
  const a = pt(r, mid(i) - STEP / 2)
  const b = pt(r, mid(i) + STEP / 2)
  return `M ${C} ${C} L ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)} Z`
}

interface Props {
  scores: Score[]
  /** Índice (0–7) da fatia selecionada, quando interativa. */
  selected?: number
  onSelect?: (index: number) => void
  /** Segunda série, desenhada como contorno tracejado (usada na comparação). */
  outline?: Score[]
  /** Descrição acessível. */
  label?: string
  className?: string
}

export default function Wheel({ scores, selected, onSelect, outline, label, className }: Props) {
  const interactive = !!onSelect
  const key = (i: number) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect?.(i)
    }
  }

  return (
    <svg
      className={`wheel ${className ?? ''}`}
      viewBox="0 0 440 440"
      role={interactive ? 'group' : 'img'}
      aria-label={label ?? 'Roda da Vida'}
    >
      <circle cx={C} cy={C} r={R} className="wheel-bg" fill={OFFWHITE} />

      {/* Fatia selecionada */}
      {selected !== undefined && (
        <path d={wedge(R, selected)} className="wheel-selected" fill={ROSE} fillOpacity={0.1} stroke={WINE} strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="4 3" />
      )}

      {/* Preenchimento das notas */}
      {scores.map((s, i) =>
        s === null || s === 0 ? null : (
          <path key={`fill-${i}`} d={wedge((R * s) / 10, i)} className="wheel-fill" fill={ROSE} fillOpacity={0.72} />
        ),
      )}

      {/* Anéis concêntricos 1–10 */}
      {Array.from({ length: 10 }, (_, k) => (
        <circle
          key={`ring-${k}`}
          cx={C}
          cy={C}
          r={(R * (k + 1)) / 10}
          fill="none"
          stroke={ROSE}
          strokeOpacity={k === 9 ? 0.75 : 0.28}
          strokeWidth={k === 9 ? 1.4 : 0.8}
          className="wheel-ring"
        />
      ))}

      {/* Divisões radiais */}
      {Array.from({ length: 8 }, (_, i) => {
        const p = pt(R, mid(i) - STEP / 2)
        return <line key={`ray-${i}`} x1={C} y1={C} x2={p.x} y2={p.y} stroke={ROSE} strokeOpacity={0.55} strokeWidth={1} className="wheel-ray" />
      })}

      {/* Contorno da série de comparação */}
      {outline &&
        outline.map((s, i) =>
          s === null || s === 0 ? null : (
            <path key={`out-${i}`} d={wedge((R * s) / 10, i)} className="wheel-outline" fill="none" stroke={WINE} strokeWidth={2} strokeDasharray="6 4" strokeLinejoin="round" />
          ),
        )}

      {/* Notas dentro da roda */}
      {scores.map((s, i) => {
        if (s === null) return null
        const rTip = (R * s) / 10
        const inside = s >= 3
        const r = inside ? rTip - 16 : rTip + 15
        const p = pt(Math.max(r, 14), mid(i))
        return (
          <text
            key={`score-${i}`}
            className="wheel-score"
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={FONT}
            fontSize={17}
            fontWeight={700}
            fill={inside ? '#fff' : WINE}
            pointerEvents="none"
          >
            {s}
          </text>
        )
      })}

      {/* Numeração das áreas */}
      {AREAS.map((a, i) => {
        const p = pt(R + 22, mid(i))
        const rated = scores[i] !== null
        const isSel = selected === i
        return (
          <g key={`badge-${a.id}`} onClick={interactive ? () => onSelect?.(i) : undefined} cursor={interactive ? 'pointer' : 'default'}>
            <circle cx={p.x} cy={p.y} r={14} fill={isSel ? WINE : rated ? ROSE_TINT : OFFWHITE} stroke={isSel ? WINE : ROSE} strokeWidth={1.3} />
            <text
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={FONT}
              fontSize={13}
              fontWeight={600}
              fill={isSel ? '#fff' : WINE}
              pointerEvents="none"
            >
              {a.id}
            </text>
          </g>
        )
      })}

      {/* Áreas clicáveis (acima de tudo, exceto numeração) */}
      {interactive &&
        AREAS.map((a, i) => (
          <path
            key={`hit-${a.id}`}
            d={wedge(R, i)}
            className="wheel-hit"
            role="button"
            tabIndex={0}
            aria-label={`${a.id}. ${a.name}${scores[i] !== null ? `, nota ${scores[i]}` : ', sem nota'}`}
            aria-pressed={selected === i}
            onClick={() => onSelect?.(i)}
            onKeyDown={key(i)}
          />
        ))}
    </svg>
  )
}
