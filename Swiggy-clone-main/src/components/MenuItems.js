import { useState } from "react"
import {addItems, incrementItems, decrementItems} from '../store/Slicer'
import { useDispatch, useSelector } from "react-redux"

export default function MenuItems({items}){
    //  console.log(items?.id)
    const cartItems= useSelector((state) => state.cartslice.items);
    const element= cartItems.find((item) => item.id === items.id);
    const count= element? element.quantity : 0;
    const dispatch = useDispatch();

    function handleAddItems(){
        // setCount(1);
        dispatch(addItems(items));
    }
    function handleIncrementItems(){
        // setCount(count+1)
        dispatch(incrementItems(items))
    }
    function handleDecrementItems(){
        // setCount(count-1)
        dispatch(decrementItems(items))
    }

    return ( 
        <>
            <div className="flex w-full justify-between mb-2 pb-2">
                <div className="w-[70%]">
                    <p className="font-semibold text-[#02060CBF] text-2xl mb-1">{items?.name}</p>
                    <p className="text-xl">{'₹' + ('price' in items ? (items?.price/100).toFixed(0) : (items?.defaultPrice/100).toFixed(0))}</p>
                    
                    {items?.ratings?.aggregatedRating?.rating && (
                    <span className="text-green-700">
                        {items.ratings.aggregatedRating.rating}
                    </span>
                    )}

                    <p>{items?.description}</p>
                </div>
                <div className="relative w-[20%] flex flex-col items-center">
                    <img src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/`+items?.imageId}></img>
                    { 
                        count===0 ? (
                            <button className="absolute bottom-1 rounded-xl text-2xl text-green-600 px-6 py-2 shadow-md border border-white bg-white cursor-pointer" onClick={() => handleAddItems()}>Add</button>
                        ) : (
                            <div className="flex gap-3 absolute bottom-1 rounded-xl text-2xl text-green-600 border border-white shadow-md bg-white py-2 px-4 ">
                                <button onClick={()=> handleDecrementItems()} className="cursor-pointer">-</button>
                                <span>{count}</span>
                                <button onClick={() => handleIncrementItems()} className="cursor-pointer">+</button>
                            </div>                          
                        )
                    }
                </div>
            </div>
            <hr className="mb-6 mt-2"></hr>
        </>
    )
}