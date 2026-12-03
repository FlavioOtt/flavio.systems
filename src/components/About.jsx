import Reveal from './Reveal'
import Icon from './Icon'
import { useInView } from '../hooks/useInView'
import { contact } from '../data/site'

const session = [
  ['$ whoami', 'flavio ott'],
  ['$ cat ~/cidade', 'Taquara, Rio Grande do Sul'],
  ['$ ls ~/em-producao', 'wapi/  salao/  nail-designer/  ordem-de-servico/'],
  ['$ cat ~/disponivel', 'projetos sob demanda, hospedagem, propostas de emprego'],
]

export default function About() {
  const [ref, inView] = useInView(0.3)

  return (
    <section id="sobre" className="band section section-alt">
      <div className="about">
        <Reveal className="about-text">
          <h2>Quem está do outro lado</h2>
          <p>
            Sou o Flavio Ott, desenvolvedor de sistemas em Taquara, RS. Crio produtos próprios,
            atendo empresas com sistemas sob medida e hospedo tudo o que entrego, então conheço
            cada projeto do primeiro commit ao servidor em produção.
          </p>
          <p>
            Trabalho perto de quem usa o sistema: a recepção do salão, a nail designer entre um
            atendimento e outro, o técnico em cima do telhado. É dali que saem as melhores decisões.
          </p>
          <div className="about-links">
            <a className="btn btn-ghost btn-sm" href={contact.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" size={18} /> LinkedIn
            </a>
            <a className="btn btn-ghost btn-sm" href="#contato">
              Falar comigo <Icon name="arrow" size={16} />
            </a>
          </div>
        </Reveal>

        <div ref={ref} className={`terminal ${inView ? 'run' : ''}`}>
          <div className="terminal-bar">
            <span /><span /><span />
            <em>flavio@{contact.domain}: ~</em>
          </div>
          <div className="terminal-body">
            {session.map(([cmd, out], i) => (
              <div key={cmd} className="term-row" style={{ '--i': i }}>
                <p className="cmd">{cmd}</p>
                <p className="out">{out}</p>
              </div>
            ))}
            <p className="cmd prompt" style={{ '--i': session.length }}>$ <i className="caret" /></p>
          </div>
        </div>
      </div>
    </section>
  )
}
