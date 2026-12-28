// Both letter A's are doorways: an arch with a fanlight above an open door.
export const LOGO_W = 560
const arch = (x) => `M${x} 100V40A40 40 0 0 1 ${x + 80} 40V100H${x + 54}V63H${x + 26}V100ZM${x + 26} 44H${x + 54}V40A14 14 0 0 0 ${x + 26} 40Z`

export const LOGO_PATHS = [
  arch(0),
  'M92 0H144A31 31 0 0 1 158 58.5L180 100H149L129 62H119V100H92ZM119 22V42H140A10 10 0 0 0 140 22Z',
  'M272.2 18.6A51 51 0 1 0 272.2 81.4L251.7 65.4A25 25 0 1 1 251.7 34.6Z',
  'M335 -1A51 51 0 0 1 335 101A51 51 0 0 1 335 -1ZM335 25A25 25 0 0 0 335 75A25 25 0 0 0 335 25Z',
  'M382 0H411L434 62L457 0H486L448 100H420Z',
  arch(480),
]

export default function Logo({ className = '' }) {
  return (
    <svg viewBox="0 -1 560 102" className={className} fill="currentColor" fillRule="evenodd" role="img" aria-label="Arcova">
      {LOGO_PATHS.map((d) => <path key={d} d={d} />)}
    </svg>
  )
}
