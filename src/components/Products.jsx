import Reveal from './Reveal'
import Icon from './Icon'
import { waLink } from '../data/site'

function WapiMock() {
  return (
    <div className="mock mock-wapi">
      <div className="req">
        <div className="req-head"><span className="verb">POST</span> /messages/send</div>
        <pre>{`{
  "to": "5551999990000",
  "text": "Seu horário está
    confirmado: sex, 14h."
}`}</pre>
        <div className="req-status"><span className="ok" /> 200 OK · enviado</div>
      </div>
      <div className="chat">
        <div className="chat-head"><span className="avatar" /> Cliente</div>
        <div className="bubble">
          Seu horário está confirmado: sex, 14h.
          <span className="ticks-blue">✓✓</span>
        </div>
        <div className="bubble in">Perfeito, obrigada!</div>
      </div>
    </div>
  )
}

const salonCols = [
  { pro: 'Ana', slots: [['09:00', 'Corte + escova', 2], ['13:00', 'Coloração', 3]] },
  { pro: 'Bruna', slots: [['10:00', 'Manicure', 1], ['11:00', 'Design de sobrancelha', 1], ['15:00', 'Progressiva', 3]] },
  { pro: 'Carla', slots: [['09:30', 'Maquiagem', 2], ['14:00', 'Hidratação', 2]] },
]

function SalonMock() {
  return (
    <div className="mock mock-salon">
      <div className="mock-bar">
        <strong>Agenda de hoje</strong>
        <span className="pill">7 atendimentos</span>
      </div>
      <div className="salon-grid">
        {salonCols.map((col) => (
          <div className="salon-col" key={col.pro}>
            <div className="salon-pro"><span className="avatar" />{col.pro}</div>
            {col.slots.map(([time, svc, h]) => (
              <div className="appt" key={time} style={{ '--h': h }}>
                <span>{time}</span>
                {svc}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mock-foot">
        <span>Caixa do dia</span>
        <span>Estoque: 2 itens acabando</span>
      </div>
    </div>
  )
}

const nailSlots = ['09:00', '10:30', '13:00', '14:30', '16:00', '17:30']

function NailMock() {
  return (
    <div className="mock mock-nail">
      <div className="phone">
        <div className="phone-status"><span>9:41</span><span>●●●</span></div>
        <p className="phone-title">Agendar horário</p>
        <div className="nail-services">
          <span className="chip-opt on">Alongamento em gel</span>
          <span className="chip-opt">Esmaltação em gel</span>
          <span className="chip-opt">Manutenção</span>
        </div>
        <p className="phone-label">Quinta, 12 de dezembro</p>
        <div className="nail-slots">
          {nailSlots.map((t, i) => (
            <span key={t} className={`slot ${i === 2 ? 'on' : ''} ${i === 1 ? 'off' : ''}`}>{t}</span>
          ))}
        </div>
        <span className="phone-btn">Confirmar 13:00</span>
      </div>
    </div>
  )
}

const products = [
  {
    id: 'wapi',
    name: 'WAPI',
    tag: 'API de WhatsApp',
    title: 'Envie mensagens de WhatsApp a partir do seu sistema',
    text: 'A WAPI expõe o WhatsApp como uma API: seu sistema faz uma chamada e a mensagem chega no celular do cliente. Serve para confirmações, lembretes, cobranças e bots de atendimento.',
    items: ['Envio de mensagens via API', 'Uso em bots e automações', 'Integração com qualquer linguagem'],
    url: 'https://flavio.systems/wapi',
    Mock: WapiMock,
  },
  {
    id: 'salao',
    name: 'Salão de Beleza',
    tag: 'SaaS de gestão',
    title: 'Agenda e loja do salão num só lugar',
    text: 'Agendamentos por profissional, cadastro de clientes e a gestão da loja do salão, para negócios que oferecem vários serviços ao mesmo tempo.',
    items: ['Agenda por profissional e serviço', 'Cadastro e histórico de clientes', 'Gestão de loja e caixa'],
    Mock: SalonMock,
  },
  {
    id: 'nail',
    name: 'Nail Designer',
    tag: 'SaaS de agendamento',
    title: 'Feito para a rotina de quem trabalha sozinha',
    text: 'Agendamentos e gestão pensados para nail designers: a cliente escolhe o serviço e o horário livre, e a profissional acompanha a agenda e o dia a dia do negócio.',
    items: ['Agendamento online pela cliente', 'Serviços com tempo e valor', 'Gestão do negócio'],
    url: 'https://flavio.systems/nail',
    Mock: NailMock,
  },
]

export default function Products() {
  return (
    <section id="produtos" className="band section section-alt">
      <Reveal className="section-head split">
        <h2>Produtos que eu mesmo desenvolvo e mantenho</h2>
        <p>Três SaaS em operação. Telas abaixo são ilustrativas, com dados de exemplo.</p>
      </Reveal>
      <div className="products">
        {products.map(({ id, name, tag, title, text, items, url, Mock }, i) => (
          <article className={`product ${i % 2 ? 'flip' : ''}`} key={id} id={`produto-${id}`}>
            <Reveal className="product-text">
              <p className="product-name">{name} <span>{tag}</span></p>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul className="ticks">
                {items.map((it) => (
                  <li key={it}><Icon name="check" size={16} /> {it}</li>
                ))}
              </ul>
              <a
                className="btn btn-ghost btn-sm"
                href={url || waLink(`Olá Flavio! Tenho interesse no ${name}.`)}
                {...(url ? {} : { target: '_blank', rel: 'noreferrer' })}
              >
                Quero conhecer o {name} <Icon name="arrow" size={16} />
              </a>
            </Reveal>
            <Reveal className="product-visual" delay={120}>
              <Mock />
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  )
}
