import { PrivacyPoints } from './Consent'

interface Props {
  hasData: boolean
  storageOk: boolean
  onDelete: () => void
  onBack: () => void
}

export default function Privacy({ hasData, storageOk, onDelete, onBack }: Props) {
  return (
    <section className="screen">
      <h2 className="serif h2">Privacidade e dados</h2>
      <p className="lead">Em linguagem simples: o que acontece com as suas respostas.</p>

      <div className="card">
        <PrivacyPoints />
      </div>

      <div className="card card-warm">
        <h3 className="serif h3">Onde ficam os meus dados?</h3>
        <p>
          No armazenamento local do navegador que você está usando agora, neste aparelho. Isso <strong>não é uma conta online nem um backup na nuvem</strong>. Por isso:
        </p>
        <ul className="plain-list">
          <li>Para voltar às suas respostas, acesse o mesmo link no mesmo navegador e no mesmo dispositivo.</li>
          <li>Limpar os dados do navegador, trocar de aparelho ou usar outro navegador pode causar a perda de acesso às respostas.</li>
          <li>Abas anônimas/privadas costumam apagar tudo ao serem fechadas.</li>
          <li>Guarde seu resultado em PDF ou imagem sempre que quiser ter uma cópia pessoal.</li>
        </ul>
        {!storageOk && <p className="error">Este navegador está bloqueando o armazenamento local, então nada está sendo salvo agora.</p>}
      </div>

      <div className="card">
        <h3 className="serif h3">Apagar meus dados</h3>
        <p>Você pode remover do navegador todas as notas, reflexões e datas salvas. Essa ação não pode ser desfeita.</p>
        <button type="button" className="btn btn-danger-outline" disabled={!hasData} onClick={onDelete}>
          Apagar todos os meus dados deste navegador
        </button>
        {!hasData && <p className="tiny muted">Não há dados salvos neste navegador.</p>}
      </div>

      <div className="nav-row">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Voltar
        </button>
      </div>
    </section>
  )
}
