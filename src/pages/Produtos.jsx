import { useEffect, useState } from 'react'
import { MessageCircle, Gift } from 'lucide-react'
import { wa } from '../data/content'
import { CATEGORIAS, PRODUTOS, KITS, precoCheio, brl } from '../data/produtos'
import { Btn, Img } from '../components/ui'

const FILTROS = ['Todos', 'Kits', ...CATEGORIAS]

const pedir = (nome, preco) =>
  wa(`Olá! Vi no site e tenho interesse em: ${nome}${preco ? ` (${brl(preco)})` : ''}. Pode me passar mais informações?`)

function Pedir({ href, className = '', tone = 'linha' }) {
  const t = tone === 'cheio' ? 'bg-vinho text-blush hover:bg-tinta' : 'border border-vinho/40 text-vinho hover:bg-vinho hover:text-blush'
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
       className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${t} ${className}`}>
      <MessageCircle size={16} strokeWidth={1.6} />Pedir<span className="hidden sm:inline"> pelo WhatsApp</span>
    </a>
  )
}

function KitCard({ k }) {
  const cheio = precoCheio(k)
  return (
    <article className="flex flex-col rounded-[1.75rem] bg-porcelana p-8">
      <Img src={k.foto} alt={k.nome} className="mb-6 aspect-[4/3] w-full rounded-2xl" />
      <p className="flex items-center gap-2 text-sm text-taupe"><Gift size={16} strokeWidth={1.6} />{k.nota}</p>
      <h3 className="display mt-3 text-3xl text-vinho">{k.nome}</h3>
      <ul className="mt-5 flex-1 space-y-2 border-t border-vinho/15 pt-4 text-base text-tinta/85">
        {k.itens.map((i) => <li key={i} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ouro" />{i}</li>)}
      </ul>
      <div className="mt-6 flex items-baseline gap-3">
        <span className="display text-4xl text-vinho">{brl(k.preco)}</span>
        {cheio > k.preco && <span className="text-sm text-taupe line-through">{brl(cheio)}</span>}
      </div>
      <Pedir href={pedir(k.nome, k.preco)} tone="cheio" className="mt-5" />
    </article>
  )
}

function ProdutoCard({ p }) {
  return (
    <article className="flex flex-col">
      <Img src={p.foto} alt={p.nome} className="arch aspect-[4/5] w-full" />
      <p className="mt-4 text-sm text-taupe">{p.marca}</p>
      <h3 className="display mt-1 flex-1 text-xl leading-snug">{p.nome}</h3>
      <p className="mt-3 display text-xl text-vinho">{p.preco ? brl(p.preco) : 'Consultar valor'}</p>
      <Pedir href={pedir(p.nome, p.preco)} className="mt-4" />
    </article>
  )
}

export default function Produtos() {
  const [filtro, setFiltro] = useState('Todos')
  useEffect(() => { document.title = 'Produtos · Emidia Carol' }, [])

  const mostraKits = filtro === 'Todos' || filtro === 'Kits'
  const cats = filtro === 'Todos' ? CATEGORIAS : CATEGORIAS.filter((c) => c === filtro)

  return (
    <>
      <section className="bg-vinho text-blush">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-36 md:px-10 md:pb-20 md:pt-44">
          <p className="hero-in mb-6 text-base text-rose">Cuidado em casa</p>
          <h1 className="hero-in display max-w-4xl text-[clamp(2.8rem,7vw,6.2rem)] leading-[.97]" style={{ animationDelay: '.12s' }}>
            Os produtos que continuam o cuidado.
          </h1>
          <p className="hero-in mt-8 max-w-xl text-lg leading-relaxed text-blush/80" style={{ animationDelay: '.28s' }}>
            Dermocosméticos selecionados para a rotina em casa. Na dúvida sobre qual escolher, peça uma orientação: a indicação certa depende da sua pele.
          </p>
        </div>
      </section>

      <div className="sticky top-[4.5rem] z-40 border-b border-vinho/10 bg-porcelana/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 md:px-10" role="tablist" aria-label="Filtrar produtos">
          {FILTROS.map((f) => (
            <button key={f} role="tab" aria-selected={filtro === f} onClick={() => setFiltro(f)}
              className={`shrink-0 rounded-full border px-5 py-2 text-sm transition-colors ${filtro === f ? 'border-vinho bg-vinho text-blush' : 'border-vinho/25 text-vinho hover:border-vinho'}`}>{f}</button>
          ))}
        </div>
      </div>

      {mostraKits && (
        <section className="bg-blush py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <h2 className="display text-4xl text-vinho md:text-6xl">Kits</h2>
            <p className="mt-3 max-w-lg text-tinta/80">Rotinas montadas por tipo de pele e opções para presentear, com valor especial.</p>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {KITS.map((k) => <KitCard key={k.nome} k={k} />)}
            </div>
          </div>
        </section>
      )}

      {cats.map((c) => (
        <section key={c} className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
          <h2 className="display text-4xl text-vinho md:text-5xl">{c}</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-14 md:grid-cols-3 lg:grid-cols-4">
            {PRODUTOS.filter((p) => p.cat === c).map((p) => <ProdutoCard key={p.nome} p={p} />)}
          </div>
        </section>
      ))}

      <section className="bg-tinta px-5 py-20 text-blush md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:px-5">
          <div>
            <h2 className="display text-4xl leading-tight md:text-5xl">Não sabe por onde começar?</h2>
            <p className="mt-5 max-w-md text-lg text-blush/80">Na avaliação de pele você sai com uma rotina indicada para o seu caso, com os produtos na ordem certa.</p>
            <Btn href={wa('Olá! Gostaria de uma avaliação de pele para montar minha rotina de cuidados.')} tone="ouro" icon={MessageCircle} className="mt-8">Agendar avaliação</Btn>
          </div>
          <div className="space-y-4 self-end text-sm text-blush/60 md:text-right">
            <p>Pedidos, retirada e envio são combinados pelo WhatsApp.</p>
            <p>Valores sujeitos à disponibilidade de estoque. Siga as instruções de uso da embalagem; em caso de irritação, suspenda o uso e procure orientação.</p>
          </div>
        </div>
      </section>
    </>
  )
}
