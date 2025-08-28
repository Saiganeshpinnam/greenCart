import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const MyOrders = () => {

  const { currency , myOrders  } = useContext(AppContext)

  return (
    <div className='mt-10 mb-20'>
      <div className='flex flex-col items-end w-max mb-8'>
        <p className="text-2xl font-medium uppercase">my orders</p>
        <div className="w-16 h-0.5 bg-primary rounded-full "></div>
      </div>

      {myOrders.length > 0 ? (
        myOrders.map((order) => (
          <div className='border border-gray-300 rounded-lg p-4 mb-10 py-5 max-w-4xl' key={order._id}>
            <p className='flex md:items-center justify-between text-gray-500 md:font-medium max-md:flex-col' >
              <span className='font-medium'>Order ID: {order._id} </span>
              <span className='font-medium'>Payment Type: {order.paymentType} </span>
              <span className='font-medium'>Total Amount: {currency} {order.amount} </span>
            </p>
            {order.items.map((item, index) => (
              <div key={index} className={`relative bg-white text-gray-500/70 ${order.items.length !== index + 1 && "border-b"}
              border-gray-300 flex flex-col md:flex-row md:items-center justify-between p-4 py-5 md:gap-16 w-full max-w-4xl`}>
                    <div className='flex items-center mb-4 md:mb-0' key={index}>
                      <div className='bg-primary/10 p-4 rounded-lg'>
                        <img src={item.product.image[0]} alt={item.name} className='w-16 h-16' />
                      </div>
                      <div className='ml-4'>
                        <h2 className='text-lg font-medium text-gray-800'>{item.product.name}</h2>
                        <p className='text-gray-500'>Category: {item.product.category}</p>
                      </div>
                    </div>
                      <div className='flex flex-col justify-center md:ml-8 mb-4 md:mb-0'>
                          <p>Quantity: {item.quantity || "1"}</p>
                          <p>Status: {order.status}</p>
                          <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <p className='text-primary text-lg font-medium mb-5'> Amount: {currency} {item.product.offerPrice * (item.quantity || 1)}</p>
                </div>
            ))}
          </div>
        ))
      ) : "No Orders Found"}
    </div>
  )
}

export default MyOrders
