import { useEffect, useMemo, useState } from "react"
import {
  Search,
  Sun,
  Moon,
  LayoutGrid,
  Table as TableIcon,
  Mail,
  Github,
  Linkedin,
  Globe,
  Plus,
  X
} from "lucide-react"
import "./ProductNexus.css"

const categories = ["Electronics", "Clothing", "Books", "Home & Garden", "Sports", "Toys", "Food", "Beauty"]

const mockProducts = [
  { id: 1, name: "Wireless Headphones", price: 2999, category: "Electronics", stock: 45, description: "Premium noise-cancelling headphones" },
  { id: 2, name: "Smart Watch", price: 15999, category: "Electronics", stock: 32, description: "Fitness tracking smartwatch" },
  { id: 3, name: "Laptop Stand", price: 1299, category: "Electronics", stock: 78, description: "Adjustable aluminum laptop stand" },
  { id: 4, name: "Cotton T-Shirt", price: 599, category: "Clothing", stock: 120, description: "Comfortable cotton t-shirt" },
  { id: 5, name: "Denim Jeans", price: 2499, category: "Clothing", stock: 65, description: "Classic fit denim jeans" },
  { id: 6, name: "Running Shoes", price: 4999, category: "Sports", stock: 88, description: "Lightweight running shoes" },
  { id: 7, name: "Novel Collection", price: 899, category: "Books", stock: 156, description: "Bestselling novel collection" },
  { id: 8, name: "Coffee Maker", price: 3499, category: "Home & Garden", stock: 42, description: "Programmable coffee maker" },
  { id: 9, name: "Yoga Mat", price: 799, category: "Sports", stock: 91, description: "Non-slip yoga mat" },
  { id: 10, name: "Action Figure", price: 1299, category: "Toys", stock: 67, description: "Collectible action figure" },
  { id: 11, name: "Face Cream", price: 1499, category: "Beauty", stock: 54, description: "Moisturizing face cream" },
  { id: 12, name: "Organic Honey", price: 699, category: "Food", stock: 103, description: "Pure organic honey" },
  { id: 13, name: "Bluetooth Speaker", price: 1999, category: "Electronics", stock: 58, description: "Portable Bluetooth speaker" },
  { id: 14, name: "Winter Jacket", price: 3999, category: "Clothing", stock: 39, description: "Warm winter jacket" },
  { id: 15, name: "Cookbook", price: 599, category: "Books", stock: 124, description: "Gourmet cookbook" },
  { id: 16, name: "Plant Pot", price: 399, category: "Home & Garden", stock: 200, description: "Ceramic plant pot" },
  { id: 17, name: "Basketball", price: 1299, category: "Sports", stock: 76, description: "Official size basketball" },
  { id: 18, name: "Board Game", price: 1799, category: "Toys", stock: 48, description: "Strategy board game" },
  { id: 19, name: "Lipstick", price: 899, category: "Beauty", stock: 82, description: "Long-lasting lipstick" },
  { id: 20, name: "Chocolate Box", price: 499, category: "Food", stock: 145, description: "Premium chocolate assortment" },
  { id: 21, name: "Phone Case", price: 499, category: "Electronics", stock: 167, description: "Protective phone case" },
  { id: 22, name: "Summer Dress", price: 1899, category: "Clothing", stock: 73, description: "Floral summer dress" },
  { id: 23, name: "Mystery Novel", price: 449, category: "Books", stock: 98, description: "Bestselling mystery novel" },
  { id: 24, name: "Garden Tools", price: 2499, category: "Home & Garden", stock: 56, description: "Complete garden tool set" },
  { id: 25, name: "Tennis Racket", price: 3499, category: "Sports", stock: 34, description: "Professional tennis racket" },
  { id: 26, name: "Puzzle Set", price: 599, category: "Toys", stock: 112, description: "1000 piece puzzle" },
  { id: 27, name: "Perfume", price: 2999, category: "Beauty", stock: 61, description: "Luxury fragrance" },
  { id: 28, name: "Tea Collection", price: 799, category: "Food", stock: 89, description: "Premium tea assortment" },
  { id: 29, name: "USB Cable", price: 299, category: "Electronics", stock: 234, description: "Fast charging USB cable" },
  { id: 30, name: "Leather Belt", price: 1299, category: "Clothing", stock: 47, description: "Genuine leather belt" },
  { id: 31, name: "Biography", price: 699, category: "Books", stock: 85, description: "Inspiring biography" },
  { id: 32, name: "Wall Clock", price: 1499, category: "Home & Garden", stock: 52, description: "Modern wall clock" },
  { id: 33, name: "Dumbbells", price: 2999, category: "Sports", stock: 41, description: "Adjustable dumbbell set" },
  { id: 34, name: "RC Car", price: 2499, category: "Toys", stock: 63, description: "Remote control car" },
  { id: 35, name: "Sunscreen", price: 599, category: "Beauty", stock: 127, description: "SPF 50 sunscreen" },
  { id: 36, name: "Snack Pack", price: 299, category: "Food", stock: 198, description: "Variety snack pack" },
  { id: 37, name: "Mouse Pad", price: 199, category: "Electronics", stock: 256, description: "Gaming mouse pad" },
  { id: 38, name: "Sunglasses", price: 1999, category: "Clothing", stock: 71, description: "UV protection sunglasses" },
  { id: 39, name: "Dictionary", price: 899, category: "Books", stock: 93, description: "Comprehensive dictionary" },
  { id: 40, name: "Cushion Cover", price: 499, category: "Home & Garden", stock: 108, description: "Decorative cushion cover" },
  { id: 41, name: "Jump Rope", price: 399, category: "Sports", stock: 142, description: "Adjustable jump rope" },
  { id: 42, name: "Building Blocks", price: 1299, category: "Toys", stock: 79, description: "Educational building blocks" },
  { id: 43, name: "Wireless Headphones", price: 3099, category: "Electronics", stock: 41, description: "Premium noise-cancelling headphones" },
{ id: 44, name: "Smart Watch", price: 16299, category: "Electronics", stock: 28, description: "Fitness tracking smartwatch" },
{ id: 45, name: "Laptop Stand", price: 1199, category: "Electronics", stock: 82, description: "Adjustable aluminum laptop stand" },
{ id: 46, name: "Cotton T-Shirt", price: 649, category: "Clothing", stock: 115, description: "Comfortable cotton t-shirt" },
{ id: 47, name: "Denim Jeans", price: 2599, category: "Clothing", stock: 61, description: "Classic fit denim jeans" },
{ id: 48, name: "Running Shoes", price: 4799, category: "Sports", stock: 92, description: "Lightweight running shoes" },
{ id: 49, name: "Novel Collection", price: 949, category: "Books", stock: 149, description: "Bestselling novel collection" },
{ id: 50, name: "Coffee Maker", price: 3599, category: "Home & Garden", stock: 38, description: "Programmable coffee maker" },
{ id: 51, name: "Yoga Mat", price: 749, category: "Sports", stock: 97, description: "Non-slip yoga mat" },
{ id: 52, name: "Action Figure", price: 1399, category: "Toys", stock: 64, description: "Collectible action figure" },
{ id: 53, name: "Face Cream", price: 1599, category: "Beauty", stock: 51, description: "Moisturizing face cream" },
{ id: 54, name: "Organic Honey", price: 749, category: "Food", stock: 96, description: "Pure organic honey" },
{ id: 55, name: "Bluetooth Speaker", price: 2099, category: "Electronics", stock: 55, description: "Portable Bluetooth speaker" },
{ id: 56, name: "Winter Jacket", price: 4199, category: "Clothing", stock: 35, description: "Warm winter jacket" },
{ id: 57, name: "Cookbook", price: 649, category: "Books", stock: 118, description: "Gourmet cookbook" },
{ id: 58, name: "Plant Pot", price: 449, category: "Home & Garden", stock: 192, description: "Ceramic plant pot" },
{ id: 59, name: "Basketball", price: 1399, category: "Sports", stock: 71, description: "Official size basketball" },
{ id: 60, name: "Board Game", price: 1899, category: "Toys", stock: 44, description: "Strategy board game" },
{ id: 61, name: "Lipstick", price: 949, category: "Beauty", stock: 78, description: "Long-lasting lipstick" },
{ id: 62, name: "Chocolate Box", price: 549, category: "Food", stock: 139, description: "Premium chocolate assortment" },
{ id: 63, name: "Phone Case", price: 549, category: "Electronics", stock: 159, description: "Protective phone case" },
{ id: 64, name: "Summer Dress", price: 1999, category: "Clothing", stock: 69, description: "Floral summer dress" },
{ id: 65, name: "Mystery Novel", price: 499, category: "Books", stock: 94, description: "Bestselling mystery novel" },
{ id: 66, name: "Garden Tools", price: 2699, category: "Home & Garden", stock: 53, description: "Complete garden tool set" },
{ id: 67, name: "Tennis Racket", price: 3699, category: "Sports", stock: 31, description: "Professional tennis racket" },
{ id: 68, name: "Puzzle Set", price: 649, category: "Toys", stock: 108, description: "1000 piece puzzle" },
{ id: 69, name: "Perfume", price: 3199, category: "Beauty", stock: 57, description: "Luxury fragrance" },
{ id: 70, name: "Tea Collection", price: 849, category: "Food", stock: 84, description: "Premium tea assortment" },
{ id: 71, name: "USB Cable", price: 349, category: "Electronics", stock: 221, description: "Fast charging USB cable" },
{ id: 72, name: "Leather Belt", price: 1399, category: "Clothing", stock: 43, description: "Genuine leather belt" },
{ id: 73, name: "Biography", price: 749, category: "Books", stock: 79, description: "Inspiring biography" },
{ id: 74, name: "Wall Clock", price: 1599, category: "Home & Garden", stock: 49, description: "Modern wall clock" },
{ id: 75, name: "Dumbbells", price: 3199, category: "Sports", stock: 37, description: "Adjustable dumbbell set" },
{ id: 76, name: "RC Car", price: 2699, category: "Toys", stock: 59, description: "Remote control car" },
{ id: 77, name: "Sunscreen", price: 649, category: "Beauty", stock: 121, description: "SPF 50 sunscreen" },
{ id: 78, name: "Snack Pack", price: 349, category: "Food", stock: 186, description: "Variety snack pack" },
{ id: 79, name: "Mouse Pad", price: 249, category: "Electronics", stock: 243, description: "Gaming mouse pad" },
{ id: 80, name: "Sunglasses", price: 2099, category: "Clothing", stock: 68, description: "UV protection sunglasses" },
{ id: 81, name: "Dictionary", price: 949, category: "Books", stock: 88, description: "Comprehensive dictionary" },
{ id: 82, name: "Cushion Cover", price: 549, category: "Home & Garden", stock: 101, description: "Decorative cushion cover" },
{ id: 83, name: "Jump Rope", price: 449, category: "Sports", stock: 136, description: "Adjustable jump rope" },
{ id: 84, name: "Building Blocks", price: 1399, category: "Toys", stock: 75, description: "Educational building blocks" }

]

export default function ProductNexus() {
  const [theme, setTheme] = useState("dark")
  const [view, setView] = useState("table")
  const [query, setQuery] = useState("")
  const [debouncedQuery, setDebouncedQuery] = useState("")
  const [products, setProducts] = useState(mockProducts)
  const [page, setPage] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [formErrors, setFormErrors] = useState({})
  const [searchExpanded, setSearchExpanded] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 500)
    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    setPage(1)
  }, [debouncedQuery, view])

  const filtered = useMemo(() => {
    if (!debouncedQuery.trim()) return products
    return products.filter(p =>
      p.name.toLowerCase().includes(debouncedQuery.toLowerCase())
    )
  }, [debouncedQuery, products])

  const perPage = 6
  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  const validateForm = (data) => {
    const errors = {}
    if (!data.name || !data.name.trim()) errors.name = "Name is required"
    if (!data.price || isNaN(data.price) || parseFloat(data.price) <= 0) {
      errors.price = "Valid price is required"
    }
    if (!data.category || !data.category.trim()) errors.category = "Category is required"
    if (data.stock && (isNaN(data.stock) || parseInt(data.stock) < 0)) {
      errors.stock = "Stock must be a valid number"
    }
    return errors
  }

  const handleSave = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const payload = {
      name: data.get("name"),
      price: data.get("price"),
      category: data.get("category"),
      stock: data.get("stock") || 0,
      description: data.get("description") || ""
    }

    const errors = validateForm(payload)
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    setFormErrors({})

    if (editing) {
      setProducts(p =>
        p.map(i => i.id === editing.id ? { ...i, ...payload, price: parseFloat(payload.price), stock: parseInt(payload.stock) } : i)
      )
    } else {
      setProducts(p => [...p, { ...payload, id: Date.now(), price: parseFloat(payload.price), stock: parseInt(payload.stock) }])
    }
    setShowForm(false)
    setEditing(null)
  }

  const handleEdit = (product) => {
    setEditing(product)
    setShowForm(true)
    setFormErrors({})
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditing(null)
    setFormErrors({})
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="app-title">Product Nexus</h1>
        <div className="header-controls">
          <div 
            className={`search-container ${searchExpanded ? "expanded" : ""}`}
            onMouseEnter={() => setSearchExpanded(true)}
            onMouseLeave={() => !query && setSearchExpanded(false)}
          >
            <div className="search-icon-wrapper">
              <Search className="search-icon" />
            </div>
            <input
              className="search-input"
              placeholder="Search products..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setSearchExpanded(true)
              }}
              onFocus={() => setSearchExpanded(true)}
            />
          </div>

          <button 
            className="view-toggle-button"
            onClick={() => setView(view === "table" ? "grid" : "table")}
          >
            {view === "table" ? (
              <>
                <LayoutGrid className="icon" />
                <span>Grid</span>
              </>
            ) : (
              <>
                <TableIcon className="icon" />
                <span>Table</span>
              </>
            )}
          </button>

          <button 
            className="icon-button theme-toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            title="Toggle theme"
          >
            <Sun className={`icon sun-icon ${theme === "dark" ? "visible" : "hidden"}`} />
            <Moon className={`icon moon-icon ${theme === "light" ? "visible" : "hidden"}`} />
          </button>

          <button 
            className="add-product-button"
            onClick={() => {
              setEditing(null)
              setShowForm(true)
              setFormErrors({})
            }}
          >
            <Plus className="icon" />
            <span>Add Product</span>
          </button>
        </div>
      </header>

      <main className="main-content">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No products found</p>
          </div>
        ) : (
          <>
            {view === "table" ? (
              <div className="table-wrapper">
                <table className="product-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Category</th>
                      <th>Stock</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((p, idx) => (
                      <tr 
                        key={p.id} 
                        className="table-row"
                        onClick={() => handleEdit(p)}
                        style={{ animationDelay: `${idx * 0.05}s` }}
                      >
                        <td>{p.name}</td>
                        <td>₹{p.price.toLocaleString()}</td>
                        <td>{p.category}</td>
                        <td>{p.stock}</td>
                        <td className="description-cell">{p.description || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid-view">
                {paginated.map((p, idx) => (
                  <div
                    key={p.id}
                    className="product-card"
                    onClick={() => handleEdit(p)}
                    style={{ animationDelay: `${idx * 0.05}s` }}
                  >
                    <h3 className="card-name">{p.name}</h3>
                    <p className="card-price">₹{p.price.toLocaleString()}</p>
                    <span className="card-category">{p.category}</span>
                    <p className="card-stock">Stock: {p.stock}</p>
                    {p.description && <p className="card-description">{p.description}</p>}
                  </div>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="pagination">
                <button 
                  className="pagination-button"
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </button>
                <div className="pagination-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      className={`pagination-number ${page === num ? "active" : ""}`}
                      onClick={() => setPage(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                <button 
                  className="pagination-button"
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {showForm && (
        <div className="modal-overlay" onClick={handleCloseForm}>
          <form 
            className="product-form"
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="form-header">
              <h2>{editing ? "Edit Product" : "Add Product"}</h2>
              <button type="button" className="close-button" onClick={handleCloseForm}>
              X
              </button>
            </div>

            <div className="form-group">
              <label htmlFor="name">Name <span className="required">*</span></label>
              <input
                id="name"
                name="name"
                type="text"
                defaultValue={editing?.name || ""}
                placeholder="Product name"
                className={formErrors.name ? "error" : ""}
              />
              {formErrors.name && <span className="error-message">{formErrors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="price">Price <span className="required">*</span></label>
              <input
                id="price"
                name="price"
                type="number"
                step="0.01"
                defaultValue={editing?.price || ""}
                placeholder="0.00"
                className={formErrors.price ? "error" : ""}
              />
              {formErrors.price && <span className="error-message">{formErrors.price}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="category">Category <span className="required">*</span></label>
              <select
                id="category"
                name="category"
                defaultValue={editing?.category || ""}
                className={formErrors.category ? "error" : ""}
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {formErrors.category && <span className="error-message">{formErrors.category}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="stock">Stock</label>
              <input
                id="stock"
                name="stock"
                type="number"
                defaultValue={editing?.stock || ""}
                placeholder="0"
                className={formErrors.stock ? "error" : ""}
              />
              {formErrors.stock && <span className="error-message">{formErrors.stock}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                rows="3"
                defaultValue={editing?.description || ""}
                placeholder="Product description (optional)"
              />
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-button" onClick={handleCloseForm}>
                Cancel
              </button>
              <button type="submit" className="submit-button">
                {editing ? "Update" : "Add"} Product
              </button>
            </div>
          </form>
        </div>
      )}

      <footer className="footer">
        <p className="footer-text">built by Laksh Nijhawan</p>
        <div className="footer-links">
          <a 
            href="mailto:lakshnijhawan.work@gmail.com"
            className="footer-link"
            title="Email"
          >
            <Mail className="footer-icon" />
          </a>
          <a 
            href="https://laksh-nijhawan.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            title="Portfolio"
          >
            <Globe className="footer-icon" />
          </a>
          <a 
            href="https://github.com/laksh2005"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            title="GitHub"
          >
            <Github className="footer-icon" />
          </a>
          <a 
            href="https://www.linkedin.com/in/laksh-nijhawan-576888280/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            title="LinkedIn"
          >
            <Linkedin className="footer-icon" />
          </a>
        </div>
      </footer>
    </div>
  )
}
