import { useEffect, useState } from 'react'
import { MessageCircle, Gift } from 'lucide-react'
import { wa } from '../data/content'
import { CATEGORIAS, PRODUTOS, KITS, precoCheio, brl } from '../data/produtos'
import { Btn, Img } from '../components/ui'

const FILTROS = ['Todos', 'Kits', ...CATEGORIAS]

const pedir = (nome, preco) =>
  wa(`Olá! Vi no site e tenho interesse em: ${nome}${preco ? ` (${brl(preco)})` : ''}. Pode me passar mais informações?`)

function Pedir({ href, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
       className={`inline-flex items-center justify-center gap-2 border border-mata px-4 py-2.5 text-sm font-medium transition-colors hover:bg-mata hover:text-ivory ${className}`}>
      <MessageCircle size={16} />Pedir<span className="hidden sm:inline"> pelo WhatsApp</span>
    </a>
  )
}

function KitCard({ k }) {
  const cheio = precoCheio(k)
  return (
    <article className="flex flex-col bg-ivory p-7">
      <p className="flex items-center gap-2 text-sm text-oliva"><Gift size={16} />{k.nota}</p>
      <h3 className="mt-3 font-serif text-3xl">{k.nome}</h3>
      <ul className="mt-5 flex-1 space-y-2 border-t border-mata/15 pt-4 text-[15px] text-mata/85">
        {k.itens.map((i) => <li key={i} className="flex gap-2"><span className="text-cereja">·</span>{i}</li>)}
      </ul>
      <div className="mt-6 flex items-baseline gap-3">
        <span className="font-serif text-3xl">{brl(k.preco)}</span>
        {cheio > k.preco && <span className="text-sm text-mata/50 line-through">{brl(cheio)}</span>}
      </div>
      <Pedir href={pedir(k.nome, k.preco)} className="mt-5" />
    </article>
  )
}

function ProdutoCard({ p }) {
  return (
    <article className="flex flex-col border-t border-mata/20 pt-4">
      <Img src={p.foto} alt={p.nome} className="aspect-square w-full" />
      <p className="mt-4 text-xs uppercase tracking-wider text-oliva">{p.marca}</p>
      <h3 className="mt-1 flex-1 font-serif text-xl leading-snug">{p.nome}</h3>
      <p className="mt-3 font-medium">{p.preco ? brl(p.preco) : 'Consultar valor'}</p>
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
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-32 md:px-10 md:pt-40">
        <p className="hero-in mb-6 text-sm text-oliva">Cuidado em casa</p>
        <h1 className="hero-in font-serif text-[clamp(2.8rem,7vw,6rem)] font-light leading-[.95] tracking-tight" style={{ animationDelay: '.15s' }}>
          Os produtos que <em className="text-cereja">continuam</em> o cuidado.
        </h1>
        <p className="hero-in mt-8 max-w-xl text-lg leading-relaxed text-mata/80" style={{ animationDelay: '.3s' }}>
          Dermocosméticos selecionados para a rotina em casa. Na dúvida sobre qual escolher, peça uma orientação: a indicação certa depende da sua pele.
        </p>
      </section>

      <div className="sticky top-16 z-40 border-y border-mata/10 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 md:px-10" role="tablist" aria-label="Filtrar produtos">
          {FILTROS.map((f) => (
            <button key={f} role="tab" aria-selected={filtro === f} onClick={() => setFiltro(f)}
              className={`shrink-0 border px-4 py-2 text-sm transition-colors ${filtro === f ? 'border-mata bg-mata text-ivory' : 'border-mata/25 hover:border-mata'}`}>{f}</button>
          ))}
        </div>
      </div>

      {mostraKits && (
        <section className="bg-areia/50 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <h2 className="font-serif text-4xl font-light md:text-5xl">Kits</h2>
            <p className="mt-3 max-w-lg text-mata/75">Rotinas montadas por tipo de pele e opções para presentear, com valor especial.</p>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {KITS.map((k) => <KitCard key={k.nome} k={k} />)}
            </div>
          </div>
        </section>
      )}

      {cats.map((c) => (
        <section key={c} className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
          <h2 className="font-serif text-4xl font-light md:text-5xl">{c}</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
            {PRODUTOS.filter((p) => p.cat === c).map((p) => <ProdutoCard key={p.nome} p={p} />)}
          </div>
        </section>
      ))}

      <section className="bg-mata px-5 py-20 text-ivory md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:px-5">
          <div>
            <h2 className="font-serif text-4xl font-light leading-tight md:text-5xl">Não sabe por onde começar?</h2>
            <p className="mt-5 max-w-md text-lg text-ivory/80">Na avaliação de pele você sai com uma rotina indicada para o seu caso, com os produtos na ordem certa.</p>
            <Btn href={wa('Olá! Gostaria de uma avaliação de pele para montar minha rotina de cuidados.')} tone="light" className="mt-8">Agendar avaliação</Btn>
          </div>
          <div className="space-y-4 self-end text-sm text-ivory/70 md:text-right">
            <p>Pedidos, retirada e envio são combinados pelo WhatsApp.</p>
            <p>Valores sujeitos à disponibilidade de estoque. Siga as instruções de uso da embalagem; em caso de irritação, suspenda o uso e procure orientação.</p>
          </div>
        </div>
      </section>
    </>
  )
}
