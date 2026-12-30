import type { ReactNode } from 'react'

export type FigureName = 'paysplit' | 'ticket' | 'score' | 'folio' | 'document' | 'forecast' | 'slots' | 'loan'

/** A leader line from a part of the drawing to its label. */
function Label({ from, to, children, end }: {
  from: [number, number]
  to: [number, number]
  children: string
  end?: boolean
}) {
  const [x, y] = to
  return (
    <g>
      <path d={`M${from.join(' ')}L${x} ${y}`} className="stroke-ink" strokeWidth="1" />
      <circle cx={from[0]} cy={from[1]} r="2.5" className="fill-ink" />
      <text x={end ? x - 6 : x + 6} y={y + 5} textAnchor={end ? 'end' : 'start'} className="figure-label">
        {children}
      </text>
    </g>
  )
}

const drawings: Record<FigureName, { title: string; art: ReactNode }> = {
  paysplit: {
    title: 'One salary branching into family, savings and what is left',
    art: (
      <>
        <g className="stroke-red" fill="none" strokeLinecap="round">
          <path d="M22 130H120" strokeWidth="34" />
          <path d="M116 124C160 118 160 54 214 50" strokeWidth="12" />
          <path d="M116 130H222" strokeWidth="16" />
          <path d="M116 136C160 142 160 208 214 212" strokeWidth="7" />
        </g>
        <Label from={[62, 130]} to={[62, 76]} >salary</Label>
        <Label from={[214, 50]} to={[250, 50]}>family</Label>
        <Label from={[222, 130]} to={[250, 130]}>savings</Label>
        <Label from={[214, 212]} to={[250, 212]}>what is left</Label>
      </>
    ),
  },
  ticket: {
    title: 'An event ticket with a code to scan at the door',
    art: (
      <>
        <path d="M40 74H218a12 12 0 0 0 24 0H320V186H242a12 12 0 0 0-24 0H40Z" className="fill-gold" />
        <path d="M230 92V170" className="stroke-ink" strokeDasharray="4 6" strokeWidth="1.5" />
        <path d="M62 104H164M62 122H138" className="stroke-ink" strokeWidth="7" />
        <path d="M62 158H112" className="stroke-red" strokeWidth="7" />
        <g className="fill-ink">
          <path d="M254 106h16v16h-16zM292 106h16v16h-16zM254 144h16v16h-16zM276 112h8v8h-8zM276 128h8v8h-8zM292 128h8v8h-8zM300 136h8v8h-8zM284 144h8v8h-8zM292 152h8v8h-8zM258 128h8v8h-8z" />
        </g>
        <Label from={[88, 104]} to={[88, 44]}>event</Label>
        <Label from={[280, 152]} to={[280, 218]} end>code to scan</Label>
      </>
    ),
  },
  score: {
    title: 'A score out of 100, 60 parts repayment and 40 parts resource use',
    art: (
      <>
        <path d="M46.0 190.0A104 104 0 0 1 182.1 91.1" className="stroke-blue" strokeWidth="34" />
        <path d="M182.1 91.1A104 104 0 0 1 254.0 190.0" className="stroke-gold" strokeWidth="34" />
        <path d="M150 190L188 128" className="stroke-red" strokeWidth="6" strokeLinecap="round" />
        <circle cx="150" cy="190" r="10" className="fill-red" />
        <text x="46" y="220" textAnchor="middle" className="figure-label">0</text>
        <text x="254" y="220" textAnchor="middle" className="figure-label">100</text>
        <Label from={[96, 101]} to={[88, 48]}>repayment, 60</Label>
        <Label from={[244, 145]} to={[266, 110]}>resources, 40</Label>
      </>
    ),
  },
  folio: {
    title: 'A piece of code with a mentor’s mark against one line',
    art: (
      <>
        <path d="M40 40H236V220H40Z" className="fill-paper stroke-ink" strokeWidth="1.5" />
        <g className="stroke-blue" strokeWidth="8">
          <path d="M60 68H132M78 92H198M78 116H168M96 140H210M78 164H146M60 188H104" />
        </g>
        <path d="M88 152C126 158 176 150 218 153" className="stroke-red" strokeWidth="4" fill="none" strokeLinecap="round" />
        <Label from={[198, 92]} to={[258, 92]}>your answer</Label>
        <Label from={[218, 153]} to={[258, 153]}>feedback</Label>
      </>
    ),
  },
  document: {
    title: 'An answer tied back to the page it came from',
    art: (
      <>
        <path d="M46 34H176V226H46Z" className="fill-paper stroke-ink" strokeWidth="1.5" />
        <path d="M58 101H164V139H58Z" className="fill-gold" />
        <g className="stroke-blue" strokeWidth="5">
          <path d="M64 58H158M64 74H146M64 112H158M64 128H132M64 162H158M64 178H150M64 194H120" />
        </g>
        <path d="M164 120C200 120 196 74 224 74" className="stroke-red" fill="none" strokeWidth="3" />
        <path d="M224 46H330V102H224Z" className="fill-red" />
        <path d="M238 66H314M238 82H286" className="stroke-paper" strokeWidth="6" />
        <Label from={[277, 102]} to={[277, 134]}>answer</Label>
        <Label from={[150, 139]} to={[206, 190]}>page it came from</Label>
      </>
    ),
  },
  forecast: {
    title: 'A line of past sales continuing into a forecast',
    art: (
      <>
        <path d="M36 44V212H330" className="stroke-ink" strokeWidth="1.5" />
        <path d="M206 150L318 60V136L206 150Z" className="fill-gold" />
        <path d="M48 184L80 160L112 172L144 130L176 142L206 150" className="stroke-blue" strokeWidth="6" strokeLinejoin="round" />
        <path d="M206 150L250 120L284 116L318 96" className="stroke-red" strokeWidth="6" strokeDasharray="12 7" />
        <Label from={[144, 130]} to={[120, 82]} end>past sales</Label>
        <Label from={[250, 120]} to={[250, 184]}>forecast</Label>
      </>
    ),
  },
  slots: {
    title: 'A grid of appointment times with one booked',
    art: (
      <>
        {[0, 1, 2].flatMap((row) =>
          [0, 1, 2, 3].map((col) => {
            const booked = row === 1 && col === 2
            return (
              <rect
                key={`${row}-${col}`}
                x={40 + col * 52}
                y={50 + row * 56}
                width="42"
                height="44"
                className={booked ? 'fill-red' : 'fill-paper stroke-blue'}
                strokeWidth={booked ? 0 : 2}
              />
            )
          }),
        )}
        <path d="M154 128l8 9 14-18" className="stroke-paper" fill="none" strokeWidth="4" />
        <Label from={[217, 72]} to={[262, 72]}>open</Label>
        <Label from={[182, 142]} to={[262, 142]}>booked once</Label>
      </>
    ),
  },
  loan: {
    title: 'What is owed on ₦50,000 at 5% a month when nothing is paid',
    art: (
      <>
        <path d="M30 212H270" className="stroke-ink" strokeWidth="1.5" />
        <g className="fill-blue">
          <path d="M44 92H98V212H44ZM118 92H172V212H118ZM192 92H246V212H192Z" />
        </g>
        <g className="fill-red">
          <path d="M118 80H172V92H118ZM192 67.7H246V92H192Z" />
        </g>
        <g className="figure-label" textAnchor="middle">
          <text x="71" y="84">₦50,000</text>
          <text x="145" y="72">₦52,500</text>
          <text x="219" y="59">₦55,125</text>
        </g>
        <Label from={[240, 80]} to={[268, 80]}>interest</Label>
        <Label from={[240, 150]} to={[268, 150]}>loan</Label>
      </>
    ),
  },
}

export function Figure({ name }: { name: FigureName }) {
  const { title, art } = drawings[name]
  return (
    <svg viewBox="20 24 330 210" role="img" aria-label={title} className="w-full" fill="none">
      {art}
    </svg>
  )
}
