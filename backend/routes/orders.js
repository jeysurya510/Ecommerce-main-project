import express from 'express';
import { body } from 'express-validator';
import {
  createOrder,
  getOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus
} from '../controllers/orderController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Create order
router.post('/', authenticate, [
  body('shippingAddress.street').notEmpty().withMessage('Street address is required'),
  body('shippingAddress.city').notEmpty().withMessage('City is required'),
  body('shippingAddress.state').notEmpty().withMessage('State is required'),
  body('shippingAddress.zipCode').notEmpty().withMessage('Zip code is required'),
  body('shippingAddress.country').notEmpty().withMessage('Country is required')
], createOrder);

// Get user orders
router.get('/', authenticate, getOrders);

// Get single order
router.get('/:id', authenticate, getOrder);

// Get all orders (admin only)
router.get('/admin/all', authenticate, authorize('admin'), getAllOrders);

// Update order status (admin only)
router.put('/:id/status', authenticate, authorize('admin'), [
  body('status').isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Invalid status')
], updateOrderStatus);

export default router;