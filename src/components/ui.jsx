import { useState } from 'react'

const TONS = {
  ouro: 'bg-ouro text-tinta hover:bg-blush',
  vinho: 'bg-vinho text-blush hover:bg-tinta',
  claro: 'bg-blush text-vinho hover:bg-porcelana',
}

export function Btn({ href, children, tone = 'vinho', className = '', icon: Icon }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
       className={`inline-flex items-center gap-3 rounded-full px-8 py-4 text-[15px] font-medium tracking-wide transition-colors duration-300 active:scale-[.98] ${TONS[tone]} ${className}`}>
      {Icon && <Icon size={18} strokeWidth={1.6} />}
      {children}
    </a>
  )
}

// Foto com arte de reserva caso a URL esteja vazia ou quebrada.
export function Img({ src, alt, className = '' }) {
  const [ok, setOk] = useState(Boolean(src))
  if (ok) return <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} className={`object-cover ${className}`} />
  return (
    <div role="img" aria-label={alt} className={`relative overflow-hidden bg-blush ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" fill="none" stroke="#4A1020" strokeOpacity=".35" strokeWidth="1">
        <path d="M70 160V95a30 30 0 0 1 60 0v65z" />
        <path d="M85 95V80h30v15" />
        <path d="M92 80V68h16v12" />
      </svg>
    </div>
  )
}

// Moldura em arco com um contorno dourado deslocado atrás, o elemento-assinatura do site.
export function Arco({ src, alt, className = '', line = 'border-ouro' }) {
  return (
    <div className={`relative ${className}`}>
      <div className={`arch absolute inset-0 translate-x-4 translate-y-4 border ${line} md:translate-x-6 md:translate-y-6`} aria-hidden="true" />
      <Img src={src} alt={alt} className="arch relative h-full w-full" />
    </div>
  )
}
