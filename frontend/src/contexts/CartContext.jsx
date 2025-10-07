import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from './AuthContext'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], totalAmount: 0 })
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      fetchCart()
    } else {
      setCart({ items: [], totalAmount: 0 })
    }
  }, [user])

  const fetchCart = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/cart`)
      setCart(response.data)
    } catch (error) {
      console.error('Error fetching cart:', error)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async (productId, quantity = 1) => {
    if (!user) {
      alert('Please login to add items to cart')
      return
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/cart/add`, {
        productId,
        quantity
      })
      setCart(response.data)
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to add to cart' 
      }
    }
  }

  const updateCartItem = async (productId, quantity) => {
    try {
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/cart/update`, {
        productId,
        quantity
      })
      setCart(response.data)
    } catch (error) {
      console.error('Error updating cart item:', error)
    }
  }

  const removeFromCart = async (productId) => {
    try {
      const response = await axios.delete(`${import.meta.env.VITE_API_URL}/cart/remove/${productId}`)
      setCart(response.data)
    } catch (error) {
      console.error('Error removing from cart:', error)
    }
  }

  const clearCart = () => {
    setCart({ items: [], totalAmount: 0 })
  }

  const value = {
    cart,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    fetchCart
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}