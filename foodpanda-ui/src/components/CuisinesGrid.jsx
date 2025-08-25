const cuisines = [
  'Pizza','Burgers','Fried Chicken','Desserts','Ice Cream','Donuts','Biryani','Chinese'
];

export default function CuisinesGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h3 className="mt-8 text-xl font-semibold">Cuisines for you</h3>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {cuisines.map((title) => (
          <div key={title} className="rounded-xl border border-gray-100 bg-white p-3 shadow-card">
            <div className="aspect-square w-full rounded-lg bg-gray-100"></div>
            <p className="mt-2 text-sm font-medium">{title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

