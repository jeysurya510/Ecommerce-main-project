import express from 'express';
import { body } from 'express-validator';
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all products
router.get('/', getProducts);

// Get single product
router.get('/:id', getProduct);

// Create product (admin only)
router.post('/', authenticate, authorize('admin'), [
  body('name').notEmpty().withMessage('Name is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('image').notEmpty().withMessage('Image is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('stock').isNumeric().withMessage('Stock must be a number')
], createProduct);

// Update product (admin only)
router.put('/:id', authenticate, authorize('admin'), [
  body('name').optional().notEmpty().withMessage('Name cannot be empty'),
  body('description').optional().notEmpty().withMessage('Description cannot be empty'),
  body('price').optional().isNumeric().withMessage('Price must be a number'),
  body('image').optional().notEmpty().withMessage('Image cannot be empty'),
  body('category').optional().notEmpty().withMessage('Category cannot be empty'),
  body('stock').optional().isNumeric().withMessage('Stock must be a number')
], updateProduct);

// Delete product (admin only)
router.delete('/:id', authenticate, authorize('admin'), deleteProduct);

export default router;