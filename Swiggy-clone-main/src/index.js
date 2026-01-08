import React from "react";
import reactDOM from 'react-dom/client'
import Home from './components/HomePage/Home'
import Restaurant from "./components/Restaurant/Restaurant";
import { BrowserRouter, Routes, Route } from "react-router";
import RestaurantMenu from "./components/RestaurantMenu";
import SecondaryHeader from "./components/SecondaryHeader";
import { Provider } from "react-redux";
import { store } from "./store/Store";
import CartSection from "./components/CartSection";
// server side rendering kiyaa actual swiggy mein matlab ek html kii file mein hii puraa daaldiyaa html mein purii file ek saath hi upload hogyi 
function App(){
    return(
        <>
        <Provider store={store}>
            <BrowserRouter>
                <Routes>
                    <Route path='/' element={<Home></Home>}></Route>
                    <Route element={<SecondaryHeader></SecondaryHeader>}>
                        <Route path="/restaurants" element={<Restaurant></Restaurant>}></Route>
                        <Route path="/city/delhi/:id" element={<RestaurantMenu></RestaurantMenu>}></Route>
                    </Route>
                    <Route path="/checkout" element={<CartSection></CartSection>}></Route>
                </Routes>
            </BrowserRouter>
        </Provider>
        </>        
    )
}

reactDOM.createRoot(document.getElementById('root')).render(<App/>)