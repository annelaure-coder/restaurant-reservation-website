import React, { createContext, useState } from "react";
import { product } from "../assets/assets";
import { backendUrl } from "../App";
import axios from 'axios'
import {toast} from "react-toastify";
import { useEffect } from "react";

export const ShopContext=createContext()

const ShopContextProvider=({children})=>{
    const[products,setProducts]=useState(product)

    const getProductData=async()=>{
        try {
            const response = await axios.get(`${backendUrl}api/product/list`)
            if(response.data.sucess){
                setProducts(response.data.products)
            }else{
               toast.error(response.data.message)
            }
        } catch (error) {
            
        }
    }
    useEffect(()=>{
        getProductData();
    },[])

    return(
        <ShopContext.Provider value={{products}}>
            {children}
        </ShopContext.Provider>
    )
}
export default ShopContextProvider