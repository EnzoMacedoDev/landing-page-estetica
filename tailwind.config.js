export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      vinho: '#4A1020',     // cor principal, fundos fortes
      tinta: '#24070F',     // texto e rodapé
      blush: '#F1D9D1',     // rosé claro, fundos e texto sobre vinho
      porcelana: '#FBF3F0', // fundo claro
      rose: '#D4B2A7',      // rosé da marca
      taupe: '#7A6258',     // taupe da marca escurecido para texto pequeno
      ouro: '#C8A15A',      // dourado, só em detalhes
    },
    fontFamily: { serif: ['"Playfair Display"', 'Georgia', 'serif'], sans: ['"DM Sans"', 'system-ui', 'sans-serif'] },
  } },
}
