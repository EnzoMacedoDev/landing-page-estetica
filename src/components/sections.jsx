import { useState } from 'react'
import { ArrowDown, Menu, X, Instagram, MessageCircle, MapPin } from 'lucide-react'
import { PRO, IMAGES, GRUPOS, TRAT, wa, ig, maps } from '../data/content'
import { Btn, Img, Motif } from './ui'

// Os links começam com / para funcionarem também a partir da página de produtos.
const LINKS = [['Filosofia', '/#filosofia'], ['Sobre', '/#sobre'], ['Tratamentos', '/#tratamentos'], ['Atendimento', '/#atendimento'], ['Produtos', '/produtos']]

export function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        <a href="/#top" aria-label={PRO.nome}><img src="/marca-horizontal-preta.png" alt={PRO.nome} className="h-10 w-auto" /></a>
        <nav className="hidden items-center gap-9 text-sm md:flex">
          {LINKS.map(([l, h]) => <a key={h} href={h} className="underline-offset-8 hover:underline">{l}</a>)}
          <a href={wa()} target="_blank" rel="noopener noreferrer" className="bg-mata px-5 py-2.5 text-ivory transition-colors hover:bg-cereja">Agendar</a>
        </nav>
        <button className="md:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-mata/10 bg-ivory px-5 pb-6 pt-3 md:hidden">
          {LINKS.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-3 font-serif text-2xl">{l}</a>)}
          <a href={wa()} target="_blank" rel="noopener noreferrer" className="mt-3 bg-mata py-4 text-center text-ivory">Agendar pelo WhatsApp</a>
        </nav>
      )}
    </header>
  )
}

export function Hero() {
  const d = (s) => ({ animationDelay: `${s}s` })
  return (
    <section id="top" className="relative mx-auto grid min-h-[100svh] max-w-7xl items-end gap-10 px-5 pb-14 pt-28 md:grid-cols-12 md:px-10">
      <div className="md:col-span-7 md:pb-8">
        <p className="hero-in mb-8 max-w-xs text-sm text-oliva" style={d(0.1)}>{PRO.titulo} · Farmácia, farmacologia clínica e estética</p>
        <h1 className="hero-in font-serif text-[clamp(3rem,9.5vw,8rem)] font-light leading-[.92] tracking-tight" style={d(0.25)}>
          Antes do procedimento, a pele <em className="text-cereja">é ouvida.</em>
        </h1>
        <p className="hero-in mt-8 max-w-md text-lg leading-relaxed text-mata/80" style={d(0.5)}>
          Cada pele tem uma história e uma necessidade. Aqui, o cuidado começa por uma avaliação individual e segue o que a ciência e a sua pele indicam.
        </p>
        <div className="hero-in mt-10 flex flex-wrap items-center gap-6" style={d(0.7)}>
          <Btn href={wa()}>Agendar avaliação pelo WhatsApp</Btn>
          <a href="#filosofia" className="group flex items-center gap-2 text-sm">Conhecer o atendimento <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" /></a>
        </div>
      </div>
      <div className="hero-in relative md:col-span-5" style={d(0.4)}>
        <div className="absolute -left-6 top-10 hidden h-3/4 w-3/4 bg-areia md:block" />
        <Img src={IMAGES.hero} alt="Retrato editorial de pele cuidada" className="relative aspect-[4/5] w-full md:ml-8 md:translate-y-6" />
      </div>
    </section>
  )
}

export function Filosofia() {
  return (
    <section id="filosofia" className="bg-salvia/30 py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-10">
        <h2 className="font-serif text-4xl font-light leading-tight md:col-span-6 md:text-6xl">Duas peles nunca pedem a mesma coisa.</h2>
        <div className="space-y-6 text-lg leading-relaxed md:col-span-5 md:col-start-8 md:pt-4">
          <p>Idade, rotina, hormônios, clima e histórico mudam o que a pele precisa. Por isso nenhum tratamento é definido antes de olhar para ela com atenção.</p>
          <p>Depois de conversar com você e examinar a pele, o plano é montado em etapas, com os produtos e as técnicas que fazem sentido para o seu caso.</p>
          <p className="border-l-2 border-cereja pl-5 font-serif text-2xl">Acolhimento para você se sentir à vontade; critério para decidir bem.</p>
        </div>
      </div>
    </section>
  )
}

export function Sobre() {
  const forms = [['Graduação', 'Farmácia'], ['Pós-graduação', 'Farmacologia Clínica, com ênfase em Prescrição Farmacêutica'], ['Pós-graduação', 'Estética']]
  return (
    <section id="sobre" className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-12 md:px-10 md:py-36">
      <div className="relative md:col-span-5">
        <Img src={IMAGES.sobre} alt={`Retrato de ${PRO.nome}`} className="aspect-[3/4] w-full" />
        <div className="absolute -bottom-6 right-4 bg-mata px-6 py-4 text-ivory md:-right-10"><p className="font-serif text-xl">{PRO.nome}</p><p className="text-sm text-areia">{PRO.registro}</p></div>
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <h2 className="font-serif text-4xl font-light leading-tight md:text-5xl">A ciência por trás de cada decisão estética.</h2>
        <p className="mt-6 max-w-lg text-lg leading-relaxed">Sou farmacêutica e esteta. Conheço os ativos, como a pele reage a eles e quando um procedimento deve esperar. É esse olhar que orienta cada atendimento.</p>
        <dl className="mt-10 divide-y divide-mata/15 border-y border-mata/15">
          {forms.map(([a, b]) => <div key={b} className="grid gap-1 py-4 sm:grid-cols-3"><dt className="text-sm text-oliva">{a}</dt><dd className="font-serif text-xl sm:col-span-2">{b}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}

export function Tratamentos() {
  const [sel, setSel] = useState(0)
  const t = TRAT[sel]
  return (
    <section id="tratamentos" className="bg-areia/50 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <h2 className="max-w-2xl font-serif text-4xl font-light leading-tight md:text-6xl">Oito tratamentos, três formas de cuidar.</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            {GRUPOS.map((g, gi) => (
              <div key={g.nome} className="mb-8">
                <p className="mb-2 flex flex-wrap items-baseline gap-3 text-sm text-oliva"><span className="font-semibold">{g.nome}</span>{g.nota}</p>
                {TRAT.map((x, i) => x.g === gi && (
                  <button key={x.nome} onClick={() => setSel(i)} aria-pressed={sel === i}
                    className={`block w-full border-t border-mata/20 py-4 text-left font-serif text-3xl transition-all duration-300 md:text-4xl ${sel === i ? 'pl-4 text-cereja' : 'hover:pl-2'}`}>{x.nome}</button>
                ))}
              </div>
            ))}
          </div>
          <aside aria-live="polite" className="self-start bg-ivory p-8 md:sticky md:top-24 md:col-span-5">
            <Motif i={sel} active />
            <h3 className="mt-4 font-serif text-3xl">{t.nome}</h3>
            <p className="mt-3 leading-relaxed">{t.desc}</p>
            <p className="mt-5 border-t border-mata/15 pt-4"><span className="text-sm text-oliva">Objetivo</span><br />{t.obj}</p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export function Diferencial() {
  return (
    <section className="bg-mata py-24 text-ivory md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-2 md:px-10">
        <h2 className="font-serif text-4xl font-light leading-tight md:text-6xl">O atendimento não começa pela escolha do procedimento.</h2>
        <div className="grid gap-px bg-ivory/20 sm:grid-cols-2">
          <div className="bg-mata p-6"><p className="mb-4 text-sm text-salvia">Não começa por</p><p className="font-serif text-2xl text-ivory/60 line-through decoration-cereja">“Quero fazer peeling.”</p></div>
          <div className="bg-oliva/40 p-6"><p className="mb-4 text-sm text-areia">Começa por</p><p className="font-serif text-2xl">“O que a minha pele está pedindo?”</p></div>
          <p className="bg-mata p-6 leading-relaxed text-ivory/80 sm:col-span-2">Só depois de entender a pele, o histórico e a sua rotina é que o procedimento entra, ou não entra, no plano.</p>
        </div>
      </div>
    </section>
  )
}

export function Atendimento() {
  const steps = [['Agendamento', 'Você chama pelo WhatsApp e escolhe um horário para a avaliação.'], ['Avaliação', 'Conversa sobre sua rotina e histórico, e análise da pele.'], ['Plano de cuidado', 'Definição dos tratamentos, da ordem e do intervalo entre eles.'], ['Atendimento', 'Procedimentos feitos com calma, e orientações para o dia a dia.']]
  return (
    <section id="atendimento" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
      <h2 className="max-w-xl font-serif text-4xl font-light md:text-5xl">Como funciona, do primeiro contato ao plano.</h2>
      <ol className="mt-14 grid gap-10 md:grid-cols-4">
        {steps.map(([a, b], i) => (
          <li key={a} className={`border-t border-mata pt-5 ${i % 2 ? 'md:mt-12' : ''}`}>
            <span className="font-serif text-5xl text-salvia">{i + 1}</span>
            <h3 className="mt-3 font-serif text-2xl">{a}</h3><p className="mt-2 leading-relaxed text-mata/80">{b}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function ProdutosChamada() {
  return (
    <section id="produtos" className="bg-salvia/30 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-end gap-10 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <p className="mb-4 text-sm text-oliva">Cuidado em casa</p>
          <h2 className="font-serif text-4xl font-light leading-tight md:text-6xl">O cuidado continua depois do atendimento.</h2>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <p className="text-lg leading-relaxed">Dermocosméticos e kits por tipo de pele, para manter a rotina em casa. Peça pelo WhatsApp.</p>
          <a href="/produtos" className="group relative mt-8 inline-flex items-center gap-3 overflow-hidden border border-mata bg-mata px-7 py-4 text-[15px] font-medium text-ivory">
            <span className="absolute inset-0 -translate-x-full bg-cereja transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <span className="relative">Ver produtos</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="bg-oliva px-5 py-28 text-ivory md:py-44">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-serif text-[clamp(2.6rem,8vw,6.5rem)] font-light leading-[.95]">Vamos olhar para a sua pele?</h2>
        <p className="mt-6 max-w-md text-lg text-ivory/85">Agende uma avaliação e saia com um plano pensado para você.</p>
        <Btn href={wa()} tone="light" className="mt-10">Agendar avaliação</Btn>
      </div>
    </section>
  )
}

export function Footer() {
  const L = 'flex items-center gap-2 underline-offset-4 hover:underline'
  return (
    <footer className="bg-mata px-5 py-14 text-ivory md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div><img src="/marca-horizontal-branca.png" alt={PRO.nome} className="h-20 w-auto" /><p className="mt-1 text-areia">{PRO.titulo}</p><p className="mt-4 text-sm text-ivory/70">{PRO.registro}</p></div>
        <div className="space-y-3 text-sm">
          <a className={L} href={wa()} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp</a>
          <a className={L} href={ig} target="_blank" rel="noopener noreferrer"><Instagram size={16} />@{PRO.instagram}</a>
          <a className={L} href={maps} target="_blank" rel="noopener noreferrer"><MapPin size={16} />{PRO.endereco}, {PRO.cidade}</a>
        </div>
        <p className="text-sm text-ivory/60 md:text-right">Os resultados variam de pessoa para pessoa. Todo procedimento é indicado após avaliação individual.</p>
      </div>
    </footer>
  )
}
