import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/orders`);
      setOrders(response.data || []);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading" style={{ textAlign: 'center', marginTop: '3rem' }}>
        Loading orders...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', marginTop: '3rem', color: 'red' }}>
        {error}
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', margin: '3rem 0' }}>
        <h2>No orders yet</h2>
        <p>Start shopping to see your orders here</p>
        <a href="/products" className="btn btn-primary" style={{ padding: '10px 20px', backgroundColor: '#e90f0f', color: '#fff', borderRadius: '5px', textDecoration: 'none' }}>
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Your Orders</h1>

      {orders.map((order) => (
        <div
          key={order._id || Math.random()}
          style={{
            background: 'white',
            padding: '1.5rem',
            marginBottom: '1rem',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          }}
        >
          {/* Order Info */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <div>
              <h3>Order #{order._id ? order._id.slice(-8) : 'N/A'}</h3>
              <p>Date: {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}</p>
              <p>
                Status:{' '}
                <span
                  style={{
                    background: order.status === 'delivered' ? '#d1fae5' : '#fee2e2',
                    color: order.status === 'delivered' ? '#059669' : '#dc2626',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.875rem',
                  }}
                >
                  {order.status || 'Pending'}
                </span>
              </p>
            </div>
            <div>
              <h3>${(order.totalAmount || 0).toFixed(2)}</h3>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h4>Items:</h4>
            {order.items && order.items.length > 0 ? (
              order.items.map((item, index) => (
                <div
                  key={item?.product?._id || index}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.5rem 0',
                    borderBottom: '1px solid #e5e7eb',
                  }}
                >
                  <span>
                    {item?.product?.name || 'Unknown Product'} x {item?.quantity || 0}
                  </span>
                  <span>${((item?.price || 0) * (item?.quantity || 0)).toFixed(2)}</span>
                </div>
              ))
            ) : (
              <p>No items found in this order.</p>
            )}
          </div>

          {/* Shipping Address */}
          <div style={{ marginTop: '1rem', padding: '1rem', background: '#f9fafb', borderRadius: '6px' }}>
            <h4>Shipping Address:</h4>
            <p>{order.shippingAddress?.street || 'N/A'}</p>
            <p>
              {order.shippingAddress?.city || ''}, {order.shippingAddress?.state || ''}{' '}
              {order.shippingAddress?.zipCode || ''}
            </p>
            <p>{order.shippingAddress?.country || ''}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;
