export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl bg-gradient-to-r from-pink-50 to-white border border-pink-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="p-8 sm:p-10 md:p-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Sign up for free delivery on your first order</h2>
            <p className="mt-3 text-gray-600">Exclusive welcome offer for new customers. Terms apply.</p>
            <button className="mt-6 inline-flex h-10 items-center rounded-md bg-brand-pink px-4 text-sm font-medium text-white hover:opacity-95">Sign up</button>
          </div>
          <div className="relative aspect-[16/9] md:aspect-auto md:h-64 lg:h-72">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-40 w-40 rounded-full bg-pink-100"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

