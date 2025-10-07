# E-Commerce Full-Stack Application

A complete e-commerce solution built with React.js frontend and Node.js/Express backend with MongoDB database.

## Features

### Customer Features
- User registration and login
- Browse products with search and filtering
- Add items to shopping cart
- Place orders with shipping information
- View order history
- Responsive design for all devices

### Admin Features
- Admin dashboard for product management
- Add, edit, and delete products
- Order management with status updates
- User role management

### Technical Features
- JWT authentication
- RESTful API design
- MongoDB with Mongoose ODM
- React Context for state management
- Responsive design with CSS Grid and Flexbox
- Input validation and error handling
- Pagination for product listings
- Image optimization and lazy loading

## Tech Stack

### Frontend
- React.js 18
- React Router DOM
- Axios for API calls
- Context API for state management
- Responsive CSS with modern design

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation
- CORS for cross-origin requests

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm run install-deps
   ```

3. Set up environment variables:
   - Backend: Update `backend/.env` with your MongoDB connection string
   - Frontend: Update `frontend/.env` with your API URL

4. Seed the database with sample data:
   ```bash
   cd backend
   node scripts/seedData.js
   ```

5. Start the development servers:
   ```bash
   npm run dev
   ```

## Demo Accounts

After seeding the database, you can use these demo accounts:

- **Admin**: admin@example.com / admin123
- **Customer**: customer@example.com / customer123

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Products
- `GET /api/products` - Get all products (with pagination, search, filter)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/remove/:productId` - Remove item from cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `GET /api/orders/admin/all` - Get all orders (admin only)
- `PUT /api/orders/:id/status` - Update order status (admin only)

## Project Structure

```
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── scripts/
│   │   └── seedData.js
│   ├── .env
│   ├── app.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── contexts/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Orders.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   └── index.html
└── README.md
```

## Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Input validation and sanitization
- Role-based access control
- Protected routes on both frontend and backend
- CORS configuration
- Environment variable protection

## Future Enhancements

- Payment integration (Stripe/PayPal)
- Email notifications
- Product reviews and ratings
- Inventory management
- Analytics dashboard
- Multi-language support
- Advanced search with filters
- Wishlist functionality
- Order tracking
- Customer support chat

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.