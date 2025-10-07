import React, { useState } from 'react'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = async () => {
    if (!user) {
      alert('Please login to add items to cart')
      return
    }

    setIsAdding(true)
    const result = await addToCart(product._id)
    if (result.success) {
      alert('Item added to cart!')
    } else {
      alert(result.error)
    }
    setIsAdding(false)
  }

  return (
    <div className="product-card">
      <img 
        src={product.image} 
        alt={product.name} 
        className="product-image"
      />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price">${product.price}</div>
        <div className="product-actions">
          <button 
            onClick={handleAddToCart}
            disabled={isAdding || product.stock === 0}
            className="btn btn-primary"
          >
            {isAdding ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard