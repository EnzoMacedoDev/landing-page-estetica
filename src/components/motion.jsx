import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion, AnimatePresence, useMotionValueEvent } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { wa } from '../data/content'

export const EASE = [0.22, 1, 0.36, 1]

// Rolagem suave na página toda. Desligada para quem pede menos movimento no sistema.
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -80 }, lerp: 0.09 })
    return () => lenis.destroy()
  }, [])
}

// Abertura: o monograma aparece e a cortina vinho sobe. Só na primeira visita da sessão.
export function Intro() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => !sessionStorage.getItem('intro') && !reduce)
  useEffect(() => {
    if (!show) return
    sessionStorage.setItem('intro', '1')
    document.documentElement.style.overflow = 'hidden'
    const t = setTimeout(() => setShow(false), 1500)
    return () => { clearTimeout(t); document.documentElement.style.overflow = '' }
  }, [show])
  useEffect(() => { if (!show) document.documentElement.style.overflow = '' }, [show])
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" className="fixed inset-0 z-[100] flex items-center justify-center bg-tinta"
          exit={{ clipPath: 'inset(0 0 100% 0)' }} initial={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 0.9, ease: EASE }}>
          <motion.img src="/marca-vertical-branca.png" alt="" className="w-40 md:w-52"
            initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.9, ease: EASE }} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Quanto o topo espera para entrar: o tempo da abertura, se ela for aparecer.
export const HERO_DELAY = !sessionStorage.getItem('intro') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1.25 : 0.1

// Linha de título que sobe de dentro de uma máscara. O gatilho fica na máscara,
// porque o texto escondido não "aparece" para o observador de rolagem.
export function Line({ children, delay = 0, className = '', inView = false }) {
  const v = { hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1.1, ease: EASE, delay } } }
  const trig = inView ? { whileInView: 'show', viewport: { once: true, margin: '-8% 0px' } } : { animate: 'show' }
  return (
    <motion.span className={`block overflow-hidden pb-[0.1em] ${className}`} initial="hidden" {...trig}>
      <motion.span className="block" variants={v}>{children}</motion.span>
    </motion.span>
  )
}

// Bloco que aparece quando entra na tela.
export function Fade({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const C = motion[as]
  return (
    <C className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: true, margin: '-8% 0px' }} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </C>
  )
}

// Texto que "acende" palavra por palavra conforme a rolagem.
export function WordReveal({ text, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i / words.length
        return <Word key={i} p={scrollYProgress} range={[start, start + 1 / words.length]} reduce={reduce}>{w}</Word>
      })}
    </p>
  )
}
function Word({ children, p, range, reduce }) {
  const opacity = useTransform(p, range, [0.16, 1])
  return <><motion.span style={{ opacity: reduce ? 1 : opacity }}>{children}</motion.span>{' '}</>
}

// Faixa contínua com os nomes dos tratamentos.
export function Marquee({ items }) {
  const row = items.flatMap((t) => [
    <span key={t} className="display whitespace-nowrap italic">{t}</span>,
    <svg key={t + 's'} viewBox="0 0 20 26" className="h-6 w-5 shrink-0 text-ouro md:h-8 md:w-6" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M2 25V11a8 8 0 0 1 16 0v14" /></svg>,
  ])
  return (
    <div className="marquee group flex overflow-hidden bg-tinta py-6 text-blush md:py-8" aria-label={`Tratamentos: ${items.join(', ')}`}>
      {[0, 1].map((k) => (
        <div key={k} aria-hidden="true" className="marquee-track flex shrink-0 items-center gap-8 pr-8 text-4xl md:gap-12 md:pr-12 md:text-6xl">{row}</div>
      ))}
    </div>
  )
}

// Botão que se aproxima levemente do cursor.
export function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  const leave = () => { x.set(0); y.set(0) }
  return <motion.div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ x, y }} className="inline-block">{children}</motion.div>
}

// Selo circular girando, que leva ao WhatsApp.
export function Selo({ className = '' }) {
  const txt = 'avaliação individual ✦ farmacêutica esteta ✦ '
  return (
    <a href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Agendar avaliação pelo WhatsApp"
       className={`group relative flex h-32 w-32 items-center justify-center rounded-full bg-ouro text-tinta shadow-[0_20px_50px_-20px_rgba(0,0,0,.6)] transition-transform duration-500 hover:scale-105 md:h-40 md:w-40 ${className}`}>
      <svg viewBox="0 0 100 100" className="spin absolute inset-0 h-full w-full" aria-hidden="true">
        <defs><path id="circ" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" /></defs>
        <text fontSize="8.6" fill="currentColor" fontFamily="DM Sans"><textPath href="#circ" textLength="230" lengthAdjust="spacing">{txt}</textPath></text>
      </svg>
      <MessageCircle size={26} strokeWidth={1.4} className="transition-transform duration-500 group-hover:rotate-12" />
    </a>
  )
}

// Botão flutuante do WhatsApp, aparece depois do topo.
export function WhatsFlutuante() {
  const { scrollY } = useScroll()
  const [on, setOn] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setOn(v > window.innerHeight * 0.8))
  return (
    <AnimatePresence>
      {on && (
        <motion.a href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp"
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-ouro text-tinta shadow-[0_15px_40px_-10px_rgba(36,7,15,.55)] md:bottom-8 md:right-8 md:h-16 md:w-16">
          <MessageCircle size={26} strokeWidth={1.5} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
