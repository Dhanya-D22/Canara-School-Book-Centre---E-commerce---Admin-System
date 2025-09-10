import React, { useContext, useState } from 'react'
import Title from '../Components/Title'
import CartTotal from '../Components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../Context/ShopContext'
import { toast } from 'react-toastify';
import axios from 'axios'

const PlaceOrder = () => {
  const [method, setMethod] = useState('cod');
  const { navigate, token, cartItems, setCartItems, getCartAmount, delivery_fee, products } =
    useContext(ShopContext);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phoneNumber: ''
  });
console.log('cartitems-->',cartItems);


  const onChangeHandler = (event) => {
    const  name  = event.target.name;
    const  value  = event.target.value;

    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const onSubmitHandler = async (event) =>{
    event.preventDefault()
    try {
      const orderItems = [];

      // const orderItems = [];

      for (const productId in cartItems) {
        if (Object.prototype.hasOwnProperty.call(cartItems, productId)) {
          const quantity = cartItems[productId];
          if (quantity > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === productId));
            if (itemInfo) {
              itemInfo.quantity = quantity;
              orderItems.push(itemInfo);
            }
          }
        }
      }
      
      // console.log('items', { orderItems });

console.log('items', { orderItems });
      const orderData = {
        address: formData,
        
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      };
      console.log("Order Data Sent:", orderData);



      switch (method) {
        case 'cod': {
          const response = await axios.post(
            `http://localhost:5000/api/order/place`,
            { orderData },
            {
              headers: {
                token: token,
              },
            }
          );
          if (response.data.success) {
            setCartItems({});
            navigate('/orders');
          } else {
            toast.error(response.data.message);
          }
          break;
        }
        default:
          toast.warn('Payment method not implemented.');
          break;
      }

    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || error.message);
      
    }
  }
  

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      {/* Left side */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'}/>
        </div>
        <div className='flex gap-3'>
          <input required className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" name="firstName" value={formData.firstName} onChange={onChangeHandler} placeholder='First name'/>
          <input required className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" name="lastName" value={formData.lastName} onChange={onChangeHandler} placeholder='Last name'/>
        </div>
        <input required className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="email" name="email" value={formData.email} onChange={onChangeHandler} placeholder='Email address'/>
        <input required className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" name="street" value={formData.street} onChange={onChangeHandler} placeholder='Street'/>
        <div className='flex gap-3'>
          <input required className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" name="city" value={formData.city} onChange={onChangeHandler} placeholder='City'/>
          <input required className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" name="state" value={formData.state} onChange={onChangeHandler} placeholder='State'/>
        </div>
        <div className='flex gap-3'>
          <input required className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number" name="zipCode" value={formData.zipCode} onChange={onChangeHandler} placeholder='Zipcode'/>
          <input required className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" name="country" value={formData.country} onChange={onChangeHandler} placeholder='Country'/>
        </div>
        <input required className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number" name="phoneNumber" value={formData.phoneNumber} onChange={onChangeHandler} placeholder='Phone number'/>
      </div>

      {/* Right side */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />
        </div>
        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />
          <div className='flex gap-3 flex-col lg:flex-row'>
           {/* <div onClick={() => setMethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img className='h-9 mx-9' src={assets.stripicon} alt="" />
            </div>
            <div onClick={() => setMethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}`}></p>
              <img className='h-9 mx-9' src={assets.Razorpayicon} alt="" />
            </div>*/} 
            <div onClick={() => setMethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>
          <div className='w-full text-end mt-8'>
            <button type='submit'  className='bg-black text-white px-16 py-3 text-sm'>PLACE ORDER</button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder;
