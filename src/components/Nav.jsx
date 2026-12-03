import { useEffect, useState } from 'react'
import { nav, waLink } from '../data/site'
import Icon from './Icon'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 20)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) spy.observe(el)
    })
    return () => {
      removeEventListener('scroll', onScroll)
      spy.disconnect()
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a href="#inicio" className="logo" onClick={() => setOpen(false)}>
        flavio<span>.systems</span>
        <i className="caret" aria-hidden="true" />
      </a>
      <nav aria-label="Principal">
        <ul>
          {nav.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="btn btn-primary btn-sm nav-cta" href={waLink('Olá Flavio! Vim pelo site e quero um orçamento.')} target="_blank" rel="noreferrer">
        Orçamento
      </a>
      <button className="nav-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu'} />
      </button>
    </header>
  )
}
