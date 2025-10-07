import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import axios from 'axios'

const Cart = () => {
  const { cart, updateCartItem, removeFromCart } = useCart()
  const [isOrdering, setIsOrdering] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  })
  const navigate = useNavigate()

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId)
    } else {
      updateCartItem(productId, newQuantity)
    }
  }

  const handleAddressChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    })
  }

  const handleCheckout = async (e) => {
    e.preventDefault()
    setIsOrdering(true)

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/orders`, {
        shippingAddress
      })
      
      alert('Order placed successfully!')
      navigate('/orders')
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to place order')
    } finally {
      setIsOrdering(false)
    }
  }

  if (cart.items.length === 0) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', margin: '3rem 0' }}>
          <h2>Your cart is empty</h2>
          <p>Add some products to your cart to see them here</p>
          <a href="/products" className="btn btn-primary">
            Continue Shopping
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 style={{ margin: '2rem 0' }}>Your Cart</h1>
      
      {!showCheckout ? (
        <>
          <div>
            {cart.items.map(item => (
              <div key={item.product._id} className="cart-item">
                <img 
                  src={item.product.image} 
                  alt={item.product.name} 
                  className="cart-item-image"
                />
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.product.name}</h3>
                  <p className="cart-item-price">${item.product.price}</p>
                </div>
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.product._id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span style={{ margin: '0 1rem' }}>{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.product._id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.product._id)}
                  className="btn btn-danger"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: '2rem', padding: '1rem', background: 'white', borderRadius: '8px' }}>
            <h3>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
              <span>Total Items: {cart.items.length}</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                Total: ${cart.totalAmount.toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => setShowCheckout(true)}
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '1rem' }}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      ) : (
        <div className="form-container">
          <h2>Checkout</h2>
          <form onSubmit={handleCheckout}>
            <div className="form-group">
              <label htmlFor="street">Street Address</label>
              <input
                type="text"
                id="street"
                name="street"
                value={shippingAddress.street}
                onChange={handleAddressChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                name="city"
                value={shippingAddress.city}
                onChange={handleAddressChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="state">State</label>
              <input
                type="text"
                id="state"
                name="state"
                value={shippingAddress.state}
                onChange={handleAddressChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="zipCode">Zip Code</label>
              <input
                type="text"
                id="zipCode"
                name="zipCode"
                value={shippingAddress.zipCode}
                onChange={handleAddressChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="country">Country</label>
              <input
                type="text"
                id="country"
                name="country"
                value={shippingAddress.country}
                onChange={handleAddressChange}
                required
              />
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <h3>Order Total: ${cart.totalAmount.toFixed(2)}</h3>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                type="button"
                onClick={() => setShowCheckout(false)}
                className="btn btn-secondary"
              >
                Back to Cart
              </button>
              <button
                type="submit"
                disabled={isOrdering}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                {isOrdering ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default Cart