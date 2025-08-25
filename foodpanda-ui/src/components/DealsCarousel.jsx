const deals = [
  { id: 1, title: 'Deal for Rs.1560' },
  { id: 2, title: 'Deal for Rs.299' },
  { id: 3, title: 'Homely meals with free delivery' },
  { id: 4, title: 'Up to 30% off' },
  { id: 5, title: 'Ice cream specials' },
];

export default function DealsCarousel() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h3 className="mt-6 text-xl font-semibold">Your daily deals</h3>
      <div className="mt-4 overflow-x-auto">
        <div className="flex gap-4 min-w-max">
          {deals.map((deal) => (
            <div key={deal.id} className="w-72 shrink-0 rounded-xl border border-gray-100 bg-white p-4 shadow-card">
              <div className="h-28 rounded-lg bg-pink-50"></div>
              <p className="mt-3 text-sm font-medium">{deal.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

