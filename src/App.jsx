import { MotionConfig } from 'framer-motion'
import { Nav, Hero, Faixa, Filosofia, Sobre, Tratamentos, Diferencial, Atendimento, ProdutosChamada, CTA, Footer } from './components/sections'
import { Intro, WhatsFlutuante, useSmoothScroll } from './components/motion'
import Produtos from './pages/Produtos'

const ehProdutos = window.location.pathname.replace(/\/+$/, '') === '/produtos'

export default function App() {
  useSmoothScroll()
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain">
        {!ehProdutos && <Intro />}
        <Nav />
        <main>
          {ehProdutos ? <Produtos /> : <><Hero /><Faixa /><Filosofia /><Sobre /><Tratamentos /><Diferencial /><Atendimento /><ProdutosChamada /><CTA /></>}
        </main>
        <Footer />
        <WhatsFlutuante />
      </div>
    </MotionConfig>
  )
}
