import { cn } from '../../lib/cn'

/** Three soft wisps of steam, animated in CSS (see .steam-wisp in index.css). */
export function Steam({ className }: { className?: string }) {
  const wisps = [
    { d: 'M30 150 C10 120 50 100 30 70 C12 44 44 30 30 4', delay: '0s', x: 0 },
    { d: 'M30 150 C52 122 8 98 32 68 C52 42 18 28 30 4', delay: '1.7s', x: 34 },
    { d: 'M30 150 C14 124 46 104 28 74 C14 50 40 32 30 6', delay: '3.4s', x: 68 },
  ]
  return (
    <svg aria-hidden="true" viewBox="0 0 128 160" className={cn('pointer-events-none overflow-visible', className)}>
      <defs>
        <filter id="steam-blur" x="-50%" y="-20%" width="200%" height="140%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>
      <g filter="url(#steam-blur)" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
        {wisps.map((w) => (
          <g key={w.delay} transform={`translate(${w.x} 0)`}>
            <path className="steam-wisp" d={w.d} style={{ animationDelay: w.delay }} />
          </g>
        ))}
      </g>
    </svg>
  )
}
