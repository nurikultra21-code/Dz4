import { useCartStore } from '../store/useCartStore'

export default function Cart() {
  const cart = useCartStore((state) => state.cart)
  const removeFromCart = useCartStore((state) => state.removeFromCart)

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <aside className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 h-fit sticky top-20">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Ваша корзина</h2>

      {cart.length === 0 ? (
        <p className="text-slate-500">Корзина пуста</p>
      ) : (
        <>
          <ul className="divide-y divide-slate-200 mb-4 max-h-96 overflow-y-auto">
            {cart.map((item, index) => (
              <li key={index} className="py-3 flex justify-between items-center gap-2">
                <div>
                  <p className="text-sm font-medium text-slate-800">{item.title}</p>
                  <p className="text-sm text-slate-500">${item.price}</p>
                </div>
                <button
                  onClick={() => removeFromCart(index)}
                  className="text-xs bg-red-100 text-red-600 px-2.5 py-1 rounded hover:bg-red-200 transition cursor-pointer"
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>

          <div className="border-t border-slate-200 pt-3 flex justify-between items-center font-bold text-lg text-slate-900">
            <span>Итого:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </>
      )}
    </aside>
  )
}
