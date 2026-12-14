import { useCartStore } from '../store/useCartStore'

export default function Header() {
  const cart = useCartStore((state) => state.cart)

  return (
    <header className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-10">
      <h1 className="text-xl font-bold tracking-wide">MiniShop</h1>
      <div className="bg-blue-600 px-4 py-1.5 rounded-full font-medium">
        Корзина: {cart.length}
      </div>
    </header>
  )
}
