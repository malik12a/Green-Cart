import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";

// Create the context
export const AppContext = createContext(null);

// Context provider component
export const AppContextProvider = ({ children }) => {

  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products,setProducts] = useState([]);
  const [cartItems,setCartItems] = useState({});
  const [searchQuery,setSearchQuery] = useState({});

  //fetch all products
  const fetchProducts = async()=>{
    setProducts(dummyProducts)
  }
  //add to cart
  const addToCart = (itemid)=>{
     let cartData = structuredClone(cartItems);
     if (cartData[itemid]){
      cartData[itemid] +=1;
     }else{
      cartData[itemid]=1;
     }
     setCartItems(cartData);
     toast.success("Added To Cart")
  }
 
  //Update Cart Items
    const updateCartItems = (itemid,quantity)=>{
     let cartData = structuredClone(cartItems);
     cartData[itemid] = quantity;
     setCartItems(cartData);
     toast.success("Cart Updated")
    }

  //Remove cart Items
  const removeFromCart = (itemid)=>{
   let cartData = structuredClone(cartItems);
   if (cartData[itemid]){
    cartData[itemid] -=1;
    if (cartData[itemid] === 0){
        delete cartData[itemid];
   }
  }
    toast.success("Removed From Cart")
    setCartItems(cartData);
  }
  useEffect(()=>{
    fetchProducts()
  },[])

  //get cart items count
    const getCartCount = ()=>{
      let totalCount=0;
      for(const item in cartItems){
        totalCount += cartItems[item];
      }
      return totalCount;
    }

  //Get Cart Total Amount
  const getCartAmount = ()=>{
    let totalAmount=0;
    for(const items in cartItems){
       let itemInfo = products.find((product)=>product._id === items);
       if(cartItems[items]>0){
        totalAmount += itemInfo.offerPrice*cartItems[items]
       }
    }
    return Math.floor(totalAmount*100)/100;
  }   
  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    showUserLogin,
    setShowUserLogin,
    products,
    currency,
    addToCart,
    updateCartItems,
    removeFromCart,
    cartItems,
    searchQuery,
    setSearchQuery,
    getCartAmount,
    getCartCount 
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Custom hook to use the context
export const useAppContext = () => {
  return useContext(AppContext);
};
