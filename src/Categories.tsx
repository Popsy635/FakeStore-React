type CategoriesProps = {
    categories: string[]
    activeCategory: string | null
    selectedLimit: string
    sortOrder: 'asc' | 'desc' | ''
    onSelectCategory: (category: string | null) => void
    onChangeLimit: (limit: string) => void
    onSortOrder: (sortOrder: 'asc' | 'desc' | '') => void
}

function Categories({
    categories,
    activeCategory,
    selectedLimit,
    sortOrder,
    onSelectCategory,
    onChangeLimit,
    onSortOrder,
}: CategoriesProps) {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Categories</h2>

            <div className="categories--container flex flex-wrap gap-3 mb-4">
                <button
                    type="button"
                    className={`category-btn px-4 py-2 rounded-lg transition capitalize ${activeCategory === null
                            ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                            : 'bg-white text-gray-800 hover:bg-gray-200'
                        }`}
                    onClick={() => onSelectCategory(null)}
                >
                    All
                </button>

                {categories.map((category) => (
                    <button
                        type="button"
                        key={category}
                        className={`category-btn px-4 py-2 rounded-lg transition capitalize ${activeCategory === category
                                ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                                : 'bg-white text-gray-800 hover:bg-gray-200'
                            }`}
                        onClick={() => onSelectCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="categories--counter mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                    <label htmlFor="limit-select" className="text-sm font-medium text-gray-600">
                        Show:
                    </label>
                    <select
                        id="limit-select"
                        value={selectedLimit}
                        onChange={(event) => onChangeLimit(event.target.value)}
                        className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <option value="">All Products</option>
                        <option value="3">3 Products</option>
                        <option value="5">5 Products</option>
                        <option value="8">8 Products</option>
                        <option value="10">10 Products</option>
                    </select>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-600">Sort:</span>
                    <button
                        type="button"
                        className={`px-3 py-1.5 text-sm rounded-lg border border-gray-300 transition ${sortOrder === 'asc'
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'hover:bg-indigo-600 hover:text-white hover:border-indigo-600'
                            }`}
                        onClick={() => onSortOrder('asc')}
                    >
                        ↑ Ascending
                    </button>
                    <button
                        type="button"
                        className={`px-3 py-1.5 text-sm rounded-lg border border-gray-300 transition ${sortOrder === 'desc'
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'hover:bg-indigo-600 hover:text-white hover:border-indigo-600'
                            }`}
                        onClick={() => onSortOrder('desc')}
                    >
                        ↓ Descending
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Categories
