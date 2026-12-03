// Dados de contato: altere aqui e o site inteiro acompanha.
// O e-mail vem de VITE_CONTACT_EMAIL (arquivo .env.local).
export const contact = {
  name: 'Flavio Ott',
  city: 'Taquara, RS',
  phoneDisplay: '(55) 9 9680-2604',
  whatsapp: '5555996802604', // 55 (Brasil) + 55 (DDD) + 996802604
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  linkedin: 'https://www.linkedin.com/in/flavio-ott-205888293/',
  domain: 'flavio.systems',
}

export const waLink = (text) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`

export const mailLink = (subject, body = '') =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export const nav = [
  { id: 'servicos', label: 'Serviços' },
  { id: 'produtos', label: 'Produtos' },
  { id: 'ordem-de-servico', label: 'Ordem de serviço' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'contato', label: 'Contato' },
]
