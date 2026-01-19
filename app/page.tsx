import ProductCard from '@/components/ProductCard'

export default function Home() {
  return (
    <main className="min-h-screen bg-black relative overflow-hidden">

      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-32">

        <h1 className="text-4xl md:text-6xl font-semibold text-center">
          Our Products
        </h1>

        <p className="mt-4 text-gray-400 text-center max-w-xl mx-auto">
          A minimal showcase of our core platforms, built with precision and focus.
        </p>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard
            title="CRM"
            description="Manage clients, leads, and business relationships."
            href="/crm"
          />
          <ProductCard
            title="Habit Tracker"
            description="Track daily habits and improve consistency."
            href="/habit-tracker"
          />
          <ProductCard
            title="Website"
            description="High-performance websites with modern UI."
            href="/website"
          />
          <ProductCard
            title="App"
            description="Scalable applications for modern businesses."
            href="/app-product"
          />
        </div>

      </div>
    </main>
  )
}
