import BrokenWall from './BrokenWall'
import Icon from './Icon'
import heroSource from './Hero.jsx?raw'
import { contact, waLink, mailLink } from '../data/site'

const title = 'Construo, hospedo e mantenho sistemas que rodam negócios.'

export default function Hero() {
  return (
    <section id="inicio" className="hero band">
      <div className="hero-text">
        <p className="hero-kicker">
          <span className="live" aria-hidden="true" />
          Flavio Ott, desenvolvedor em {contact.city}
        </p>
        <h1 className="hero-title" aria-label={title}>
          {title.split(' ').map((word, i) => (
            <span key={i}>
              <span className="word" style={{ '--i': i }} aria-hidden="true">{word}</span>{' '}
            </span>
          ))}
        </h1>
        <p className="hero-sub">
          Hospedagem de sites, APIs e bots. SaaS próprios para WhatsApp, salões de beleza e
          nail designers. E um sistema de ordem de serviço completo rodando todos os dias numa
          empresa da região.
        </p>
        <div className="hero-cta">
          <a className="btn btn-primary" href={waLink('Olá Flavio! Vim pelo site e quero solicitar um orçamento.')} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" /> Pedir orçamento
          </a>
          {contact.email && (
            <a className="btn btn-ghost" href={mailLink('Contato pelo flavio.systems')}>
              <Icon name="mail" /> Enviar e-mail
            </a>
          )}
        </div>
        <ul className="hero-facts">
          <li><strong>4</strong> sistemas próprios em produção</li>
          <li><strong>3</strong> tipos de hospedagem: sites, APIs e bots</li>
          <li><strong>1</strong> pessoa do código ao suporte</li>
        </ul>
      </div>
      <BrokenWall source={heroSource} file="src/components/Hero.jsx" seed={11} className="hero-wall" />
    </section>
  )
}
