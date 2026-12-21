import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { Menu, X, Instagram, MessageCircle, MapPin, Plus, ArrowLeft, ArrowRight } from 'lucide-react'
import { PRO, IMAGES, GRUPOS, TRAT, wa, ig, maps } from '../data/content'
import { KITS, precoCheio, brl } from '../data/produtos'
import { Btn, Img } from './ui'
import { EASE, HERO_DELAY, Line, Fade, WordReveal, Marquee, Magnetic, Selo } from './motion'

// Os links começam com / para funcionarem também a partir da página de produtos.
const LINKS = [['Sobre', '/#sobre'], ['Tratamentos', '/#tratamentos'], ['Como funciona', '/#atendimento'], ['Kits', '/#produtos'], ['Produtos', '/produtos']]
const wrap = 'mx-auto max-w-7xl px-5 md:px-10'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const fixo = window.location.pathname.startsWith('/produtos')
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    // Na página de produtos o menu fica fixo, porque a barra de filtros encosta nele.
    setHidden(!fixo && v > prev && v > 160 && !open)
  })
  return (
    <motion.header animate={{ y: hidden ? '-100%' : '0%' }} transition={{ duration: 0.45, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50 border-b border-blush/10 bg-vinho/90 text-blush backdrop-blur-md">
      <div className={`${wrap} flex h-[4.5rem] items-center justify-between`}>
        <a href="/#top" aria-label={`${PRO.nome}, início`}><img src="/marca-horizontal-branca.png" alt={PRO.nome} className="h-10 w-auto" /></a>
        <nav className="hidden items-center gap-8 text-base lg:flex">
          {LINKS.map(([l, h]) => (
            <a key={h} href={h} className="group relative text-blush/75 transition-colors hover:text-blush">
              {l}<span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ouro transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
          <a href={wa()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ouro px-6 py-2.5 font-medium text-tinta transition-colors hover:bg-blush">Agendar</a>
        </nav>
        <button className="p-2 lg:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden border-t border-blush/10 lg:hidden">
            <div className="flex flex-col px-5 pb-8 pt-3">
              {LINKS.map(([l, h], i) => (
                <motion.a key={h} href={h} onClick={() => setOpen(false)} className="display py-3 text-4xl"
                  initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: EASE }}>{l}</motion.a>
              ))}
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="mt-5 rounded-full bg-ouro py-4 text-center font-medium text-tinta">Agendar pelo WhatsApp</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.3])
  const archY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const D = HERO_DELAY
  const reduce = useReducedMotion()
  const fatos = [['Registro', PRO.registro], ['Formação', 'Farmácia, com pós em farmacologia clínica e em estética'], ['Atendimento', PRO.cidade]]
  return (
    <section id="top" ref={ref} className="relative overflow-hidden bg-vinho text-blush">
      <div className={`${wrap} grid min-h-[100svh] items-center gap-12 pb-14 pt-28 md:grid-cols-12 md:pt-32`}>
        <motion.div style={{ y: textY }} className="relative z-10 md:col-span-7">
          <motion.p className="mb-8 text-base text-rose" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: D, duration: 1 }}>
            {PRO.nome}, {PRO.titulo.toLowerCase()} em {PRO.cidade.split(',')[0]}
          </motion.p>
          <h1 className="display text-[clamp(3.1rem,7.4vw,7.6rem)] font-normal leading-[.92]">
            <Line delay={D + 0.05}>Antes do</Line>
            <Line delay={D + 0.15}>procedimento,</Line>
            <Line delay={D + 0.25}><span className="italic text-rose">a pele é ouvida.</span></Line>
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: D + 0.55, duration: 1, ease: EASE }}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-blush/80">
              Cada pele tem uma história. O cuidado começa por uma avaliação individual e segue o que a ciência e a sua pele indicam.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Magnetic><Btn href={wa()} tone="ouro" icon={MessageCircle}>Agendar avaliação</Btn></Magnetic>
              <a href="#tratamentos" className="group relative pb-1 text-base">
                Conhecer os tratamentos<span className="absolute bottom-0 left-0 h-px w-full bg-rose/50" /><span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-blush transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: archY }} className="relative mx-auto w-[80%] max-w-md md:col-span-5 md:w-full">
          <div className="relative aspect-[3/4]">
            <svg viewBox="0 0 300 400" preserveAspectRatio="none" className="absolute inset-0 h-full w-full translate-x-4 translate-y-4 overflow-visible md:translate-x-7 md:translate-y-7" aria-hidden="true">
              <motion.path d="M1 400 V150 A149 149 0 0 1 299 150 V400" fill="none" stroke="#C8A15A" strokeWidth="1" vectorEffect="non-scaling-stroke"
                initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: D + 0.5, duration: 1.8, ease: EASE }} />
            </svg>
            <motion.div className="arch absolute inset-0 overflow-hidden"
              initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ delay: D + 0.1, duration: 1.4, ease: EASE }}>
              <motion.div style={{ scale: imgScale }} className="h-full w-full">
                <Img src={IMAGES.hero} alt="Close de pele com creme aplicado na maçã do rosto" className="h-full w-full" />
              </motion.div>
            </motion.div>
          </div>
          <motion.div className="absolute -bottom-8 -left-6 md:-left-16" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: D + 0.9, duration: 1, ease: EASE }}>
            <Selo />
          </motion.div>
        </motion.div>
      </div>
      <dl className={`${wrap} grid gap-6 border-t border-blush/15 py-8 text-sm sm:grid-cols-3`}>
        {fatos.map(([a, b], i) => (
          <Fade key={a} delay={0.1 * i} y={12}><dt className="text-rose">{a}</dt><dd className="mt-1 text-blush/90">{b}</dd></Fade>
        ))}
      </dl>
    </section>
  )
}

export function Faixa() {
  return <Marquee items={TRAT.map((t) => t.nome)} />
}

export function Filosofia() {
  return (
    <section id="filosofia" className="bg-blush py-28 md:py-44">
      <div className={wrap}>
        <WordReveal className="display max-w-5xl text-[clamp(2rem,4.4vw,4.1rem)] leading-[1.12] text-vinho"
          text="Duas peles nunca pedem a mesma coisa. Idade, rotina, hormônios, clima e histórico mudam o que a pele precisa. Por isso, nada é definido antes de olhar para ela com atenção." />
        <Fade className="ml-auto mt-14 max-w-sm text-lg leading-relaxed md:mt-20">
          Depois da conversa e do exame da pele, o plano é montado em etapas, com os produtos e as técnicas que fazem sentido para o seu caso.
        </Fade>
      </div>
    </section>
  )
}

export function Sobre() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const forms = [['Graduação', 'Farmácia'], ['Pós-graduação', 'Farmacologia clínica, com ênfase em prescrição farmacêutica'], ['Pós-graduação', 'Estética']]
  return (
    <section id="sobre" ref={ref} className={`${wrap} grid items-center gap-16 py-28 md:grid-cols-12 md:py-40`}>
      <div className="relative md:col-span-5">
        <div className="arch absolute inset-0 w-[85%] translate-x-5 translate-y-5 border border-rose md:w-full md:translate-x-7 md:translate-y-7" aria-hidden="true" />
        <motion.div className="arch relative aspect-[4/5] w-[85%] overflow-hidden md:w-full"
          initial={{ clipPath: 'inset(100% 0 0 0)' }} whileInView={{ clipPath: 'inset(0% 0 0 0)' }} viewport={{ once: true, margin: '-15% 0px' }} transition={{ duration: 1.4, ease: EASE }}>
          <motion.div style={{ y: imgY, scale: 1.18 }} className="h-full w-full">
            <Img src={IMAGES.sobre} alt={`Retrato de ${PRO.nome}`} className="h-full w-full" />
          </motion.div>
        </motion.div>
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <h2 className="display text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02] text-vinho">
          <Line inView>A ciência por trás</Line>
          <Line inView delay={0.1}>de cada decisão</Line>
          <Line inView delay={0.2}><span className="italic">estética.</span></Line>
        </h2>
        <Fade delay={0.2} className="mt-8 max-w-lg text-lg leading-relaxed">
          Sou farmacêutica e esteta. Conheço os ativos, como a pele reage a eles e quando um procedimento deve esperar. É esse olhar que orienta cada atendimento.
        </Fade>
        <dl className="mt-10 border-t border-vinho/15">
          {forms.map(([a, b], i) => (
            <Fade key={b} delay={0.1 * i} y={14} className="grid gap-1 border-b border-vinho/15 py-4 sm:grid-cols-3">
              <dt className="pt-1 text-sm text-taupe">{a}</dt><dd className="display text-xl sm:col-span-2">{b}</dd>
            </Fade>
          ))}
        </dl>
        <Fade delay={0.3} className="mt-8 text-taupe">{PRO.nome}, {PRO.registro}</Fade>
      </div>
    </section>
  )
}

export function Tratamentos() {
  const [aberto, setAberto] = useState(0)
  return (
    <section id="tratamentos" className="bg-tinta py-28 text-blush md:py-40">
      <div className={wrap}>
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <h2 className="display text-[clamp(2.6rem,5.5vw,5.2rem)] leading-[1] md:col-span-8">
            <Line inView>Oito tratamentos,</Line>
            <Line inView delay={0.1}><span className="italic text-rose">três formas de cuidar.</span></Line>
          </h2>
          <Fade className="text-blush/70 md:col-span-4">Toque em um tratamento para ver como ele funciona e qual é o objetivo.</Fade>
        </div>
        <ul className="mt-16 border-t border-blush/15">
          {TRAT.map((t, i) => {
            const on = aberto === i
            return (
              <li key={t.nome} className="border-b border-blush/15">
                <button onClick={() => setAberto(on ? -1 : i)} aria-expanded={on}
                  className="group relative grid w-full grid-cols-[1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-[1fr_14rem_auto] md:py-7">
                  <span className={`display text-[clamp(1.8rem,3.6vw,3.2rem)] leading-none transition-all duration-500 group-hover:translate-x-3 ${on ? 'text-ouro' : ''}`}>{t.nome}</span>
                  <span className="hidden text-sm text-rose md:block">{GRUPOS[t.g].nome}. {GRUPOS[t.g].nota}</span>
                  <span className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 ${on ? 'rotate-45 border-ouro bg-ouro text-tinta' : 'border-blush/30 group-hover:border-blush'}`}><Plus size={18} /></span>
                  <span className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-ouro transition-transform duration-700 group-hover:scale-x-100" />
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.6, ease: EASE }} className="overflow-hidden">
                      <div className="grid gap-6 pb-10 md:grid-cols-12">
                        <p className="text-lg leading-relaxed text-blush/85 md:col-span-5">{t.desc}</p>
                        <div className="md:col-span-4 md:col-start-7">
                          <p className="text-sm text-ouro">Objetivo</p>
                          <p className="mt-1 text-lg">{t.obj}</p>
                        </div>
                        <a href={wa(`Olá! Tenho interesse em ${t.nome.toLowerCase()}. Gostaria de agendar uma avaliação.`)} target="_blank" rel="noopener noreferrer"
                          className="self-start justify-self-start rounded-full border border-ouro px-5 py-2.5 text-sm text-ouro transition-colors hover:bg-ouro hover:text-tinta md:col-span-2 md:justify-self-end">Perguntar no WhatsApp</a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

// Rolagem conta a história: a frase de sempre é riscada e dá lugar à pergunta certa.
export function Diferencial() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const risco = useTransform(p, [0.12, 0.38], [0, 1])
  const velha = useTransform(p, [0.38, 0.5], [1, 0.35])
  const novaO = useTransform(p, [0.45, 0.68], [0, 1])
  const novaY = useTransform(p, [0.45, 0.68], [50, 0])
  const fim = useTransform(p, [0.7, 0.85], [0, 1])
  const s = (v) => (reduce ? undefined : v)
  return (
    <section ref={ref} className="relative h-[240vh] bg-blush">
      <div className="sticky top-0 flex h-[100svh] items-center">
        <div className={`${wrap} w-full`}>
          <p className="max-w-md text-lg text-taupe">O atendimento não começa pela escolha do procedimento.</p>
          <motion.p style={{ opacity: s(velha) }} className="display relative mt-12 inline-block text-[clamp(2rem,5vw,4.5rem)] leading-tight text-taupe">
            “Quero fazer peeling.”
            <motion.span style={{ scaleX: reduce ? 1 : risco }} className="absolute left-0 top-[55%] h-[3px] w-full origin-left bg-vinho" aria-hidden="true" />
          </motion.p>
          <motion.p style={{ opacity: s(novaO), y: s(novaY) }} className="display mt-8 max-w-5xl text-[clamp(2.6rem,7vw,6.8rem)] italic leading-[1] text-vinho">
            “O que a minha pele está pedindo?”
          </motion.p>
          <motion.p style={{ opacity: s(fim) }} className="mt-12 max-w-md text-lg leading-relaxed">
            Só depois de entender a pele, o histórico e a rotina é que o procedimento entra, ou não entra, no plano.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

function Passo({ p, i, n, a, b, romano }) {
  const reduce = useReducedMotion()
  const op = useTransform(p, [i / n, i / n + 0.12], [0.25, 1])
  const dot = useTransform(p, [i / n, i / n + 0.08], [0, 1])
  return (
    <motion.li style={{ opacity: reduce ? 1 : op }} className="relative pl-10 md:pl-0 md:pt-12">
      <span className="absolute left-0 top-1 flex h-5 w-5 items-center justify-center rounded-full border border-ouro bg-porcelana md:-top-2.5 md:left-0">
        <motion.span style={{ scale: reduce ? 1 : dot }} className="h-2.5 w-2.5 rounded-full bg-ouro" />
      </span>
      <span className="display text-6xl text-ouro">{romano}</span>
      <h3 className="display mt-4 text-3xl text-vinho">{a}</h3>
      <p className="mt-2 leading-relaxed text-tinta/80">{b}</p>
    </motion.li>
  )
}

export function Atendimento() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const steps = [['Agendamento', 'Você chama pelo WhatsApp e escolhe um horário para a avaliação.'], ['Avaliação', 'Conversa sobre sua rotina e histórico, e análise da pele.'], ['Plano de cuidado', 'Definição dos tratamentos, da ordem e do intervalo entre eles.'], ['Atendimento', 'Procedimentos feitos com calma, e orientações para o dia a dia.']]
  const romano = ['I', 'II', 'III', 'IV']
  return (
    <section id="atendimento" className={`${wrap} py-28 md:py-40`}>
      <h2 className="display max-w-3xl text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02] text-vinho">
        <Line inView>Do primeiro contato</Line>
        <Line inView delay={0.1}><span className="italic">ao plano de cuidado.</span></Line>
      </h2>
      <div ref={ref} className="relative mt-20">
        <div className="absolute bottom-0 left-[9px] top-0 w-px bg-vinho/15 md:bottom-auto md:left-0 md:right-0 md:top-0 md:h-px md:w-auto" aria-hidden="true">
          <motion.div style={{ scaleY: p }} className="h-full w-full origin-top bg-ouro md:hidden" />
          <motion.div style={{ scaleX: p }} className="hidden h-full w-full origin-left bg-ouro md:block" />
        </div>
        <ol className="grid gap-14 md:grid-cols-4 md:gap-8">
          {steps.map(([a, b], i) => <Passo key={a} p={p} i={i} n={steps.length} a={a} b={b} romano={romano[i]} />)}
        </ol>
      </div>
    </section>
  )
}

export function ProdutosChamada() {
  const trilho = useRef(null)
  const passo = (dir) => {
    const el = trilho.current
    el.scrollBy({ left: dir * (el.firstElementChild.offsetWidth + 24), behavior: 'smooth' })
  }
  return (
    <section id="produtos" className="overflow-hidden bg-vinho py-28 text-blush md:py-40">
      <div className={`${wrap} flex flex-wrap items-end justify-between gap-8`}>
        <div>
          <h2 className="display text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02]">
            <Line inView>O cuidado continua</Line>
            <Line inView delay={0.1}><span className="italic text-rose">em casa.</span></Line>
          </h2>
          <Fade delay={0.2} className="mt-6 max-w-md text-lg leading-relaxed text-blush/80">Kits montados por tipo de pele e para presentear. O pedido é pelo WhatsApp e a entrega é combinada com você.</Fade>
        </div>
        <div className="flex gap-3">
          <button onClick={() => passo(-1)} aria-label="Kit anterior" className="flex h-14 w-14 items-center justify-center rounded-full border border-blush/30 transition-colors hover:border-ouro hover:bg-ouro hover:text-tinta"><ArrowLeft size={20} /></button>
          <button onClick={() => passo(1)} aria-label="Próximo kit" className="flex h-14 w-14 items-center justify-center rounded-full border border-blush/30 transition-colors hover:border-ouro hover:bg-ouro hover:text-tinta"><ArrowRight size={20} /></button>
        </div>
      </div>
      <div ref={trilho} className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 md:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
        {KITS.map((k, i) => {
          const cheio = precoCheio(k)
          return (
            <motion.article key={k.nome} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5% 0px' }} transition={{ duration: 1, ease: EASE, delay: i * 0.08 }}
              className="group flex w-[82%] shrink-0 snap-start flex-col rounded-t-[999px] bg-blush px-8 pb-8 pt-16 text-tinta transition-transform duration-500 hover:-translate-y-2 sm:w-[46%] lg:w-[30%]">
              <Img src={k.foto} alt={k.nome} className="arch -mt-8 mb-6 aspect-[4/3] w-full" />
              <p className="text-center text-sm text-taupe">{k.nota}</p>
              <p className="display mt-3 text-center text-6xl text-vinho">{brl(k.preco)}</p>
              {cheio > k.preco && <p className="mt-1 text-center text-sm text-taupe">de <span className="line-through">{brl(cheio)}</span></p>}
              <h3 className="display mt-8 border-t border-vinho/15 pt-6 text-3xl text-vinho">{k.nome}</h3>
              <ul className="mt-4 flex-1 space-y-2 text-base text-tinta/85">
                {k.itens.map((it) => <li key={it} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ouro" />{it}</li>)}
              </ul>
              <a href={wa(`Olá! Vi no site e tenho interesse no ${k.nome} (${brl(k.preco)}). Pode me passar mais informações?`)} target="_blank" rel="noopener noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-vinho px-5 py-3.5 text-sm font-medium text-blush transition-colors hover:bg-tinta">
                <MessageCircle size={16} strokeWidth={1.6} />Pedir pelo WhatsApp
              </a>
            </motion.article>
          )
        })}
      </div>
      <div className={`${wrap} mt-12`}>
        <a href="/produtos" className="group relative inline-block pb-1 text-lg">
          Ver todos os produtos<span className="absolute bottom-0 left-0 h-px w-full bg-rose/50" /><span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ouro transition-transform duration-500 group-hover:scale-x-100" />
        </a>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="bg-ouro px-5 py-32 text-tinta md:py-48">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="display text-[clamp(3rem,9vw,8.5rem)] leading-[.92]">
          <Line inView>Vamos olhar</Line>
          <Line inView delay={0.1}><span className="italic">para a sua pele?</span></Line>
        </h2>
        <Fade delay={0.25} className="mx-auto mt-8 max-w-md text-lg">Agende uma avaliação e saia com um plano pensado para você.</Fade>
        <Fade delay={0.35} className="mt-12">
          <Magnetic strength={0.4}><Btn href={wa()} tone="vinho" icon={MessageCircle} className="px-10 py-5 text-base">Agendar pelo WhatsApp</Btn></Magnetic>
        </Fade>
      </div>
    </section>
  )
}

export function Footer() {
  const L = 'flex items-center gap-3 text-blush/80 transition-colors hover:text-ouro'
  return (
    <footer className="overflow-hidden bg-tinta px-5 pb-10 pt-20 text-blush md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div><img src="/marca-horizontal-branca.png" alt={PRO.nome} className="h-16 w-auto" /><p className="mt-4 text-sm text-rose">{PRO.titulo}, {PRO.registro}</p></div>
        <div className="space-y-4 text-sm">
          <a className={L} href={wa()} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} strokeWidth={1.6} />WhatsApp</a>
          <a className={L} href={ig} target="_blank" rel="noopener noreferrer"><Instagram size={17} strokeWidth={1.6} />@{PRO.instagram}</a>
          <a className={L} href={maps} target="_blank" rel="noopener noreferrer"><MapPin size={17} strokeWidth={1.6} />{PRO.endereco}, {PRO.cidade}</a>
        </div>
        <p className="text-sm leading-relaxed text-blush/55 md:text-right">Os resultados variam de pessoa para pessoa. Todo procedimento é indicado após avaliação individual.</p>
      </div>
      <p className="display mx-auto mt-20 max-w-7xl select-none text-center text-[clamp(3.5rem,15vw,15rem)] leading-[.8] text-blush/[.07]" aria-hidden="true">Emidia Carol</p>
    </footer>
  )
}
