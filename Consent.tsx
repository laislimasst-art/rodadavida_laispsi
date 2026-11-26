import { useState } from 'react'

interface Props {
  alreadyConsented: boolean
  onAccept: () => void
  onBack: () => void
}

export function PrivacyPoints() {
  return (
    <ul className="check-list">
      <li>
        <strong>Suas respostas ficam somente neste navegador e neste aparelho.</strong> Elas são guardadas no armazenamento local do seu navegador (localStorage).
      </li>
      <li>
        <strong>Nada é enviado para a internet.</strong> Não há servidor, banco de dados, login, cadastro nem envio de respostas para terceiros.
      </li>
      <li>
        <strong>Não pedimos nome, e-mail, telefone ou senha</strong> e não identificamos você por IP, impressão digital do aparelho ou rastreadores.
      </li>
      <li>
        <strong>A psicóloga responsável não tem acesso automático</strong> às suas respostas individuais. Se você quiser compartilhar seu resultado, essa escolha é sua.
      </li>
      <li>
        <strong>Você pode apagar tudo quando quiser</strong>, na tela inicial ou na página de privacidade.
      </li>
    </ul>
  )
}

export default function Consent({ alreadyConsented, onAccept, onBack }: Props) {
  const [ok, setOk] = useState(alreadyConsented)

  return (
    <section className="screen">
      <h2 className="serif h2">Antes de começar: sua privacidade</h2>
      <p className="lead">Este é um espaço seu. Veja, em linguagem simples, como cuidamos das suas informações:</p>

      <div className="card">
        <PrivacyPoints />
      </div>

      <div className="card card-warm">
        <h3 className="serif h3">Importante saber</h3>
        <p>
          Como os dados ficam no seu navegador, <strong>limpar os dados do navegador, trocar de aparelho ou usar outro navegador pode causar a perda de acesso às suas
          respostas</strong>. Para voltar a elas, acesse o mesmo link usando o mesmo navegador e o mesmo dispositivo. Ao concluir, baixe seu resultado em PDF ou imagem para
          guardá-lo com você.
        </p>
      </div>

      <label className="consent">
        <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <span>Li e entendi como as minhas respostas são guardadas e concordo em preencher a Roda da Vida.</span>
      </label>

      <div className="nav-row">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Voltar
        </button>
        <button type="button" className="btn btn-primary" disabled={!ok} onClick={onAccept}>
          Continuar
        </button>
      </div>
    </section>
  )
}
