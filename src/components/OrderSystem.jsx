import Reveal from './Reveal'
import Icon from './Icon'
import { waLink } from '../data/site'

const modules = [
  { icon: 'money', name: 'Financeiro', text: 'Contas a pagar e a receber ligadas às ordens.' },
  { icon: 'pin', name: 'Visitas', text: 'Agenda de visitas técnicas por executor.' },
  { icon: 'list', name: 'Atividades', text: 'Tarefas da equipe com prazo e responsável.' },
  { icon: 'briefcase', name: 'Comercial', text: 'Propostas e negociações até virar ordem.' },
  { icon: 'sun', name: 'Energia solar', text: 'Fluxo de cada projeto fotovoltaico, etapa por etapa.' },
  { icon: 'chart', name: 'Relatórios', text: 'Relatórios emitidos direto do sistema.' },
  { icon: 'invoice', name: 'Cobranças', text: 'Emissão de cobranças para os clientes.' },
  { icon: 'receipt', name: 'Recibos', text: 'Recibos gerados a cada pagamento.' },
  { icon: 'phone', name: 'App do executor', text: 'Aplicativo mobile para quem está em campo.' },
]

const flow = ['Proposta', 'Visita técnica', 'Projeto', 'Homologação', 'Instalação', 'Ligação']

export default function OrderSystem() {
  return (
    <section id="ordem-de-servico" className="band section">
      <div className="os-top">
        <Reveal className="section-head">
          <h2>Um sistema de ordem de serviço que roda a empresa inteira</h2>
          <p>
            Desenvolvido para uma empresa da minha região e em uso no dia a dia: do comercial ao
            recibo, com o técnico em campo usando o aplicativo no celular.
          </p>
          <a className="btn btn-primary" href={waLink('Olá Flavio! Quero um sistema de ordem de serviço para minha empresa.')} target="_blank" rel="noreferrer">
            Quero um sistema assim <Icon name="arrow" size={18} />
          </a>
        </Reveal>

        <Reveal className="os-phone-wrap" delay={150}>
          <div className="phone os-phone">
            <div className="phone-status"><span>9:41</span><span>●●●</span></div>
            <p className="phone-label">Ordem de serviço #1042</p>
            <p className="phone-title">Visita técnica</p>
            <p className="os-client">Residência, Taquara · 14:00</p>
            <ul className="os-check">
              <li className="done">Conferir padrão de entrada</li>
              <li className="done">Fotos do telhado</li>
              <li>Medição do quadro</li>
              <li>Assinatura do cliente</li>
            </ul>
            <span className="phone-btn">Finalizar visita</span>
          </div>
        </Reveal>
      </div>

      <Reveal className="flow" aria-label="Exemplo de fluxo de um projeto de energia solar">
        <p className="flow-title"><Icon name="sun" size={18} /> Exemplo de fluxo de um projeto de energia solar</p>
        <ol className="flow-track" style={{ '--n': flow.length }}>
          {flow.map((step, i) => (
            <li key={step} style={{ '--i': i }}>
              <span className="flow-node" />
              {step}
            </li>
          ))}
          <span className="flow-token" aria-hidden="true" />
        </ol>
      </Reveal>

      <div className="modules">
        {modules.map((m, i) => (
          <Reveal key={m.name} delay={(i % 3) * 80} className="module">
            <Icon name={m.icon} size={24} />
            <div>
              <h3>{m.name}</h3>
              <p>{m.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
