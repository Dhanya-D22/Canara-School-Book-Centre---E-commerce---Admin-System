import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../Context/ShopContext';
import Title from '../Components/Title';
import axios from 'axios';
import { toast } from 'react-toastify';

const Order = () => {
  const { currency, token } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);

  const loadOrderData = async () => {
    try {
      if (!token) return;
  
      const response = await axios.post(
        'http://localhost:5000/api/order/userorders',
        {},
        { headers: { token } }
      );
  
      if (response.data.success) {
        const allOrderItems = [];
        const orders = response.data.orders;
  
        // Loop through orders and their items
        orders.forEach((order) => {
          order.items.forEach((item) => {
            allOrderItems.push({
              name: item.name || 'Unknown Item',
              image: item.image || [],
              price: item.price || 0,
              quantity: item.quantity || 0,
              status: order.status || 'Pending',
              payment: order.payment || 'Unpaid',
              paymentMethod: order.paymentMethod || 'Unknown',
              date: order.date || new Date(),
            });
          });
        });
  
        setOrderData(allOrderItems.reverse());
        console.log('Loaded Order Data:', allOrderItems); // Log to verify
      } else {
        toast.error('Failed to load orders.');
      }
    } catch (error) {
      console.error('Error loading orders:', error);
      toast.error('Error fetching order data.');
    }
  };
  

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className="border-t pt-16">
      <div className="text-2xl">
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      <div>
        {orderData?.length ? (
          orderData.map((item, index) => (
            <div
              key={index}
              className="py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div className="flex items-start gap-6 text-sm">
                <img
                  className="w-16 sm:w-20"
                  src={item.image[0] || 'http://localhost:5000'}
                  alt={item.name || 'Order Item'}
                />

                <div>
                  <p className="sm:text-base font-medium">{item.name}</p>
                  <div className="flex items-center gap-3 mt-2 text-base text-gray-700">
                    <p>
                      {currency}
                      {item.price}
                    </p>
                    <p>Quantity: {item.quantity}</p>
                  </div>

                  <p className="mt-2">
                    Date:{' '}
                    <span className="text-gray-400">
                      {new Date(item.date).toDateString()}
                    </span>
                  </p>
                  <p className="mt-2">
                    Payment:{' '}
                    <span className="text-gray-400">{item.paymentMethod}</span>
                  </p>
                </div>
              </div>

              <div className="md:w-1/2 flex justify-between">
                <div className="flex items-center gap-2">
                  <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                  <p className="text-sm md:text-base">{item.status}</p>
                </div>
                <button
                  onClick={loadOrderData}
                  className="border px-4 py-2 text-sm font-medium rounded-sm"
                >
                  Track Order
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No orders found.</p>
        )}
      </div>
    </div>
  );
};

export default Order;
