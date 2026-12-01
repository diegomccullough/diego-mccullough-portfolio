/** High-level CollegeSwipe architecture — no proprietary internals. Draws in when revealed. */
const nodes = [
  { x: 24, y: 36, w: 200, title: 'iOS Client', lines: ['React Native + Expo', 'TypeScript UI'], d: 0 },
  { x: 360, y: 36, w: 220, title: 'Supabase Backend', lines: ['Auth · API · Postgres', 'Filters · saved lists'], d: 120, core: true },
  { x: 696, y: 36, w: 200, title: 'App Store', lines: ['Xcode submission', 'Production iOS build'], d: 240 },
  { x: 120, y: 250, w: 280, title: 'Public Education Data', lines: ['Clean · normalize · enrich', 'AI-assisted extraction'], d: 360 },
  { x: 520, y: 250, w: 280, title: 'Product Surfaces', lines: ['Swipe · match · scholarships', 'Reach / target / safety lists'], d: 480 },
]

const edges = [
  [224, 96, 360, 96],
  [580, 96, 696, 96],
  [260, 250, 160, 156],
  [400, 310, 470, 156],
  [580, 310, 470, 156],
]

export default function ArchitectureDiagram() {
  return (
    <div className="rounded-frame border border-line/15 bg-surface/70 p-4 sm:p-6" data-reveal>
      <svg
        viewBox="0 0 920 420"
        role="img"
        aria-label="CollegeSwipe architecture: React Native client, Supabase auth and PostgreSQL, public education data pipeline, App Store distribution"
        className="h-auto w-full"
      >
        <defs>
          <marker id="arch-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="rgb(var(--accent))" />
          </marker>
          <pattern id="arch-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="rgb(var(--line) / 0.12)" />
          </pattern>
        </defs>
        <rect width="920" height="420" fill="url(#arch-dots)" />

        {nodes.map((n) => {
          const cx = n.x + n.w / 2
          return (
            <g key={n.title} className="arch-node" style={{ '--d': `${n.d}ms` }}>
              <rect
                x={n.x}
                y={n.y}
                width={n.w}
                height="120"
                rx="14"
                fill="rgb(var(--raised))"
                stroke={n.core ? 'rgb(var(--accent) / 0.6)' : 'rgb(var(--line) / 0.25)'}
              />
              <text x={cx} y={n.y + 46} textAnchor="middle" fontSize="15" fontWeight="600" fill="rgb(var(--fg))" fontFamily="Bricolage Grotesque, sans-serif">
                {n.title}
              </text>
              {n.lines.map((line, i) => (
                <text key={line} x={cx} y={n.y + 72 + i * 22} textAnchor="middle" fontSize="12" fill="rgb(var(--muted))" fontFamily="JetBrains Mono, monospace">
                  {line}
                </text>
              ))}
            </g>
          )
        })}

        {edges.map(([x1, y1, x2, y2], i) => (
          <line
            key={`${x1}-${y1}-${x2}`}
            className="arch-line"
            style={{ '--d': `${500 + i * 140}ms` }}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="rgb(var(--accent) / 0.8)"
            strokeWidth="1.5"
            markerEnd="url(#arch-arrow)"
          />
        ))}
      </svg>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        Simplified production shape: a React Native client over Supabase/PostgreSQL, fed by a cleaned
        public-data pipeline, distributed through the App Store.
      </p>
    </div>
  )
}
