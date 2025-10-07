import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../contexts/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    category: 'electronics',
    stock: '',
    featured: false
  })

  useEffect(() => {
    if (user && user.role === 'admin') {
      if (activeTab === 'products') {
        fetchProducts()
      } else if (activeTab === 'orders') {
        fetchOrders()
      }
    }
  }, [activeTab, user])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/products?limit=100`)
      setProducts(response.data.products)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/orders/admin/all`)
      setOrders(response.data)
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateProduct = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/products`, newProduct)
      setProducts([response.data, ...products])
      setNewProduct({
        name: '',
        description: '',
        price: '',
        image: '',
        category: 'electronics',
        stock: '',
        featured: false
      })
      alert('Product created successfully!')
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to create product')
    }
  }

  const handleUpdateProduct = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/products/${editingProduct._id}`, editingProduct)
      setProducts(products.map(p => p._id === editingProduct._id ? response.data : p))
      setEditingProduct(null)
      alert('Product updated successfully!')
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update product')
    }
  }

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/products/${productId}`)
        setProducts(products.filter(p => p._id !== productId))
        alert('Product deleted successfully!')
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to delete product')
      }
    }
  }

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/orders/${orderId}/status`, { status })
      setOrders(orders.map(o => o._id === orderId ? response.data : o))
      alert('Order status updated successfully!')
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update order status')
    }
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', margin: '3rem 0' }}>
          <h2>Access Denied</h2>
          <p>You need admin privileges to access this page</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="dashboard">
        <div className="sidebar">
          <h3>Admin Dashboard</h3>
          <ul className="sidebar-menu">
            <li>
              <a 
                href="#" 
                onClick={() => setActiveTab('products')}
                className={activeTab === 'products' ? 'active' : ''}
              >
                Products
              </a>
            </li>
            <li>
              <a 
                href="#" 
                onClick={() => setActiveTab('orders')}
                className={activeTab === 'orders' ? 'active' : ''}
              >
                Orders
              </a>
            </li>
          </ul>
        </div>

        <div className="main-content">
          {activeTab === 'products' && (
            <div>
              <h2>Product Management</h2>
              
              <div style={{ marginBottom: '2rem' }}>
                <h3>Add New Product</h3>
                <form onSubmit={handleCreateProduct} style={{ display: 'grid', gap: '1rem', maxWidth: '600px' }}>
                  <input
                    type="text"
                    placeholder="Product Name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    required
                  />
                  <textarea
                    placeholder="Product Description"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                    required
                  />
                  <input
                    type="number"
                    placeholder="Price"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                    required
                  />
                  <input
                    type="url"
                    placeholder="Image URL"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                    required
                  />
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  >
                    <option value="electronics">Electronics</option>
                    <option value="clothing">Clothing</option>
                    <option value="books">Books</option>
                    <option value="home">Home</option>
                    <option value="sports">Sports</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Stock"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                    required
                  />
                  <label>
                    <input
                      type="checkbox"
                      checked={newProduct.featured}
                      onChange={(e) => setNewProduct({...newProduct, featured: e.target.checked})}
                    />
                    Featured Product
                  </label>
                  <button type="submit" className="btn btn-primary">Add Product</button>
                </form>
              </div>

              {loading ? (
                <div className="loading">Loading products...</div>
              ) : (
                <div>
                  <h3>Existing Products</h3>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Featured</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(product => (
                        <tr key={product._id}>
                          <td>{product.name}</td>
                          <td>{product.category}</td>
                          <td>${product.price}</td>
                          <td>{product.stock}</td>
                          <td>{product.featured ? 'Yes' : 'No'}</td>
                          <td>
                            <button
                              onClick={() => setEditingProduct(product)}
                              className="btn btn-secondary"
                              style={{ marginRight: '0.5rem' }}
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product._id)}
                              className="btn btn-danger"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {editingProduct && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', maxWidth: '500px', width: '100%' }}>
                    <h3>Edit Product</h3>
                    <form onSubmit={handleUpdateProduct} style={{ display: 'grid', gap: '1rem' }}>
                      <input
                        type="text"
                        placeholder="Product Name"
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                        required
                      />
                      <textarea
                        placeholder="Product Description"
                        value={editingProduct.description}
                        onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                        required
                      />
                      <input
                        type="number"
                        placeholder="Price"
                        value={editingProduct.price}
                        onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                        required
                      />
                      <input
                        type="url"
                        placeholder="Image URL"
                        value={editingProduct.image}
                        onChange={(e) => setEditingProduct({...editingProduct, image: e.target.value})}
                        required
                      />
                      <select
                        value={editingProduct.category}
                        onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                      >
                        <option value="electronics">Electronics</option>
                        <option value="clothing">Clothing</option>
                        <option value="books">Books</option>
                        <option value="home">Home</option>
                        <option value="sports">Sports</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Stock"
                        value={editingProduct.stock}
                        onChange={(e) => setEditingProduct({...editingProduct, stock: e.target.value})}
                        required
                      />
                      <label>
                        <input
                          type="checkbox"
                          checked={editingProduct.featured}
                          onChange={(e) => setEditingProduct({...editingProduct, featured: e.target.checked})}
                        />
                        Featured Product
                      </label>
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <button type="submit" className="btn btn-primary">Update Product</button>
                        <button type="button" onClick={() => setEditingProduct(null)} className="btn btn-secondary">Cancel</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h2>Order Management</h2>
              
              {loading ? (
                <div className="loading">Loading orders...</div>
              ) : (
                <div>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order._id}>
                          <td>#{order._id.slice(-8)}</td>
                          <td>{order.user.name}</td>
                          <td>${order.totalAmount.toFixed(2)}</td>
                          <td>
                            <select
                              value={order.status}
                              onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                            >
                              <option value="pending">Pending</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td>
                            <button
                              onClick={() => alert(`Items: ${order.items.map(item => `${item.product.name} (${item.quantity})`).join(', ')}`)}
                              className="btn btn-secondary"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard