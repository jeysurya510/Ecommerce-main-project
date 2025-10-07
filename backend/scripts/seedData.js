import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import User from '../models/User.js';
import connectDB from '../config/db.js';

dotenv.config();

const sampleProducts = [
  {
    name: "iPhone 14 Pro",
    description: "Latest Apple iPhone with pro camera system and dynamic island",
    price: 999.99,
    image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg",
    category: "electronics",
    stock: 50,
    featured: true
  },
  {
    name: "Samsung Galaxy S23",
    description: "Powerful Android smartphone with amazing camera quality",
    price: 849.99,
    image: "https://images.pexels.com/photos/1164985/pexels-photo-1164985.jpeg",
    category: "electronics",
    stock: 35,
    featured: true
  },
  {
    name: "MacBook Pro M2",
    description: "Revolutionary laptop with M2 chip for professionals",
    price: 1299.99,
    image: "https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg",
    category: "electronics",
    stock: 25,
    featured: true
  },
  {
    name: "Nike Air Max 270",
    description: "Comfortable running shoes with air cushioning",
    price: 130.00,
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    category: "clothing",
    stock: 100,
    featured: false
  },
  {
    name: "Levi's 501 Jeans",
    description: "Classic straight-fit jeans in premium denim",
    price: 89.99,
    image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg",
    category: "clothing",
    stock: 75,
    featured: false
  },
  {
    name: "The Great Gatsby",
    description: "Classic American novel by F. Scott Fitzgerald",
    price: 12.99,
    image: "https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg",
    category: "books",
    stock: 200,
    featured: false
  },
  {
    name: "JavaScript: The Good Parts",
    description: "Essential guide to JavaScript programming",
    price: 29.99,
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
    category: "books",
    stock: 150,
    featured: false
  },
  {
    name: "Coffee Maker Pro",
    description: "Professional coffee maker with programmable settings",
    price: 199.99,
    image: "https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg",
    category: "home",
    stock: 45,
    featured: true
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip yoga mat for all types of exercise",
    price: 39.99,
    image: "https://images.pexels.com/photos/4327025/pexels-photo-4327025.jpeg",
    category: "sports",
    stock: 80,
    featured: false
  },
  {
    name: "Bluetooth Headphones",
    description: "Wireless headphones with noise cancellation",
    price: 149.99,
    image: "https://images.pexels.com/photos/3945667/pexels-photo-3945667.jpeg",
    category: "electronics",
    stock: 60,
    featured: true
  }
];

const seedData = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    
    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });
    await adminUser.save();
    
    // Create sample customer
    const customerUser = new User({
      name: 'John Doe',
      email: 'customer@example.com',
      password: 'customer123',
      role: 'customer'
    });
    await customerUser.save();
    
    // Create products
    await Product.insertMany(sampleProducts);
    
    console.log('Sample data inserted successfully!');
    console.log('Admin login: admin@example.com / admin123');
    console.log('Customer login: customer@example.com / customer123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();