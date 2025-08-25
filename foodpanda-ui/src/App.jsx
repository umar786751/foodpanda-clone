import Header from './components/Header'
import SearchRow from './components/SearchRow'
import Hero from './components/Hero'
import FiltersSidebar from './components/FiltersSidebar'
import DealsCarousel from './components/DealsCarousel'
import CuisinesGrid from './components/CuisinesGrid'

function App() {
  return (
    <div className="min-h-full">
      <Header />
      <main className="pb-12">
        <SearchRow />
        <Hero />

        <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[256px,1fr] gap-6">
            <FiltersSidebar />
            <div className="space-y-8">
              <DealsCarousel />
              <CuisinesGrid />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
