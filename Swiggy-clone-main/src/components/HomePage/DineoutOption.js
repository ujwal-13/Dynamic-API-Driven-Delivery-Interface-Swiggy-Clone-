import {dineoutRestaurants} from '../../utils/Dineout'
import DineoutCard from './DineoutCard'
import { useRef } from 'react'
import { GoArrowRight, GoArrowLeft } from "react-icons/go";
export default function DineoutOption(){
    const scrollRef= useRef(null)
    const scroll= (direction) =>{
        const {current}= scrollRef;
        const shift= 300; // in px
        if(direction=== 'left'){
            current.scrollBy({left: -shift, behavior : 'smooth'});
        }else{
            current.scrollBy({left: shift, behavior:'smooth'})
        }
    }
    return (
        <div className='mx-20 container mb-20 mt-20'>
            <div className="flex justify-between items-center w-[90%] mt-10">
                <h1 className="font-bold text-3xl">Discover best restaurants on Dineout</h1>
                <div className="text-xl  flex gap-3 p-5">
                    <button className="bg-gray-300 text-gray-700 p-2 rounded-full hover:bg-gray-400 transition" onClick={() => scroll('left')}>
                        <GoArrowLeft/>
                    </button>
                    <button className="bg-gray-300 text-gray-700 p-2 rounded-full hover:bg-gray-400 transition" onClick={() => scroll('right')}>
                        <GoArrowRight/>
                    </button>
                </div>
            </div>
            <div className='flex flex-nowrap overflow-x-auto gap-4 mt-5 scrollbar-hide w-[90%]' ref= {scrollRef}>
                {
                    dineoutRestaurants.map((options) => <DineoutCard key={options?.info?.id} options={options}/>)
                }
            </div>
        </div>
    )
}