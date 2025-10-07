import express from 'express';
import { body } from 'express-validator';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart
} from '../controllers/cartController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get cart
router.get('/', authenticate, getCart);

// Add to cart
router.post('/add', authenticate, [
  body('productId').notEmpty().withMessage('Product ID is required'),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1')
], addToCart);

// Update cart item
router.put('/update', authenticate, [
  body('productId').notEmpty().withMessage('Product ID is required'),
  body('quantity').isInt({ min: 0 }).withMessage('Quantity must be 0 or greater')
], updateCartItem);

// Remove from cart
router.delete('/remove/:productId', authenticate, removeFromCart);

export default router;