// Catálogo da página /produtos. Para atualizar preço, tirar um item ou trocar um kit, mexa só aqui.
// foto: caminho em /public/produtos (fotos tratadas a partir das originais em project-files). Sem foto = arte de reserva.
// preco: null mostra "Consultar valor".

export const CATEGORIAS = ['Limpeza', 'Hidratantes', 'Tratamento', 'Proteção solar', 'Corpo e mãos']

const ET = 'Extratos da Terra'

export const PRODUTOS = [
  // Limpeza
  { nome: 'Água micelar 200ml', foto: '/produtos/agua-micelar.webp', marca: ET, cat: 'Limpeza', preco: 59 },
  { nome: 'Sabonete Gluco+ 130ml', foto: '/produtos/sabonete-gluco.webp', marca: ET, cat: 'Limpeza', preco: 83 },
  { nome: 'Sabonete Peles sensíveis 130ml', foto: '/produtos/sabonete-peles-sensiveis.webp', marca: ET, cat: 'Limpeza', preco: 83 },
  { nome: 'Sabonete Dermopurificante 130ml', foto: '/produtos/sabonete-dermopurificante.webp', marca: ET, cat: 'Limpeza', preco: 83 },
  { nome: 'Sabonete Niacinamida 130ml', foto: '/produtos/sabonete-niacinamida.webp', marca: ET, cat: 'Limpeza', preco: 83 },
  { nome: 'Sabonete Vitamina C 130ml', foto: '/produtos/sabonete-vitc.webp', marca: ET, cat: 'Limpeza', preco: 83 },
  { nome: 'Sabonete antiacne 130ml', foto: '/produtos/sabonete-antiacne.webp', marca: ET, cat: 'Limpeza', preco: 99 },
  { nome: 'Peeling fitomineral 60g', foto: '/produtos/peeling-fitomineral.webp', marca: ET, cat: 'Limpeza', preco: 90 },
  { nome: 'Kinelyn sabonete seborregulador', marca: 'Tulípia', cat: 'Limpeza', preco: null },
  // Hidratantes
  { nome: 'Hydra Face 50g', foto: '/produtos/hydra-face.webp', marca: ET, cat: 'Hidratantes', preco: 66 },
  { nome: 'Hydra Vit C 50g', foto: '/produtos/hydra-vitc.webp', marca: ET, cat: 'Hidratantes', preco: 66 },
  { nome: 'Hidratante peles sensíveis 30g', foto: '/produtos/hidratante-peles-sensiveis.webp', marca: ET, cat: 'Hidratantes', preco: 134 },
  { nome: 'Gel antioleosidade 30g', foto: '/produtos/gel-antioleosidade.webp', marca: ET, cat: 'Hidratantes', preco: 144 },
  // Tratamento
  { nome: 'Sérum secativo pontual 15g', foto: '/produtos/serum-secativo.webp', marca: ET, cat: 'Tratamento', preco: 79 },
  { nome: 'Nano Lifting olhos 15g', marca: ET, cat: 'Tratamento', preco: 99 },
  { nome: 'Preenchedor pontual 15g', foto: '/produtos/preenchedor-pontual.webp', marca: ET, cat: 'Tratamento', preco: 119 },
  { nome: 'Booster noturno 10% Niacinamida', foto: '/produtos/booster-niacinamida.webp', marca: ET, cat: 'Tratamento', preco: 129 },
  { nome: 'Peptídeo bioestimulador', foto: '/produtos/peptideo-bioestimulador.webp', marca: ET, cat: 'Tratamento', preco: 149 },
  { nome: 'Sérum antiacne', foto: '/produtos/serum-antiacne.webp', marca: ET, cat: 'Tratamento', preco: 159 },
  { nome: 'Reverse AH 30g', foto: '/produtos/reverse-ah.webp', marca: ET, cat: 'Tratamento', preco: 165 },
  { nome: 'Sérum Vit C', foto: '/produtos/serum-vitc.webp', marca: ET, cat: 'Tratamento', preco: 167 },
  { nome: 'Nano Vit C 20%', marca: ET, cat: 'Tratamento', preco: 167 },
  { nome: 'EXOIntense', foto: '/produtos/exointense.webp', marca: ET, cat: 'Tratamento', preco: 178 },
  // Proteção solar
  { nome: 'Protetor FPS 30', foto: '/produtos/protetor-fps30.webp', marca: ET, cat: 'Proteção solar', preco: 83 },
  { nome: 'Protetor FPS 50', foto: '/produtos/protetor-fps50.webp', marca: ET, cat: 'Proteção solar', preco: 120 },
  { nome: 'Tonalizante Niacinamida FPS 50', foto: '/produtos/tonalizante-niacinamida-fps50.webp', marca: ET, cat: 'Proteção solar', preco: 125 },
  { nome: 'Hyaluronic com cor FPS 50', foto: '/produtos/hyaluronic-cor-fps50.webp', marca: ET, cat: 'Proteção solar', preco: 125 },
  { nome: 'Fluido finalizador Niacinamida FPS 50', foto: '/produtos/fluido-niacinamida-fps50.webp', marca: ET, cat: 'Proteção solar', preco: 97 },
  { nome: 'Fluido finalizador Vitamina C FPS 50', foto: '/produtos/fluido-vitc-fps50.webp', marca: ET, cat: 'Proteção solar', preco: 97 },
  { nome: 'Fluido finalizador Antioleosidade FPS 50', foto: '/produtos/fluido-antioleosidade-fps50.webp', marca: ET, cat: 'Proteção solar', preco: 97 },
  { nome: 'Bio Sun Protect FPS 70 antiacne', foto: '/produtos/bio-sun-protect.webp', marca: 'Bioage', cat: 'Proteção solar', preco: null },
  // Corpo e mãos
  { nome: 'Hidratante de Romã 140g', foto: '/produtos/hidratante-roma.webp', marca: ET, cat: 'Corpo e mãos', preco: 26 },
  { nome: 'Hidratante de mãos Pistache 50g', foto: '/produtos/hidratante-maos-pistache.webp', marca: ET, cat: 'Corpo e mãos', preco: 32 },
  { nome: 'Amolié (pés) 50g', foto: '/produtos/amolie.webp', marca: ET, cat: 'Corpo e mãos', preco: 59 },
  { nome: 'Ômega 7 180g', foto: '/produtos/omega7.webp', marca: ET, cat: 'Corpo e mãos', preco: 73 },
  { nome: 'Firmador colo e pescoço 50g', foto: '/produtos/firmador-colo.webp', marca: ET, cat: 'Corpo e mãos', preco: 73 },
]

// Kits sem desconto: o preço de cada kit é a soma dos preços cheios dos itens (calculado abaixo).
// Os 5 primeiros foram aprovados pela Emidia em 19/12/2026; os outros entraram em 21/12/2026.
// Antes de criar ou mudar um kit, confira na planilha do consignado se tem unidade livre de cada item.
const KITS_BASE = [
  { nome: 'Kit Acne completo', foto: '/produtos/kit-acne.webp', nota: 'Para pele oleosa e com acne',
    itens: ['Sabonete antiacne 130ml', 'Sérum antiacne', 'Gel antioleosidade 30g', 'Fluido finalizador Antioleosidade FPS 50'] },
  { nome: 'Kit Sensível completo', foto: '/produtos/kit-sensivel.webp', nota: 'Para pele sensível',
    itens: ['Sabonete Peles sensíveis 130ml', 'Hidratante peles sensíveis 30g', 'Água micelar 200ml'] },
  { nome: 'Kit Anti-idade premium', foto: '/produtos/kit-anti-idade.webp', nota: 'Rotina anti-idade',
    itens: ['Reverse AH 30g', 'Peptídeo bioestimulador', 'Hyaluronic com cor FPS 50'] },
  { nome: 'Kit Vitamina C', foto: '/produtos/kit-vitamina-c.webp', nota: 'Rotina completa da linha Vitamina C',
    itens: ['Sabonete Vitamina C 130ml', 'Hydra Vit C 50g', 'Sérum Vit C', 'Fluido finalizador Vitamina C FPS 50'] },
  { nome: 'Kit Niacinamida', foto: '/produtos/kit-niacinamida.webp', nota: 'Rotina completa da linha Niacinamida',
    itens: ['Sabonete Niacinamida 130ml', 'Booster noturno 10% Niacinamida', 'Fluido finalizador Niacinamida FPS 50'] },
  { nome: 'Kit Rotina básica', foto: '/produtos/kit-rotina-basica.webp', nota: 'Limpar, hidratar e proteger',
    itens: ['Sabonete Dermopurificante 130ml', 'Hydra Face 50g', 'Protetor FPS 50'] },
  { nome: 'Presente rosto', foto: '/produtos/kit-presente-rosto.webp', nota: 'Para presentear',
    itens: ['Hydra Face 50g', 'Protetor FPS 30'] },
  { nome: 'Presente corpo', foto: '/produtos/kit-presente-corpo.webp', nota: 'Para presentear',
    itens: ['Hidratante de Romã 140g', 'Ômega 7 180g', 'Firmador colo e pescoço 50g'] },
  { nome: 'Presente mãos e pés', foto: '/produtos/kit-presente-maos-pes.webp', nota: 'Para presentear',
    itens: ['Hidratante de mãos Pistache 50g', 'Amolié (pés) 50g'] },
]

const porNome = Object.fromEntries(PRODUTOS.map((p) => [p.nome, p]))
export const precoCheio = (kit) => kit.itens.reduce((s, n) => s + (porNome[n]?.preco ?? 0), 0)
export const KITS = KITS_BASE.map((k) => ({ ...k, preco: precoCheio(k) }))

export const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 2 })
