import { Nav, Hero, Filosofia, Sobre, Tratamentos, Diferencial, Atendimento, ProdutosChamada, CTA, Footer } from './components/sections'
import Produtos from './pages/Produtos'

const ehProdutos = window.location.pathname.replace(/\/+$/, '') === '/produtos'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        {ehProdutos ? <Produtos /> : <><Hero /><Filosofia /><Sobre /><Tratamentos /><Diferencial /><Atendimento /><ProdutosChamada /><CTA /></>}
      </main>
      <Footer />
    </>
  )
}
