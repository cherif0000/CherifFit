import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/products"

export default function BoutiquePage() {
  return (
    <main className="min-h-screen bg-gray-950">
      <div className="container mx-auto px-4 py-8">
        <section className="mt-12">
          <div className="mb-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Nos <span className="text-red-500">Produits</span></h2>
            <p className="mt-2 text-gray-400 text-lg">
              Decouvrez notre selection de supplements de qualite premium pour booster vos performances
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
