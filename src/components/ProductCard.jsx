import { useCartStore } from '../store/useCartStore'

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart)

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col justify-between">
      <div>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-44 object-contain mb-3 bg-slate-50 rounded-lg"
        />
        <h2 className="font-semibold text-slate-800 text-lg leading-snug mb-1">
          {product.title}
        </h2>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xl font-bold text-slate-900">${product.price}</span>
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition cursor-pointer"
        >
          В корзину
        </button>
      </div>
    </div>
  )
}
