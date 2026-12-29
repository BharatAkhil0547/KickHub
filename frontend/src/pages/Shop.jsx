import React, { useState, useEffect } from 'react'
import { useSelector ,useDispatch} from 'react-redux'
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io'
import { BsSliders } from 'react-icons/bs'
import { RiDeleteBinLine } from 'react-icons/ri'
import ProductCard from '../components/ProductCard'
import { useSearchParams } from 'react-router-dom'
import { getProducts } from '../features/products/productSlice'
import Loading from '../components/Loading'
const Shop = () => {
  const dispatch=useDispatch()
  const [searchParams,setSearchParams]=useSearchParams()
  const currentFilter=searchParams.get('filter')||'all'
  const pageTitle={
    'all':'All Sneakers',
    'new':'New Arrivals',
    'trendy':'Trendy Sneakers'
  }
  
  const sneakers = useSelector((state) => state.products.items) || []
  const loading=useSelector((state)=>state.products.loading)
  const productsPerPage = 8
  const [totalProducts,setTotalProducts]=useState(0)
  const totalPages=Math.ceil(totalProducts/productsPerPage)


  const [selectedColor, setSelectedColor] = useState('')
  const [selectedBrands, setSelectedBrands] = useState([])
  const [selectedSizes, setSelectedSizes] = useState([])
  const [selectedRatings, setSelectedRatings] = useState([])
  const [maxPrice, setMaxPrice] = useState(1000)
  const [minPrice, setMinPrice] = useState(0)
  const [sortBy, setSortBy] = useState('featured')
  const [showFilter, setShowFilters] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  

  // navbar filter products
  useEffect(()=>{
    if(currentFilter==='new'){
      setSortBy('new')
    }
    else if (currentFilter==='trendy'){
      setSortBy('rating')
    }
    else{
      setSortBy('featured')
    }
    setCurrentPage(1)
  },[currentFilter])
  // reset page when filter or sorting change
  useEffect(() => {
    setCurrentPage(1)
}, [
    selectedBrands,
    selectedColor,
    selectedSizes,
    selectedRatings,
    minPrice,
    maxPrice,
    sortBy
])

  

  const [openSections, setOpenSections] = useState({
    brands: true,
    sizes: true,
    price: true,
    color: true,
    rating: true,
  })

  const colorOptions = [
    { name: 'Red', color: '#ef4444' },
    { name: 'Grey', color: '#9ca3af' },
    { name: 'Brown', color: '#78350f' },
    { name: 'White', color: '#ffffff' },
    { name: 'Milk', color: '#fefce8' },
    { name: 'Black', color: '#000000' },
    { name: 'Yellow', color: '#eab308' },
    { name: 'Purple', color: '#9333ea' },
    { name: 'Cream', color: '#fef3c7' },
    { name: 'Tan', color: '#d2b48c' },
    { name: 'Multi-Color', color: '#06b6d4' },
    { name: 'Green', color: '#16a34a' },
    { name: 'Blue', color: '#2563eb' },
    { name: 'Orange', color: '#f97316' },
  ]

  const brands = ['Nike', 'Jordan', 'Adidas', 'New Balance', 'Puma','Converse']
  const sizes = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  const ratings = [4, 3, 2]

  const resetFilter = () => {
    setSelectedColor('')
    setSelectedBrands([])
    setSelectedSizes([])
    setSelectedRatings([])
    setMinPrice(0)
    setMaxPrice(1000)
    setSortBy(
    currentFilter === 'new'
        ? 'new'
        : currentFilter === 'trendy'
            ? 'rating'
            : 'featured'
    )
    setCurrentPage(1)
  }
  useEffect(() => {
    setSearchParams({
        brand: selectedBrands,
        size: selectedSizes,
        color: selectedColor,
        minPrice,
        maxPrice,
        rating: selectedRatings.length ? Math.min(...selectedRatings) : '',
        sort: sortBy,
        page: currentPage
    })
}, [
    selectedBrands,
    selectedSizes,
    selectedColor,
    minPrice,
    maxPrice,
    selectedRatings,
    sortBy,
    currentPage
])
  useEffect(()=>{
    const filters={
      brand:selectedBrands,
      size:selectedSizes,
      minPrice,
      maxPrice,
      color:selectedColor,
      rating:selectedRatings.length?Math.min(...selectedRatings):'',
      sort:sortBy,
      page:currentPage,
      limit:8
    }
    const activeFilters=Object.fromEntries(
      Object.entries(filters).filter(([key,value])=>(
        value!=='' && value!==null && value!==undefined && ((!Array.isArray(value)) || value.length>0)
      ))
    )
    console.log("Frontend selected brands:", selectedBrands)
    console.log("Filters sent:", activeFilters)
    dispatch(getProducts(activeFilters)).unwrap()
    .then((data)=>{setTotalProducts(data.totalProducts)})
    .catch((error)=>console.log(error))

  },[dispatch,selectedBrands,selectedColor,selectedSizes,selectedRatings,minPrice,maxPrice,sortBy,currentPage])

 

  const toggleItems = (value, selected, setSelected) => {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    )
  }

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const FilterSection = ({ title, section, children }) => (
    <section className="border-t border-gray-300 py-4">
      <button
        type="button"
        onClick={() => toggleSection(section)}
        className="flex w-full items-center justify-between gap-3 font-semibold"
      >
        <span>{title}</span>
        {openSections[section] ? (
          <IoIosArrowUp />
        ) : (
          <IoIosArrowDown />
        )}
      </button>

      {openSections[section] && (
        <div className="mt-4">{children}</div>
      )}
    </section>
  )

  const FilterContent = () => (
    <>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold">Filters</h2>

        <button
          type="button"
          onClick={resetFilter}
          className="flex items-center gap-1 text-sm text-gray-600"
        >
          <RiDeleteBinLine />
          Reset
        </button>
      </div>

      <FilterSection title="Brands" section="brands">
        <div className="flex flex-col gap-3">
          {brands.map((brand) => (
            <label
              key={brand}
              className="flex items-center gap-3 text-sm"
            >
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() =>
                  toggleItems(
                    brand,
                    selectedBrands,
                    setSelectedBrands
                  )
                }
                className="size-4 accent-[#B69A80]"
              />
              {brand}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Size" section="sizes">
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-3">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() =>
                toggleItems(size, selectedSizes, setSelectedSizes)
              }
              className={`cursor-pointer rounded-lg border border-gray-200 px-2 py-2 text-sm hover:border-[#B69A80] ${
                selectedSizes.includes(size)
                  ? 'bg-[#B69A80]/40 font-bold text-white'
                  : 'bg-white'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price Range" section="price">
        <div className="mb-3 flex justify-between text-sm text-gray-600">
          <span>$0</span>
          <span>$1000</span>
        </div>

        <input
          type="range"
          min={0}
          max={1000}
          step={10}
          value={maxPrice}
          onChange={(e) =>
            setMaxPrice(
              Math.max(minPrice, Number(e.target.value))
            )
          }
          className="w-full cursor-pointer accent-[#B69A80]"
          aria-label="Maximum price"
        />

        <div className="mt-4 grid grid-cols-2 gap-3">
          <label className="min-w-0 text-sm">
            <span className="mb-1 block text-gray-600">
              From ($)
            </span>
            <input
              type="number"
              min={0}
              max={maxPrice}
              value={minPrice}
              onChange={(e) =>
                setMinPrice(
                  Math.min(
                    maxPrice,
                    Math.max(0, Number(e.target.value))
                  )
                )
              }
              className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#B69A80]"
            />
          </label>

          <label className="min-w-0 text-sm">
            <span className="mb-1 block text-gray-600">
              To ($)
            </span>
            <input
              type="number"
              min={minPrice}
              max={1000}
              value={maxPrice}
              onChange={(e) =>
                setMaxPrice(
                  Math.min(
                    1000,
                    Math.max(minPrice, Number(e.target.value))
                  )
                )
              }
              className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#B69A80]"
            />
          </label>
        </div>
      </FilterSection>

      <FilterSection title="Color" section="color">
        <div className="flex flex-wrap gap-3">
          {colorOptions.map((item) => (
            <button
              key={item.name}
              type="button"
              title={item.name}
              aria-label={item.name}
              aria-pressed={selectedColor === item.name}
              onClick={() =>
                setSelectedColor(
                  selectedColor === item.name ? '' : item.name
                )
              }
              className={`size-8 rounded-full border border-black/15 ${
                selectedColor === item.name
                  ? 'ring-2 ring-[#B69A80] ring-offset-2'
                  : ''
              }`}
              style={{ backgroundColor: item.color }}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Rating" section="rating">
        <div className="flex flex-col gap-3">
          {ratings.map((rating) => (
            <label
              key={rating}
              className="flex items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                checked={selectedRatings.includes(rating)}
                onChange={() =>
                  toggleItems(
                    rating,
                    selectedRatings,
                    setSelectedRatings
                  )
                }
                className="size-4 accent-[#B69A80]"
              />

              <span className="text-amber-500">
                {'★'.repeat(rating)}
                <span className="text-gray-300">
                  {'★'.repeat(5 - rating)}
                </span>
              </span>

              <span>{rating} & above</span>
            </label>
          ))}
        </div>
      </FilterSection>
    </>
  )
  
  if(loading){
    return <Loading/>
  }

  return (
    <div className="min-h-screen bg-white px-4 py-6 sm:px-6 sm:py-8 lg:px-10 xl:px-16">
      <div className="mx-auto max-w-[1600px]">
        <p className="mb-5 text-sm text-gray-500">
          Home <span className="mx-2">/</span> Shop
        </p>

        {/* Page heading and sorting */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
              {pageTitle[currentFilter]}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Explore the Collections
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilter)}
              aria-label="Toggle filters"
              aria-expanded={showFilter}
              className={`rounded-xl border p-3 lg:hidden ${
                showFilter
                  ? 'border-[#B69A80] bg-[#B69A80]/45'
                  : 'bg-white'
              }`}
            >
              <BsSliders className="h-6 w-6" />
            </button>

            <label className="flex items-center gap-2 text-sm">
              <span className="whitespace-nowrap text-gray-600">
                Sort by
              </span>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="max-w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 outline-none focus:border-[#B69A80]"
              >
                <option value="featured">Featured</option>
                <option value="rating">Rating</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="old">Oldest First</option>
                <option value="new">Newest First</option>

              </select>
            </label>
          </div>
        </div>

        {/* Sidebar and products */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="hidden rounded-2xl bg-[#B69A80]/10 p-5 lg:block xl:p-6">
            <FilterContent />
          </aside>

          {showFilter && (
            <div className="rounded-2xl bg-[#B69A80]/10 p-5 lg:hidden">
              <FilterContent />
            </div>
          )}

          <main className="min-w-0">
            {/* Product grid */}
            {sneakers.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 xl:grid-cols-3">
                  {sneakers.map((sneaker, index) => (
                    <ProductCard
                      key={sneaker.id ?? sneaker._id ?? index}
                      sneaker={sneaker}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPage((prev) => prev - 1)
                      }
                      disabled={currentPage === 1}
                      className="rounded-lg border border-[#B69A80] px-4 py-2 text-sm transition hover:bg-[#B69A80] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1
                    ).map((page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        aria-current={
                          currentPage === page ? 'page' : undefined
                        }
                        className={`h-10 w-10 rounded-lg border text-sm transition ${
                          currentPage === page
                            ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                            : 'border-[#B69A80] text-[#1A1A1A] hover:bg-[#B69A80]/30'
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPage((prev) => prev + 1)
                      }
                      disabled={currentPage === totalPages}
                      className="rounded-lg border border-[#B69A80] px-4 py-2 text-sm transition hover:bg-[#B69A80] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}

                <p className="mt-4 text-center text-sm text-gray-500">
                    Showing {((currentPage - 1) * productsPerPage) + 1}–
                    {Math.min(
                        currentPage * productsPerPage,
                        totalProducts
                    )}{' '}
                    of {totalProducts} sneakers
                </p>
              </>
            ) : (
              <div className="flex min-h-screen items-center justify-center rounded-2xl border border-dashed border-gray-300">
                <p className="text-gray-500">
                  No products available.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Shop
