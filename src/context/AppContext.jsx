import React, { useEffect, useState } from "react"
import {useNavigate} from "react-router-dom"
import { dummyProducts  , dummyOrders} from "../assets/assets"
import { toast } from "react-toastify"


export const AppContext = React.createContext()

export const AppContextProvider = ({ children }) => {

    const currency = "₹"
    const navigate = useNavigate()
    const [user , setUser] = useState(null)
    const [showUserLogin, setShowUserLogin] = useState(false)
    
    const [isSeller, setIsSeller] = useState(false)

    const [products, setProduct] = useState([])
    const [cartItems, setCartItems] = useState({})
    const [searchQuery, setSearchQueru] = useState("")
    
    const [myOrders, setMyOrders] = useState([])
    //add to cart
    const addToCart = (itemId) => {
        const cartData = structuredClone(cartItems)
        if (cartData[itemId]) {
            cartData[itemId] += 1
        }
        else {
            cartData[itemId] = 1 
        }
        setCartItems(cartData)
        toast.success(" Added to Cart")
    } 

    //update cart
    const updateCart = (itemId, quantity) => {
        let cartData = structuredClone(cartItems)
        cartData[itemId] = quantity
        setCartItems(cartData)
        toast.success("Cart Updated")
    }

    //Remove product the cart
    const removeFromCart = (itemId) => {
        let cartData = structuredClone(cartItems)

        if (cartData[itemId]) {
            cartData[itemId] -= 1;
            if (cartData[itemId] === 0) {
                delete cartData[itemId]
            }
        }
        toast.error("Removed from cart")
        setCartItems(cartData)
    }

    const getCartCount = () => {
        let totalCount = 0 
        for (const item in cartItems) {
            totalCount += cartItems[item]
        }
        return totalCount
    }

    const getTotalAmount = () => {
        let totalAmount = 0 
        for (const items in cartItems) {
            const itemInfo = products.find((item) => item._id === items)
            if (cartItems[items] > 0) {
                totalAmount += itemInfo.offerPrice * cartItems[items]
            }
        }
        return Math.floor(totalAmount * 100) / 100
    }

    const fetchProduct = () => {
        setProduct(dummyProducts)
        setMyOrders(dummyOrders)
    }

    useEffect(() => {
        fetchProduct()
    },[])

    const value = {navigate , user , isSeller , showUserLogin ,products,currency,cartItems,setCartItems, addToCart , updateCart , removeFromCart , setIsSeller , setUser , setShowUserLogin , searchQuery , setSearchQueru, getTotalAmount , getCartCount , myOrders, setMyOrders}
    return <AppContext.Provider value={ value }>
        {children}
    </AppContext.Provider>
}