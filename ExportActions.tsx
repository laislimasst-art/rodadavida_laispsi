import { useState } from 'react'
import { exportPdf, exportPng } from '../exporter'

interface Props {
  getNode: () => HTMLElement | null
  baseName: string
}

export default function ExportActions({ getNode, baseName }: Props) {
  const [busy, setBusy] = useState<'png' | 'pdf' | null>(null)
  const [error, setError] = useState<string | null>(null)

  const run = async (kind: 'png' | 'pdf') => {
    const node = getNode()
    if (!node) return
    setBusy(kind)
    setError(null)
    try {
      if (kind === 'png') await exportPng(node, `${baseName}.png`)
      else await exportPdf(node, `${baseName}.pdf`)
    } catch (e) {
      console.warn('Falha ao exportar', e)
      setError('Não foi possível gerar o arquivo agora. Tente novamente ou faça uma captura de tela.')
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="export-actions">
      <div className="btn-row">
        <button type="button" className="btn btn-secondary" disabled={!!busy} onClick={() => run('pdf')}>
          {busy === 'pdf' ? 'Gerando PDF…' : '⬇ Baixar em PDF'}
        </button>
        <button type="button" className="btn btn-secondary" disabled={!!busy} onClick={() => run('png')}>
          {busy === 'png' ? 'Gerando imagem…' : '⬇ Salvar como imagem'}
        </button>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
