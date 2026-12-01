/** High-level CollegeSwipe architecture — no proprietary internals. */
export default function ArchitectureDiagram() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
      <svg
        viewBox="0 0 920 420"
        role="img"
        aria-label="CollegeSwipe architecture: React Native client, Supabase auth and PostgreSQL, public education data pipeline, App Store distribution"
        className="h-auto w-full"
      >
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#486581" />
          </marker>
        </defs>

        <rect x="24" y="36" width="200" height="120" rx="16" fill="#fff" stroke="#bcccdc" />
        <text x="124" y="78" textAnchor="middle" fontSize="14" fontWeight="700" fill="#102a43">
          iOS Client
        </text>
        <text x="124" y="102" textAnchor="middle" fontSize="12" fill="#486581">
          React Native + Expo
        </text>
        <text x="124" y="124" textAnchor="middle" fontSize="12" fill="#486581">
          TypeScript UI
        </text>

        <rect x="360" y="36" width="220" height="120" rx="16" fill="#fff" stroke="#bcccdc" />
        <text x="470" y="78" textAnchor="middle" fontSize="14" fontWeight="700" fill="#102a43">
          Supabase Backend
        </text>
        <text x="470" y="102" textAnchor="middle" fontSize="12" fill="#486581">
          Auth · API · Postgres
        </text>
        <text x="470" y="124" textAnchor="middle" fontSize="12" fill="#486581">
          Filters · saved lists
        </text>

        <rect x="696" y="36" width="200" height="120" rx="16" fill="#fff" stroke="#bcccdc" />
        <text x="796" y="78" textAnchor="middle" fontSize="14" fontWeight="700" fill="#102a43">
          App Store
        </text>
        <text x="796" y="102" textAnchor="middle" fontSize="12" fill="#486581">
          Xcode submission
        </text>
        <text x="796" y="124" textAnchor="middle" fontSize="12" fill="#486581">
          Production iOS build
        </text>

        <rect x="120" y="250" width="280" height="120" rx="16" fill="#fff" stroke="#bcccdc" />
        <text x="260" y="292" textAnchor="middle" fontSize="14" fontWeight="700" fill="#102a43">
          Public Education Data
        </text>
        <text x="260" y="316" textAnchor="middle" fontSize="12" fill="#486581">
          Clean · normalize · enrich
        </text>
        <text x="260" y="338" textAnchor="middle" fontSize="12" fill="#486581">
          AI-assisted extraction
        </text>

        <rect x="520" y="250" width="280" height="120" rx="16" fill="#fff" stroke="#bcccdc" />
        <text x="660" y="292" textAnchor="middle" fontSize="14" fontWeight="700" fill="#102a43">
          Product Surfaces
        </text>
        <text x="660" y="316" textAnchor="middle" fontSize="12" fill="#486581">
          Swipe · match · scholarships
        </text>
        <text x="660" y="338" textAnchor="middle" fontSize="12" fill="#486581">
          Reach / target / safety lists
        </text>

        <line x1="224" y1="96" x2="360" y2="96" stroke="#486581" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="580" y1="96" x2="696" y2="96" stroke="#486581" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="260" y1="250" x2="160" y2="156" stroke="#486581" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="400" y1="310" x2="470" y2="156" stroke="#486581" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="580" y1="310" x2="470" y2="156" stroke="#486581" strokeWidth="2" markerEnd="url(#arrow)" />
      </svg>
      <p className="mt-3 text-sm text-navy-600">
        Simplified production shape: a React Native client over Supabase/PostgreSQL, fed by a cleaned
        public-data pipeline, distributed through the App Store.
      </p>
    </div>
  )
}
