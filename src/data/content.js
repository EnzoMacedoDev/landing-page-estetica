import fotoDePerfil from '../img/fotoDePerfil.png'
import  fotoPele from '../img/fotoPele.png'


// Preencha os campos abaixo: todo o site lê daqui.
export const PRO = {
  nome: 'Emidia Carol',
  titulo: 'Farmacêutica esteta',
  whatsapp: '5562983094530',      // DDI + DDD + número, só dígitos
  instagram: 'draemidiacarol',     // sem @
  cidade: 'Goiânia, GO',
  endereco: 'Avenida Primeira Avenida',
  registro: 'CRF-GO 17103',       // registro profissional
}
// Coloque aqui as URLs das fotos (ou arquivos em /public). Vazio = arte de reserva.
export const IMAGES = {
  hero: fotoPele,   // retrato editorial de pele / rosto, vertical
  sobre: fotoDePerfil,  // foto profissional da Emidia, vertical
}
export const wa = (msg = 'Olá! Gostaria de agendar uma avaliação da pele.') =>
  `https://wa.me/${PRO.whatsapp}?text=${encodeURIComponent(msg)}`
export const ig = `https://instagram.com/${PRO.instagram}`
export const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PRO.endereco + ' ' + PRO.cidade)}`

export const GRUPOS = [
  { nome: 'Superfície', nota: 'Renovam o que a pele mostra.' },
  { nome: 'Profundidade', nota: 'Trabalham o que a pele guarda.' },
  { nome: 'Expressão', nota: 'Cuidam de como o rosto se move.' },
]
export const TRAT = [
  { g: 0, nome: 'Limpeza de pele', desc: 'Remoção cuidadosa de impurezas e cravos, com produtos escolhidos para o seu tipo de pele.', obj: 'Pele limpa, equilibrada e pronta para os próximos cuidados.' },
  { g: 0, nome: 'Peeling', desc: 'Aplicação controlada de ativos que promovem a renovação das camadas superficiais.', obj: 'Textura e tom mais uniformes.' },
  { g: 0, nome: 'Dermaplaning', desc: 'Esfoliação com lâmina que retira células mortas e pelos finos do rosto.', obj: 'Pele lisa, luminosa e mais receptiva aos cosméticos.' },
  { g: 1, nome: 'Microagulhamento', desc: 'Microperfurações controladas que estimulam a resposta natural da pele.', obj: 'Melhora de textura, marcas e firmeza.' },
  { g: 1, nome: 'Skinbooster', desc: 'Microaplicações de ativos hidratantes na pele, indicadas após avaliação.', obj: 'Hidratação profunda e viço.' },
  { g: 1, nome: 'Revitalização facial', desc: 'Protocolo combinado de técnicas, montado a partir da sua avaliação.', obj: 'Aspecto descansado e saudável.' },
  { g: 2, nome: 'Toxina botulínica', desc: 'Aplicação precisa para suavizar linhas de expressão, respeitando a sua anatomia.', obj: 'Expressão natural, sem perder movimento.' },
  { g: 2, nome: 'Massagem facial', desc: 'Manobras que estimulam a circulação e aliviam a tensão da musculatura.', obj: 'Rosto relaxado e com aparência descansada.' },
]
