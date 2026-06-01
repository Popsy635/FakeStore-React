import { useEffect, useState } from 'react'
import { CONFIG } from './config'
import Cards from './Cards'
import type { Product } from './Cards'
import './App.css'
import Categories from './Categories'

function App() {
  const [categories, setCategories] = useState<string[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [selectedLimit, setSelectedLimit] = useState('')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | ''>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCategories()
  }, [])
  console.log(useEffect)

  useEffect(() => {
    fetchProducts()
  }, [activeCategory, selectedLimit, sortOrder])

  async function fetchCategories() {
    try {
      const response = await fetch(CONFIG.CATEGORIES_URL)
      if (!response.ok) {
        throw new Error(`Failed to load categories: ${response.status}`)
      }

      const categoriesData = await response.json()
      setCategories(categoriesData)
    } catch (err) {
      console.error('Error fetching categories:', err)
      setError('Unable to load categories.')
    }
  }

  async function fetchProducts() {
    setLoading(true)
    setError('')

    try {
      let url = CONFIG.PRODUCTS_URL
      if (activeCategory) {
        url = `${CONFIG.API_BASE_URL}/products/category/${encodeURIComponent(activeCategory)}`
      }

      const params = new URLSearchParams()
      if (selectedLimit) params.set('limit', selectedLimit)
      if (!activeCategory && sortOrder) params.set('sort', sortOrder)
      if (params.toString()) url += `?${params.toString()}`

      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`Failed to load products: ${response.status}`)
      }

      let productsData: Product[] = await response.json()
      if (sortOrder && activeCategory) {
        productsData = [...productsData].sort((a, b) =>
          sortOrder === 'asc' ? a.price - b.price : b.price - a.price,
        )
      }

      setProducts(productsData)
    } catch (err) {
      console.error('Error fetching products:', err)
      setError('Unable to load products.')
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <header className="header shadow-xl">
        <nav className="pt-10 pb-10 flex flex-row justify-between px-30">
          <div className="logo--side">
            <div className="logo flex gap-4 ml-3 items-center">
              <h1 className="font-bold text-4xl">🛍️</h1>
              <h1 className="font-bold text-4xl">Fake Store</h1>
            </div>
            <p className="text-2xl pt-1 text-gray-400">Products loaded dynamically from the Fake Store API</p>
          </div>
          <div className="navbuttons flex gap-4">
            <a href="cart.html" target="_blank" rel="noreferrer">
              <button className="users bg-gray-100 hover:bg-gray-200 cursor-pointer rounded-lg font-semibold py-2 px-4">🛒 Cart</button>
            </a>
            <a href="users.html" target="_blank" rel="noreferrer">
              <button className="users bg-gray-100 hover:bg-gray-200 cursor-pointer rounded-lg font-semibold py-2 px-4">👤 Users</button>
            </a>
          </div>
        </nav>
      </header>
      <main className="bg-gray-100 px-30 py-8">
        <div className="categories">
          <Categories
            categories={categories}
            activeCategory={activeCategory}
            selectedLimit={selectedLimit}
            sortOrder={sortOrder}
            onSelectCategory={(category) => {
              setActiveCategory(category)
              setSortOrder('')
            }}
            onChangeLimit={(limit) => setSelectedLimit(limit)}
            onSortOrder={(order) => setSortOrder(order)}
          />
        </div>

        {error ? (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">{error}</div>
        ) : null}

        <div className="cards--container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading ? (
            <div className="col-span-full text-center text-gray-500 py-20">Loading products...</div>
          ) : (
            <Cards products={products} />
          )}
        </div>
      </main>
    </>
  )
}

export default App
