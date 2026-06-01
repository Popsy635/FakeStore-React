export type Product = {
  id: number
  title: string
  price: number
  category: string
  image: string
  description?: string
}

type CardsProps = {
  products: Product[]
}

function Cards({ products }: CardsProps) {
  if (products.length === 0) {
    return <div className="col-span-full text-center text-gray-600">No products found.</div>
  }

  return (
    <>
      {products.map((product) => (
        <div key={product.id} className="card gap-4 rounded-xl bg-white p-4 shadow hover:shadow-lg transition">
          <img src={product.image} alt={product.title} className="h-48 w-full object-contain" />
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold">{product.title}</h3>
              <span className="text-sm text-gray-500 capitalize">{product.category}</span>
            </div>
            <p className="text-xl font-bold text-indigo-600">${product.price.toFixed(2)}</p>
          </div>
        </div>
      ))}
    </>
  )
}

export default Cards
