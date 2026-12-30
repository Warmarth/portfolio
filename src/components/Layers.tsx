/**
 * The opening drawing: an app cut open like a slice of skin in an anatomy
 * book, with the tools used in each layer labelled beside it.
 */
const layers = [
  {
    name: 'What people see',
    tools: 'React, Next.js, TypeScript, Tailwind CSS, Streamlit',
  },
  {
    name: 'What does the work',
    tools: 'Go, Python, FastAPI, Flask, Node.js',
  },
  {
    name: 'What remembers',
    tools: 'PostgreSQL, SQLite',
  },
]

export function Layers() {
  return (
    <figure className="grid grid-cols-[38%_1fr] sm:grid-cols-[46%_1fr]">
      <svg viewBox="0 0 260 450" preserveAspectRatio="none" aria-hidden="true" className="h-[27rem] w-full">
        <rect width="260" height="450" className="fill-blue" />
        <path d="M0 0H260V306C226 290 214 326 176 308S120 286 84 306S30 318 0 300Z" className="fill-gold" />
        <path d="M0 0H260V146C240 170 226 120 204 146S172 176 150 146S116 122 96 148S62 176 42 148S14 130 0 150Z" className="fill-red" />
        {/* surface */}
        <path d="M0 0H260V14C200 24 150 8 96 16S30 22 0 14Z" className="fill-ink" />
        {/* threads that carry data between the layers */}
        <g fill="none" className="stroke-paper" strokeWidth="3" strokeLinecap="round">
          <path d="M66 440C66 380 98 350 92 290S52 220 70 170S66 90 58 62" />
          <path d="M92 290C112 250 128 236 122 190S134 110 128 74" />
          <path d="M196 440C196 390 170 350 184 296S214 220 196 176S206 100 200 60" />
          <path d="M184 296C160 262 152 232 160 200" />
        </g>
        <g className="fill-paper">
          <ellipse cx="66" cy="404" rx="9" ry="9" />
          <ellipse cx="196" cy="404" rx="9" ry="9" />
          <ellipse cx="131" cy="372" rx="9" ry="9" />
        </g>
      </svg>
      <ul className="grid h-[27rem] grid-rows-3">
        {layers.map((layer) => (
          <li key={layer.name} className="flex items-center">
            <span aria-hidden="true" className="h-px w-5 shrink-0 bg-ink sm:w-12" />
            <span className="pl-3">
              <span className="block font-serif text-xl italic leading-tight sm:text-2xl">{layer.name}</span>
              <span className="mt-1 block leading-snug">{layer.tools}</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
