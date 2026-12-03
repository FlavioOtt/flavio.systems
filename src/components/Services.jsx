import Reveal from './Reveal'
import Icon from './Icon'
import { waLink } from '../data/site'

const services = [
  {
    icon: 'globe',
    title: 'Hospedagem de sites',
    text: 'Seu site no ar com domínio, SSL e e-mail configurados. Eu cuido das atualizações e você cuida do negócio.',
    items: ['Domínio e certificado SSL', 'Publicação e atualizações', 'Backups e monitoramento'],
  },
  {
    icon: 'api',
    title: 'Hospedagem de APIs',
    text: 'Back-ends e integrações rodando em servidor próprio, com banco de dados, filas e acesso protegido.',
    items: ['Banco de dados gerenciado', 'Rotas protegidas por token', 'Logs para investigar falhas'],
  },
  {
    icon: 'bot',
    title: 'Hospedagem de bots',
    text: 'Bots de WhatsApp, Telegram ou Discord ligados 24 horas, reiniciando sozinhos se algo cair.',
    items: ['Execução contínua', 'Reinício automático', 'Integração com a WAPI'],
  },
  {
    icon: 'code',
    title: 'Sistemas sob medida',
    text: 'Quando a planilha não dá mais conta: sistemas web e aplicativos feitos para o processo da sua empresa.',
    items: ['Levantamento do processo', 'Painel web e app mobile', 'Relatórios e documentos'],
  },
]

export default function Services() {
  const track = (e) => {
    const b = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - b.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - b.top}px`)
  }

  return (
    <section id="servicos" className="band section">
      <Reveal className="section-head split">
        <h2>Hospedagem e desenvolvimento, no mesmo lugar</h2>
        <p>
          Quem escreveu o sistema é quem cuida do servidor. Quando algo precisa mudar, você fala
          direto comigo, sem chamado e sem fila.
        </p>
      </Reveal>
      <div className="services">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 90} className="card service" onPointerMove={track}>
            <div className="service-icon"><Icon name={s.icon} size={26} /></div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul className="ticks">
              {s.items.map((it) => (
                <li key={it}><Icon name="check" size={16} /> {it}</li>
              ))}
            </ul>
            <a className="link" href={waLink(`Olá Flavio! Quero saber mais sobre: ${s.title}.`)} target="_blank" rel="noreferrer">
              Pedir orçamento <Icon name="arrow" size={16} />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
