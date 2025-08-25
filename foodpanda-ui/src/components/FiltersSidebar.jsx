function Section({ title, children }) {
  return (
    <div className="border-b border-gray-100 pb-4">
      <h4 className="mb-3 text-sm font-semibold text-gray-900">{title}</h4>
      {children}
    </div>
  );
}

export default function FiltersSidebar() {
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-[72px] space-y-6 rounded-xl border border-gray-100 bg-white p-4 shadow-card">
        <h3 className="text-base font-semibold">Filters</h3>

        <Section title="Sort by">
          <div className="space-y-2 text-sm text-gray-700">
            {['Relevance', 'Fastest delivery', 'Distance', 'Top rated'].map((l, i) => (
              <label key={l} className="flex items-center gap-2">
                <input type="radio" name="sortby" defaultChecked={i===0} className="size-4" />
                {l}
              </label>
            ))}
          </div>
        </Section>

        <Section title="Quick filters">
          <div className="flex flex-wrap gap-2">
            <button className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium hover:bg-gray-50">Ratings 4+</button>
            <button className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium hover:bg-gray-50">Super restaurant</button>
          </div>
        </Section>

        <Section title="Offers">
          <div className="space-y-2 text-sm text-gray-700">
            {['Free delivery','Accepts vouchers','Deals'].map((l) => (
              <label key={l} className="flex items-center gap-2">
                <input type="checkbox" className="size-4" />
                {l}
              </label>
            ))}
          </div>
        </Section>

        <Section title="Cuisines">
          <div className="space-y-2 text-sm text-gray-700">
            {['American','BBQ','Burgers','Chinese','Desserts'].map((l) => (
              <label key={l} className="flex items-center gap-2">
                <input type="checkbox" className="size-4" />
                {l}
              </label>
            ))}
          </div>
        </Section>
      </div>
    </aside>
  );
}

