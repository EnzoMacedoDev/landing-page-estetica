// Catálogo da página /produtos. Para atualizar preço, tirar um item ou trocar um kit, mexa só aqui.
// foto: importe a imagem (como em content.js) ou use um caminho de /public. Vazio = arte de reserva.
// preco: null mostra "Consultar valor".

export const CATEGORIAS = ['Limpeza', 'Hidratantes', 'Tratamento', 'Proteção solar', 'Corpo e mãos']

const ET = 'Extratos da Terra'

export const PRODUTOS = [
  // Limpeza
  { nome: 'Água micelar 200ml', marca: ET, cat: 'Limpeza', preco: 59 },
  { nome: 'Sabonete Gluco+ 130ml', marca: ET, cat: 'Limpeza', preco: 83 },
  { nome: 'Sabonete Peles sensíveis 130ml', marca: ET, cat: 'Limpeza', preco: 83 },
  { nome: 'Sabonete Dermopurificante 130ml', marca: ET, cat: 'Limpeza', preco: 83 },
  { nome: 'Sabonete Niacinamida 130ml', marca: ET, cat: 'Limpeza', preco: 83 },
  { nome: 'Sabonete Vitamina C 130ml', marca: ET, cat: 'Limpeza', preco: 83 },
  { nome: 'Sabonete antiacne 130ml', marca: ET, cat: 'Limpeza', preco: 99 },
  { nome: 'Peeling fitomineral 60g', marca: ET, cat: 'Limpeza', preco: 90 },
  { nome: 'Kinelyn sabonete seborregulador', marca: 'Tulípia', cat: 'Limpeza', preco: null },
  // Hidratantes
  { nome: 'Hydra Face 50g', marca: ET, cat: 'Hidratantes', preco: 66 },
  { nome: 'Hydra Vit C 50g', marca: ET, cat: 'Hidratantes', preco: 66 },
  { nome: 'Hidratante peles sensíveis 30g', marca: ET, cat: 'Hidratantes', preco: 134 },
  { nome: 'Gel antioleosidade 30g', marca: ET, cat: 'Hidratantes', preco: 144 },
  // Tratamento
  { nome: 'Sérum secativo pontual 15g', marca: ET, cat: 'Tratamento', preco: 79 },
  { nome: 'Nano Lifting olhos 15g', marca: ET, cat: 'Tratamento', preco: 99 },
  { nome: 'Preenchedor pontual 15g', marca: ET, cat: 'Tratamento', preco: 119 },
  { nome: 'Booster noturno 10% Niacinamida', marca: ET, cat: 'Tratamento', preco: 129 },
  { nome: 'Peptídeo bioestimulador', marca: ET, cat: 'Tratamento', preco: 149 },
  { nome: 'Sérum antiacne', marca: ET, cat: 'Tratamento', preco: 159 },
  { nome: 'Reverse AH 30g', marca: ET, cat: 'Tratamento', preco: 165 },
  { nome: 'Sérum Vit C', marca: ET, cat: 'Tratamento', preco: 167 },
  { nome: 'Nano Vit C 20%', marca: ET, cat: 'Tratamento', preco: 167 },
  { nome: 'EXOIntense', marca: ET, cat: 'Tratamento', preco: 178 },
  // Proteção solar
  { nome: 'Protetor FPS 30', marca: ET, cat: 'Proteção solar', preco: 83 },
  { nome: 'Protetor FPS 50', marca: ET, cat: 'Proteção solar', preco: 120 },
  { nome: 'Tonalizante Niacinamida FPS 50', marca: ET, cat: 'Proteção solar', preco: 125 },
  { nome: 'Hyaluronic com cor FPS 50', marca: ET, cat: 'Proteção solar', preco: 125 },
  { nome: 'Fluido finalizador Niacinamida FPS 50', marca: ET, cat: 'Proteção solar', preco: 97 },
  { nome: 'Fluido finalizador Vitamina C FPS 50', marca: ET, cat: 'Proteção solar', preco: 97 },
  { nome: 'Fluido finalizador Antioleosidade FPS 50', marca: ET, cat: 'Proteção solar', preco: 97 },
  { nome: 'Bio Sun Protect FPS 70 antiacne', marca: 'Bioage', cat: 'Proteção solar', preco: null },
  // Corpo e mãos
  { nome: 'Hidratante de Romã 140g', marca: ET, cat: 'Corpo e mãos', preco: 26 },
  { nome: 'Hidratante de mãos Pistache 50g', marca: ET, cat: 'Corpo e mãos', preco: 32 },
  { nome: 'Amolié (pés) 50g', marca: ET, cat: 'Corpo e mãos', preco: 59 },
  { nome: 'Ômega 7 180g', marca: ET, cat: 'Corpo e mãos', preco: 73 },
  { nome: 'Firmador colo e pescoço 50g', marca: ET, cat: 'Corpo e mãos', preco: 73 },
]

// Kits sem desconto: o preço de cada kit é a soma dos preços cheios dos itens (calculado abaixo).
// Os 5 primeiros foram aprovados pela Emidia em 19/12/2026; os outros entraram em 21/12/2026.
// Antes de criar ou mudar um kit, confira na planilha do consignado se tem unidade livre de cada item.
const KITS_BASE = [
  { nome: 'Kit Acne completo', nota: 'Para pele oleosa e com acne',
    itens: ['Sabonete antiacne 130ml', 'Sérum antiacne', 'Gel antioleosidade 30g', 'Fluido finalizador Antioleosidade FPS 50'] },
  { nome: 'Kit Sensível completo', nota: 'Para pele sensível',
    itens: ['Sabonete Peles sensíveis 130ml', 'Hidratante peles sensíveis 30g', 'Água micelar 200ml'] },
  { nome: 'Kit Anti-idade premium', nota: 'Rotina anti-idade',
    itens: ['Reverse AH 30g', 'Peptídeo bioestimulador', 'Hyaluronic com cor FPS 50'] },
  { nome: 'Kit Vitamina C', nota: 'Rotina completa da linha Vitamina C',
    itens: ['Sabonete Vitamina C 130ml', 'Hydra Vit C 50g', 'Sérum Vit C', 'Fluido finalizador Vitamina C FPS 50'] },
  { nome: 'Kit Niacinamida', nota: 'Rotina completa da linha Niacinamida',
    itens: ['Sabonete Niacinamida 130ml', 'Booster noturno 10% Niacinamida', 'Fluido finalizador Niacinamida FPS 50'] },
  { nome: 'Kit Rotina básica', nota: 'Limpar, hidratar e proteger',
    itens: ['Sabonete Dermopurificante 130ml', 'Hydra Face 50g', 'Protetor FPS 50'] },
  { nome: 'Presente rosto', nota: 'Para presentear',
    itens: ['Hydra Face 50g', 'Protetor FPS 30'] },
  { nome: 'Presente corpo', nota: 'Para presentear',
    itens: ['Hidratante de Romã 140g', 'Ômega 7 180g', 'Firmador colo e pescoço 50g'] },
  { nome: 'Presente mãos e pés', nota: 'Para presentear',
    itens: ['Hidratante de mãos Pistache 50g', 'Amolié (pés) 50g'] },
]

const porNome = Object.fromEntries(PRODUTOS.map((p) => [p.nome, p]))
export const precoCheio = (kit) => kit.itens.reduce((s, n) => s + (porNome[n]?.preco ?? 0), 0)
export const KITS = KITS_BASE.map((k) => ({ ...k, preco: precoCheio(k) }))

export const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 2 })
