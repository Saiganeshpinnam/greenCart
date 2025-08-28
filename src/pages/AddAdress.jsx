import React from 'react'
import { assets } from '../assets/assets'

const AddAdress = () => {

    const [address, setAddress] = React.useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
        mobile: "",
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setAddress((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const onSubmitHandler = (e) => {
        e.preventDefault()
        console.log("Address Added")
    }

  return (
    <div className='mt-16 pb-10'>
          <p className='text-2xl md:text-3xl text-gray-500'>Add Shipping <span className='font-semibold text-primary'>Address</span></p>
          <div className='flex flex-col-reverse md:flex-row justify-between mt-10'>
              <div className='flex-1 max-w-md'>
                  <form onSubmit={onSubmitHandler} className='space-y-3  mt-6 text-sm'>
                      <div className='grid grid-cols-2 gap-4'>
                          <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-900 focus:border-primary transition' type="text" name='firstName' value={address.firstName} onChange={handleChange} placeholder='First Name' required />
                          
                          <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-900 focus:border-primary transition' type="text" name='lastName' value={address.lastName} onChange={handleChange} placeholder='Last Name' required />
                          
                      </div>
                    
                      <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-900 focus:border-primary transition' type="email" name='email' value={address.email} onChange={handleChange} placeholder='Email Address' required />

                      <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-900 focus:border-primary transition' type="text" name='street' value={address.street} onChange={handleChange} placeholder='Street' required />

                      <div className='grid grid-cols-2 gap-4'>
                          <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-900 focus:border-primary transition' type="text" name='city' value={address.city} onChange={handleChange} placeholder='City' required />

                          <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-900 focus:border-primary transition' type="text" name='state' value={address.state} onChange={handleChange} placeholder='State' required />
                      </div>

                      <div className='grid grid-cols-2 gap-4'>
                          <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-900 focus:border-primary transition' type="number" name='zipCode' value={address.zipCode} onChange={handleChange} placeholder='ZipCode' required />

                          <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-900 focus:border-primary transition' type="text" name='country' value={address.country} onChange={handleChange} placeholder='Country' required />
                      </div>

                      <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-900 focus:border-primary transition' type="number" name='mobile' value={address.mobile} onChange={handleChange} placeholder='Mobile Number' required />
                      
                      <button className='w-full mt-6 bg-primary text-white py-3 hover:bg-primary-dull transition cursor-pointer uppercase'>Submit Address</button>

                  </form>                  
              </div>
              <img src={assets.add_address_iamge} className='md:mr-16 mb-16 md:mt-0'  alt='Add Address'/>
          </div>
    </div>
  )
}

export default AddAdress
