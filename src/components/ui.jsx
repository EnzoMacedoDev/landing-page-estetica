import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function Btn({ href, children, tone = 'dark', className = '' }) {
  const t = tone === 'dark' ? 'bg-mata text-ivory border-mata' : 'bg-ivory text-mata border-ivory'
  const fill = tone === 'dark' ? 'bg-cereja' : 'bg-areia'
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
       className={`group relative inline-flex items-center gap-3 overflow-hidden border px-7 py-4 text-[15px] font-medium transition-transform duration-300 active:scale-[.98] ${t} ${className}`}>
      <span className={`absolute inset-0 -translate-x-full ${fill} transition-transform duration-500 ease-out group-hover:translate-x-0`} />
      <span className={`relative transition-colors ${tone === 'dark' ? '' : 'group-hover:text-mata'}`}>{children}</span>
      <ArrowUpRight size={18} className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

// Foto com arte de reserva caso a URL esteja vazia ou quebrada.
export function Img({ src, alt, className = '' }) {
  const [ok, setOk] = useState(Boolean(src))
  if (ok) return <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} className={`object-cover ${className}`} />
  return (
    <div role="img" aria-label={alt} className={`relative overflow-hidden bg-salvia ${className}`}>
      <svg viewBox="0 0 200 260" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#F1F0E6" strokeOpacity=".55">
        {[30, 52, 74, 96, 118].map((r) => <circle key={r} cx="120" cy="120" r={r} />)}
        <circle cx="120" cy="120" r="8" fill="#7B2E3B" stroke="none" />
      </svg>
    </div>
  )
}

export function Motif({ i, active }) {
  const n = 2 + (i % 4)
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none" stroke={active ? '#7B2E3B' : '#59633A'} strokeWidth="1.2">
      {Array.from({ length: n }, (_, k) => (
        <circle key={k} cx={40 + (i % 3) * 4 - 4} cy="40" r={8 + k * (28 / n)} strokeDasharray={i % 2 ? '2 4' : undefined} />
      ))}
    </svg>
  )
}
