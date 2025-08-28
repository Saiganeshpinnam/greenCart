import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'

const SellerLogin = () => {

    const {isSeller, setIsSeller , navigate} = useContext(AppContext)
    const {email , setEmail } = useState("")
    const { password, setPassword } = useState("")

    const onSubmitHandler = (e) => {
        e.preventDefault()
        setIsSeller(true)
    } 

    useEffect(() => {
        if(isSeller) {
            navigate("/seller")
        }
    },[isSeller])

  return !isSeller && (
      <form onSubmit={onSubmitHandler} className='min-h-screen flex items-center text-sm text-gray-600'>
            <div className="flex flex-col items-center justify-center h-screen">
                <h1 className="text-2xl font-bold mb-4"><spam className="text-primary">Seller</spam> Login</h1>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border border-gray-300 p-2 mb-4"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border border-gray-300 p-2 mb-4"
                />
                <button
                    type="submit"
                    className="bg-blue-500 text-white p-2 rounded"
                >
                    Login
                </button>
            </div>
    </form>
  )
}

export default SellerLogin
