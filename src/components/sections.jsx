import { useState } from 'react'
import { Menu, X, Instagram, MessageCircle, MapPin } from 'lucide-react'
import { PRO, IMAGES, GRUPOS, TRAT, wa, ig, maps } from '../data/content'
import { KITS, brl } from '../data/produtos'
import { Btn, Arco } from './ui'

// Os links começam com / para funcionarem também a partir da página de produtos.
const LINKS = [['Sobre', '/#sobre'], ['Tratamentos', '/#tratamentos'], ['Como funciona', '/#atendimento'], ['Produtos', '/produtos']]

const wrap = 'mx-auto max-w-7xl px-5 md:px-10'

export function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-blush/10 bg-vinho/95 text-blush backdrop-blur">
      <div className={`${wrap} flex h-[4.5rem] items-center justify-between`}>
        <a href="/#top" aria-label={`${PRO.nome}, início`}><img src="/marca-horizontal-branca.png" alt={PRO.nome} className="h-10 w-auto opacity-95" /></a>
        <nav className="hidden items-center gap-9 text-[15px] md:flex">
          {LINKS.map(([l, h]) => <a key={h} href={h} className="text-blush/75 transition-colors hover:text-blush">{l}</a>)}
          <a href={wa()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ouro px-6 py-2.5 font-medium text-tinta transition-colors hover:bg-blush">Agendar</a>
        </nav>
        <button className="p-2 md:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-blush/10 px-5 pb-8 pt-3 md:hidden">
          {LINKS.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="display py-3 text-3xl">{l}</a>)}
          <a href={wa()} target="_blank" rel="noopener noreferrer" className="mt-4 rounded-full bg-ouro py-4 text-center font-medium text-tinta">Agendar pelo WhatsApp</a>
        </nav>
      )}
    </header>
  )
}

export function Hero() {
  const d = (s) => ({ animationDelay: `${s}s` })
  const fatos = [['Registro', PRO.registro], ['Formação', 'Farmácia, com pós em farmacologia clínica e em estética'], ['Atendimento', PRO.cidade]]
  return (
    <section id="top" className="relative overflow-hidden bg-vinho text-blush">
      <div className={`${wrap} grid min-h-[100svh] items-center gap-14 pb-12 pt-32 md:grid-cols-12 md:pt-36`}>
        <div className="md:col-span-7">
          <p className="hero-in mb-8 text-[15px] text-rose" style={d(0.05)}>{PRO.nome}, {PRO.titulo.toLowerCase()}</p>
          <h1 className="hero-in display text-[clamp(3.1rem,7.6vw,7.4rem)] font-normal leading-[.95]" style={d(0.15)}>
            Antes do procedimento, a pele é ouvida.
          </h1>
          <p className="hero-in mt-8 max-w-md text-lg font-light leading-relaxed text-blush/80" style={d(0.35)}>
            Cada pele tem uma história. O cuidado começa por uma avaliação individual e segue o que a ciência e a sua pele indicam.
          </p>
          <div className="hero-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" style={d(0.5)}>
            <Btn href={wa()} tone="ouro" icon={MessageCircle}>Agendar avaliação</Btn>
            <a href="/produtos" className="border-b border-rose/50 pb-1 text-[15px] transition-colors hover:border-blush">Ver produtos para casa</a>
          </div>
        </div>
        <div className="hero-in md:col-span-5" style={d(0.25)}>
          <Arco src={IMAGES.hero} alt="Close de pele com creme aplicado na maçã do rosto" className="mx-auto aspect-[3/4] w-[78%] max-w-sm md:w-full" />
        </div>
      </div>
      <dl className={`${wrap} grid gap-6 border-t border-blush/15 py-8 text-sm sm:grid-cols-3`}>
        {fatos.map(([a, b]) => <div key={a}><dt className="text-rose">{a}</dt><dd className="mt-1 text-blush/90">{b}</dd></div>)}
      </dl>
    </section>
  )
}

export function Filosofia() {
  return (
    <section id="filosofia" className="bg-blush py-24 md:py-36">
      <div className={`${wrap} grid gap-12 md:grid-cols-12`}>
        <h2 className="display text-[clamp(2.6rem,5.5vw,5rem)] leading-[1.02] text-vinho md:col-span-7">Duas peles nunca pedem a mesma coisa.</h2>
        <div className="space-y-6 text-lg leading-relaxed md:col-span-4 md:col-start-9 md:pt-3">
          <p>Idade, rotina, hormônios, clima e histórico mudam o que a pele precisa. Por isso nenhum tratamento é definido antes de olhar para ela com atenção.</p>
          <p>Depois da conversa e do exame da pele, o plano é montado em etapas, com os produtos e as técnicas que fazem sentido para o seu caso.</p>
        </div>
      </div>
    </section>
  )
}

export function Sobre() {
  const forms = [['Graduação', 'Farmácia'], ['Pós-graduação', 'Farmacologia clínica, com ênfase em prescrição farmacêutica'], ['Pós-graduação', 'Estética']]
  return (
    <section id="sobre" className={`${wrap} grid items-center gap-16 py-24 md:grid-cols-12 md:py-36`}>
      <div className="md:col-span-5">
        <Arco src={IMAGES.sobre} alt={`Retrato de ${PRO.nome}`} line="border-rose" className="aspect-[4/5] w-[85%] md:w-full" />
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <h2 className="display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[1.04] text-vinho">A ciência por trás de cada decisão estética.</h2>
        <p className="mt-7 max-w-lg text-lg leading-relaxed">Sou farmacêutica e esteta. Conheço os ativos, como a pele reage a eles e quando um procedimento deve esperar. É esse olhar que orienta cada atendimento.</p>
        <dl className="mt-10 divide-y divide-vinho/15 border-y border-vinho/15">
          {forms.map(([a, b]) => <div key={b} className="grid gap-1 py-4 sm:grid-cols-3"><dt className="pt-1 text-sm text-taupe">{a}</dt><dd className="display text-xl sm:col-span-2">{b}</dd></div>)}
        </dl>
        <p className="mt-8 text-taupe">{PRO.nome}, {PRO.registro}</p>
      </div>
    </section>
  )
}

export function Tratamentos() {
  const [sel, setSel] = useState(0)
  const t = TRAT[sel]
  return (
    <section id="tratamentos" className="bg-tinta py-24 text-blush md:py-36">
      <div className={wrap}>
        <h2 className="display max-w-3xl text-[clamp(2.6rem,5.5vw,5rem)] leading-[1.02]">Oito tratamentos, três formas de cuidar.</h2>
        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            {GRUPOS.map((g, gi) => (
              <div key={g.nome} className="mb-10">
                <p className="mb-3 text-sm text-rose"><span className="font-medium text-ouro">{g.nome}.</span> {g.nota}</p>
                {TRAT.map((x, i) => x.g === gi && (
                  <button key={x.nome} onClick={() => setSel(i)} aria-pressed={sel === i}
                    className={`display flex w-full items-center gap-4 border-t border-blush/15 py-4 text-left text-3xl transition-colors md:text-[2.6rem] ${sel === i ? 'text-ouro' : 'text-blush/70 hover:text-blush'}`}>
                    <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full bg-ouro transition-opacity ${sel === i ? 'opacity-100' : 'opacity-0'}`} />
                    {x.nome}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <aside aria-live="polite" className="arch self-start bg-vinho px-8 pb-10 pt-28 md:sticky md:top-28 md:col-span-5 md:px-12">
            <p className="text-sm text-rose">{GRUPOS[t.g].nome}</p>
            <h3 className="display mt-2 text-4xl text-blush">{t.nome}</h3>
            <p className="mt-5 leading-relaxed text-blush/85">{t.desc}</p>
            <div className="mt-8 border-t border-blush/20 pt-5">
              <p className="text-sm text-ouro">Objetivo</p>
              <p className="mt-1 text-blush">{t.obj}</p>
            </div>
            <a href={wa(`Olá! Tenho interesse em ${t.nome.toLowerCase()}. Gostaria de agendar uma avaliação.`)} target="_blank" rel="noopener noreferrer"
               className="mt-8 inline-block border-b border-ouro pb-1 text-[15px] text-blush transition-colors hover:text-ouro">Perguntar sobre {t.nome.toLowerCase()}</a>
          </aside>
        </div>
      </div>
    </section>
  )
}

export function Diferencial() {
  return (
    <section className="bg-blush py-24 md:py-32">
      <div className={`${wrap} grid gap-14 md:grid-cols-12`}>
        <h2 className="display text-4xl leading-[1.05] text-vinho md:col-span-5 md:text-5xl">O atendimento não começa pela escolha do procedimento.</h2>
        <div className="md:col-span-6 md:col-start-7">
          <p className="text-sm text-taupe">Não começa por</p>
          <p className="display mt-2 text-3xl text-taupe line-through decoration-vinho/60 decoration-1 md:text-4xl">“Quero fazer peeling.”</p>
          <p className="mt-10 text-sm text-taupe">Começa por</p>
          <p className="display mt-2 text-4xl italic text-vinho md:text-6xl">“O que a minha pele está pedindo?”</p>
          <p className="mt-10 max-w-md text-lg leading-relaxed">Só depois de entender a pele, o histórico e a rotina é que o procedimento entra, ou não entra, no plano.</p>
        </div>
      </div>
    </section>
  )
}

export function Atendimento() {
  const steps = [['Agendamento', 'Você chama pelo WhatsApp e escolhe um horário para a avaliação.'], ['Avaliação', 'Conversa sobre sua rotina e histórico, e análise da pele.'], ['Plano de cuidado', 'Definição dos tratamentos, da ordem e do intervalo entre eles.'], ['Atendimento', 'Procedimentos feitos com calma, e orientações para o dia a dia.']]
  const romano = ['I', 'II', 'III', 'IV']
  return (
    <section id="atendimento" className={`${wrap} py-24 md:py-36`}>
      <h2 className="display max-w-2xl text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[1.04] text-vinho">Do primeiro contato ao plano de cuidado.</h2>
      <ol className="mt-16 grid gap-12 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
        {steps.map(([a, b], i) => (
          <li key={a} className="border-t border-vinho/20 pt-6">
            <span className="display text-6xl text-ouro">{romano[i]}</span>
            <h3 className="display mt-4 text-2xl text-vinho">{a}</h3>
            <p className="mt-2 leading-relaxed text-tinta/80">{b}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function ProdutosChamada() {
  return (
    <section id="produtos" className="bg-vinho py-24 text-blush md:py-32">
      <div className={`${wrap} grid gap-14 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <h2 className="display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[1.04]">O cuidado continua em casa.</h2>
          <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-blush/80">Kits montados por tipo de pele e opções para presentear. O pedido é feito pelo WhatsApp e a entrega é combinada com você.</p>
          <a href="/produtos" className="mt-10 inline-flex rounded-full bg-ouro px-8 py-4 text-[15px] font-medium text-tinta transition-colors hover:bg-blush">Ver todos os produtos</a>
        </div>
        <ul className="md:col-span-6 md:col-start-7">
          {KITS.map((k) => (
            <li key={k.nome} className="border-b border-blush/15 py-5 first:pt-0">
              <div className="flex items-baseline gap-3">
                <span className="display text-2xl md:text-3xl">{k.nome}</span>
                <span aria-hidden="true" className="mb-1.5 flex-1 border-b border-dotted border-rose/40" />
                <span className="display text-2xl text-ouro md:text-3xl">{brl(k.preco)}</span>
              </div>
              <p className="mt-1 text-sm text-rose">{k.nota}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="bg-ouro px-5 py-28 text-tinta md:py-40">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="display text-[clamp(2.8rem,8vw,7rem)] leading-[.95]">Vamos olhar para a sua pele?</h2>
        <p className="mx-auto mt-6 max-w-md text-lg">Agende uma avaliação e saia com um plano pensado para você.</p>
        <Btn href={wa()} tone="vinho" icon={MessageCircle} className="mt-10">Agendar pelo WhatsApp</Btn>
      </div>
    </section>
  )
}

export function Footer() {
  const L = 'flex items-center gap-3 text-blush/80 transition-colors hover:text-blush'
  return (
    <footer className="bg-tinta px-5 py-16 text-blush md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div><img src="/marca-horizontal-branca.png" alt={PRO.nome} className="h-16 w-auto" /><p className="mt-4 text-sm text-rose">{PRO.titulo}, {PRO.registro}</p></div>
        <div className="space-y-4 text-sm">
          <a className={L} href={wa()} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} strokeWidth={1.6} />WhatsApp</a>
          <a className={L} href={ig} target="_blank" rel="noopener noreferrer"><Instagram size={17} strokeWidth={1.6} />@{PRO.instagram}</a>
          <a className={L} href={maps} target="_blank" rel="noopener noreferrer"><MapPin size={17} strokeWidth={1.6} />{PRO.endereco}, {PRO.cidade}</a>
        </div>
        <p className="text-sm leading-relaxed text-blush/55 md:text-right">Os resultados variam de pessoa para pessoa. Todo procedimento é indicado após avaliação individual.</p>
      </div>
    </footer>
  )
}
