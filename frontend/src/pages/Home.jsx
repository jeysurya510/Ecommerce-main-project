import React, { useState, useEffect } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'
import './App.css';
import freeShopping from '../Images/free.gif';
import esayReturns from '../Images/return-of-investment.gif';
import securePayment from '../Images/credit-card.gif';
import customerSupport from '../Images/phone.gif';
import qualityGuarantee from '../Images/premium-quality.gif';
import ca from '../Images/ts.png';
import black from '../Images/black.png';
import girl from '../Images/girl.png';
import { FaShoppingCart } from "react-icons/fa";
import star from '../Images/star.png';
import { HiOutlineShoppingBag } from "react-icons/hi2";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeaturedProducts()
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/products?limit=6`)
      setFeaturedProducts(response.data.products.filter(p => p.featured))
    } catch (error) {
      console.error('Error fetching featured products:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <>

       <div className='home-conatiner'>

            <div className='hero-container'>

                <div className='hero-text'>
                    <p>Trade-in-Offer</p>
                    <h1>Discover the best products at unbeatable prices</h1>
                    <h3>Welcome to Our Store</h3>
                    <h4>Save more with cupons & up to  save 70% off</h4>
                    <button className='shop-now-btn'>  <a href="/products">
          View All Products
        </a></button>
                </div>

                <div className='hero-image'>
                    <img className='men-img' src='https://cdn.shopify.com/s/files/1/0266/6276/4597/files/casual_tshirts_for_men_by_wes_c_bdcf7c5f-5a77-4312-a49c-cb235ea14ef1.jpg?v=1649333556' alt='Hero' /> 
                </div>
            </div>
        </div>   



        <div className='our-products-container'>
           <div className='our-products-box'>
             <div  className='our-products-box-div'>
              <img src={freeShopping} alt='online-shopping'/>
              <h3>Online Shopping</h3>
             </div>

             <div className='our-products-box-div'>
              <img src={esayReturns} alt='Free Shipping'/>
              <h3>Easy Returns</h3>
             </div>

             <div className='our-products-box-div'>
              <img src={securePayment} alt='Secure Payment'/>
              <h3>Secure Payment</h3>
             </div>

             <div className='our-products-box-div'>
              <img src={customerSupport} alt='Customer Support'/>
              <h3>24/7 Customer Support</h3>
             </div>

             <div className='our-products-box-div'>
              <img src={qualityGuarantee} alt='Quality Guarantee'/>
              <h3>Quality Guarantee</h3>
             </div>
           </div>
        </div>

      <section className='future-products-container'>
        <p className='future-pro-p'>Summer Collection New Morden Design</p>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>
          Featured Products
        </h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

        <div className='black-shirts-container'>
          <img src={black} alt="shirt" className="shirt-image" />
          <div className="content">
            <h1>MEN</h1>
            <button>SHOP NOW</button>
          </div>
        </div>

        <div className="women-shirts-container">
          <div className="content-women">
            <h1>WOMEN</h1>
            <button>SHOP NOW</button>
          </div>
          <img src={girl} alt="shirt" className="shirt-image" />
        </div>

        <div style={{ textAlign: 'center', margin: '3rem 0' }}>

      </div>

        </>
               



  )
}

export default Home