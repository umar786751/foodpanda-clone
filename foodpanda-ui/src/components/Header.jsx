export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-brand-pink"></div>
              <span className="text-xl font-semibold">foodpanda</span>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
              <a className="flex items-center gap-2 font-medium text-gray-900" href="#">Delivery</a>
              <a className="hover:text-gray-900" href="#">Pick-up</a>
              <a className="hover:text-gray-900" href="#">pandamart</a>
              <a className="hover:text-gray-900" href="#">Shops</a>
              <a className="hover:text-gray-900" href="#">Caterers</a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden sm:inline-flex h-9 items-center rounded-md border border-gray-200 px-3 text-sm font-medium hover:bg-gray-50">Log in</button>
            <button className="inline-flex h-9 items-center rounded-md bg-brand-pink px-3 text-sm font-medium text-white hover:opacity-95">Sign up for free delivery</button>
          </div>
        </div>
      </div>
    </header>
  );
}

