/** Exportação do resultado em imagem (PNG) ou PDF — tudo gerado no próprio navegador. */

async function toPngDataUrl(node: HTMLElement): Promise<string> {
  const { toPng } = await import('html-to-image')
  if (document.fonts?.ready) await document.fonts.ready
  return toPng(node, { pixelRatio: 2, cacheBust: true, backgroundColor: '#FBF8F5' })
}

/** JPEG de alta qualidade: deixa o PDF leve (centenas de KB em vez de dezenas de MB). */
async function toJpegDataUrl(node: HTMLElement): Promise<string> {
  const { toJpeg } = await import('html-to-image')
  if (document.fonts?.ready) await document.fonts.ready
  return toJpeg(node, { pixelRatio: 2, quality: 0.92, cacheBust: true, backgroundColor: '#FBF8F5' })
}

function download(href: string, filename: string) {
  const a = document.createElement('a')
  a.href = href
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export async function exportPng(node: HTMLElement, filename: string): Promise<void> {
  const dataUrl = await toPngDataUrl(node)
  // Em celulares, abre a folha de compartilhamento nativa (salvar nas fotos, WhatsApp, etc.).
  const coarse = window.matchMedia?.('(pointer: coarse)').matches
  if (coarse && navigator.canShare) {
    try {
      const blob = await (await fetch(dataUrl)).blob()
      const file = new File([blob], filename, { type: 'image/png' })
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Minha Roda da Vida' })
        return
      }
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return
    }
  }
  download(dataUrl, filename)
}

export async function exportPdf(node: HTMLElement, filename: string): Promise<void> {
  const dataUrl = await toJpegDataUrl(node)
  const { jsPDF } = await import('jspdf')
  const img = new Image()
  img.src = dataUrl
  await img.decode()
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pageW = pdf.internal.pageSize.getWidth()
  const pageH = pdf.internal.pageSize.getHeight()
  const margin = 8
  const ratio = img.width / img.height
  let w = pageW - margin * 2
  let h = w / ratio
  if (h > pageH - margin * 2) {
    h = pageH - margin * 2
    w = h * ratio
  }
  pdf.setFillColor(251, 248, 245)
  pdf.rect(0, 0, pageW, pageH, 'F')
  pdf.addImage(dataUrl, 'JPEG', (pageW - w) / 2, margin, w, h)
  pdf.save(filename)
}
