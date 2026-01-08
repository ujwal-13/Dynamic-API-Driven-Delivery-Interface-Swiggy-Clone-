import { groceryGridCard } from "../../utils/GroceryData";
import GroceryCard from "./GroceryCard";
import { GoArrowRight, GoArrowLeft } from "react-icons/go";
import { useRef } from "react";

export default function GroceryOption(){
    const scrollRef = useRef(null);     
    const scroll = (direction) => {
    const { current } = scrollRef;
    console.log(scrollRef);
    const scrollAmount = 500; 

    if (direction === 'left') {
      current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };
    return(
        <div className="px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-8">
                   <h1 className="font-bold text-2xl md:text-3xl">Shop groceries on Instamart</h1>
                   <div className="flex gap-3 text-xl">
                        <button className="bg-gray-300 text-gray-700 p-2 rounded-full hover:bg-gray-400 transition" onClick={() => scroll('left')}>
                            <GoArrowLeft/>
                        </button>
                        <button  className="bg-gray-300 text-gray-700 p-2 rounded-full hover:bg-gray-400 transition" onClick={() => scroll('right')}>
                            <GoArrowRight/>
                        </button>
                   </div>
                </div>

                <div className="flex gap-4 mt-6 overflow-x-auto py-4 scrollbar-hide" ref={scrollRef}>
                    {
                        groceryGridCard.map((groceryData) => (
                            <div key={groceryData.id} className="flex-none">
                                <GroceryCard groceryData={groceryData} />
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}