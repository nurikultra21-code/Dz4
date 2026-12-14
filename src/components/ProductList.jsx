import { useQuery } from '@tanstack/react-query'
import ProductCard from './ProductCard'

const fetchProducts = async () => {
  const res = await fetch('https://dummyjson.com/products')
  if (!res.ok) throw new Error('Ошибка загрузки товаров')
  return res.json()
}

export default function ProductList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
    retry: 3,
  })

  if (isLoading) {
    return <div className="text-center py-10 text-lg text-slate-600">Загрузка...</div>
  }

  if (isError) {
    return (
      <div className="text-center py-10 text-lg text-red-600">
        Произошла ошибка при загрузке товаров.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
