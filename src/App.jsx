import Header from './components/Header'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <section className="lg:col-span-3">
          <ProductList />
        </section>
        <section className="lg:col-span-1">
          <Cart />
        </section>
      </main>
    </div>
  )
}
