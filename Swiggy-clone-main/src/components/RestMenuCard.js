import MenuItems from "./MenuItems"
import { useState } from "react";

export default function RestMenuCard({menuCard, foodSelected}){   
    const [isOpen, setIsOpen]= useState(true);
    if(!menuCard){
        return null;
    }
    if('categories' in menuCard){
        return (
        <div className="px-4 max-w-7xl mx-auto mt-6 flex flex-col">
            <div className="flex items-center justify-between">
                <p className="font-semibold text-lg md:text-2xl text-gray-900">{menuCard?.title}</p>
            </div>
            <div className="mt-3">
                {
                    menuCard?.categories?.map((items) => <RestMenuCard key= {items?.title} menuCard={items}></RestMenuCard>)
                }
            </div>
        </div>
        )
    }
    if(!isOpen){
        return (
            <div className="px-4 max-w-7xl mx-auto mt-6 flex flex-col">
                <div className="flex items-center justify-between">
                    <p className="font-semibold text-lg md:text-2xl text-gray-900">{menuCard?.title}</p>
                    <button aria-label="toggle-section" className="text-2xl font-bold ml-3 p-1 rounded hover:bg-gray-100" onClick={() => setIsOpen(!isOpen)}>{isOpen ? '⌄':'^'}</button>
                </div>
                <div className="h-px bg-gray-200 mt-4 mb-4"></div>
            </div>
        )
    }

    if(foodSelected=== 'Veg'){
        return (
            <div className="px-4 max-w-7xl mx-auto mt-6">
                <div className="flex items-center justify-between w-full">
                    <p className="text-xl md:text-2xl font-semibold mb-4">{menuCard.title}</p>
                    <button aria-label="toggle-section" className="text-2xl font-bold ml-3 p-1 rounded hover:bg-gray-100" onClick={()=>setIsOpen(!isOpen)}>{isOpen?'^':'˯'}</button>
                </div>
                <div>
                    {
                        menuCard?.itemCards?.filter(items => items?.card?.info?.isVeg).map((items)=> <MenuItems key={items?.card?.info?.id} items={items?.card?.info}></MenuItems>)
                    }
                </div>
            </div>
        )
    }
    if(foodSelected=== 'non-veg'){
        return (
            <div className="px-4 max-w-7xl mx-auto mt-6">
                <div className="flex items-center justify-between w-full">
                    <p className="text-xl md:text-2xl font-semibold mb-4">{menuCard.title}</p>
                    <button aria-label="toggle-section" className="text-2xl font-bold ml-3 p-1 rounded hover:bg-gray-100" onClick={()=>setIsOpen(!isOpen)}>{isOpen?'^':'˯'}</button>
                </div>
                <div>
                    {
                        menuCard?.itemCards?.filter(items => !items?.card?.info?.isVeg).map((items)=> <MenuItems key={items?.card?.info?.id} items={items?.card?.info}></MenuItems>)
                    }
                </div>
            </div>
        )
    }
    return (
        <div className="px-4 max-w-7xl mx-auto mt-6 flex flex-col">
            {menuCard?.title.includes('Top Picks') ? "" : (
                <div className="flex items-center justify-between">
                    <p className="font-semibold text-lg md:text-2xl text-gray-900">{menuCard?.title}</p>
                    <button aria-label="toggle-section" className="text-2xl font-bold ml-3 p-1 rounded hover:bg-gray-100" onClick={() => setIsOpen(!isOpen)}>{isOpen ? '⌄':'^'}</button>
                </div>
            )}
            <div className="mt-3">
                {
                    menuCard?.itemCards?.map((items) => <MenuItems key= {items?.card?.info?.id} items={items?.card?.info}></MenuItems>)
                }
            </div>
            <div className="h-px bg-gray-200 mt-4 mb-4"></div>
        </div>
    )
}