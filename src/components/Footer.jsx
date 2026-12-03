import { contact, nav } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer band">
      <a href="#inicio" className="logo">flavio<span>.systems</span></a>
      <ul>
        {nav.map(({ id, label }) => (
          <li key={id}><a href={`#${id}`}>{label}</a></li>
        ))}
      </ul>
      <p>© {new Date().getFullYear()} {contact.name}. {contact.city}.</p>
    </footer>
  )
}
