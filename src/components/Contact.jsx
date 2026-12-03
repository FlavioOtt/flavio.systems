import { useState } from 'react'
import Reveal from './Reveal'
import Icon from './Icon'
import { contact, waLink, mailLink } from '../data/site'

const topics = [
  { id: 'orcamento', label: 'Orçamento', subject: 'Pedido de orçamento' },
  { id: 'hospedagem', label: 'Hospedagem', subject: 'Hospedagem de site, API ou bot' },
  { id: 'emprego', label: 'Proposta de emprego', subject: 'Proposta de emprego' },
  { id: 'outro', label: 'Outro assunto', subject: 'Contato pelo site' },
]

export default function Contact() {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [topic, setTopic] = useState('orcamento')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const subject = topics.find((t) => t.id === topic).subject

  const compose = () =>
    `Olá Flavio! Meu nome é ${name.trim()}${company.trim() ? `, da ${company.trim()}` : ''}.\n` +
    `Assunto: ${subject}\n\n${message.trim()}`

  const send = (via) => {
    if (!name.trim() || !message.trim()) {
      setError('Preencha seu nome e a mensagem para continuar.')
      return
    }
    setError('')
    if (via === 'whatsapp') window.open(waLink(compose()), '_blank', 'noopener')
    else window.location.href = mailLink(subject, compose())
  }

  return (
    <section id="contato" className="band section contact-band">
      <div className="contact">
        <Reveal className="contact-info">
          <h2>Vamos conversar sobre o seu projeto</h2>
          <p>
            Para orçamentos ou propostas de emprego, me chame no WhatsApp ou mande um e-mail.
            Respondo pessoalmente.
          </p>
          <ul className="contact-list">
            <li>
              <a href={waLink('Olá Flavio! Vim pelo site.')} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" /> <span><small>WhatsApp</small>{contact.phoneDisplay}</span>
              </a>
            </li>
            {contact.email && (
              <li>
                <a href={mailLink('Contato pelo flavio.systems')}>
                  <Icon name="mail" /> <span><small>E-mail</small>{contact.email}</span>
                </a>
              </li>
            )}
            <li>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" /> <span><small>LinkedIn</small>Flavio Ott</span>
              </a>
            </li>
            <li>
              <div>
                <Icon name="pin" /> <span><small>Local</small>{contact.city}, atendo remoto</span>
              </div>
            </li>
          </ul>
        </Reveal>

        <Reveal as="form" className="card contact-form" delay={120} onSubmit={(e) => { e.preventDefault(); send('whatsapp') }} noValidate>
          <fieldset className="topics">
            <legend>Sobre o que é?</legend>
            {topics.map((t) => (
              <label key={t.id} className={topic === t.id ? 'on' : ''}>
                <input type="radio" name="topic" id={`topic-${t.id}`} value={t.id} checked={topic === t.id} onChange={() => setTopic(t.id)} />
                {t.label}
              </label>
            ))}
          </fieldset>
          <div className="field-row">
            <label className="field">
              <span>Seu nome</span>
              <input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
            </label>
            <label className="field">
              <span>Empresa (opcional)</span>
              <input id="contact-company" value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
            </label>
          </div>
          <label className="field">
            <span>Mensagem</span>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={topic === 'emprego' ? 'Conte sobre a vaga, o time e o modelo de trabalho.' : 'Conte o que você precisa e qual o prazo.'}
              required
            />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              <Icon name="whatsapp" /> Enviar pelo WhatsApp
            </button>
            {contact.email && (
              <button type="button" className="btn btn-ghost" onClick={() => send('email')}>
                <Icon name="mail" /> Enviar por e-mail
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
