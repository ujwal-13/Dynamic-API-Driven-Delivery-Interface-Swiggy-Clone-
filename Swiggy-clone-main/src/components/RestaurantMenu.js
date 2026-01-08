import { useEffect, useState } from "react";
import { useParams } from "react-router";
import RestMenuCard from "./RestMenuCard";

export default function RestaurantMenu(){
    let {id} = useParams();
    // console.log(id);
    const [restData, setRestData]= useState([]);
    const [selectedTab, setSelectedTab]= useState(null);
    const [inputValue, setInput]= useState('');
    
    const handleInput= (event) =>{
        setInput(event.target.value)
        console.log(event.target.value)
        console.log(restData[2]?.card?.card?.itemCards[0]?.card?.info?.name)
        const filteredMenu= restData[2]?.card?.card?.itemCards.filter((item) => {   
            return (item?.card?.info?.name.toLowerCase().includes(event.target.value.toLowerCase())=== event.target.value.toLowerCase())
        })
        console.log(filteredMenu)
        setRestData(filteredMenu)
    }
    useEffect(() =>{
        async function fetchMenu(){
            const proxyServer= 'https://cors-anywhere.herokuapp.com/'
            const restaurantAPI= `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
            const response= await fetch(proxyServer + restaurantAPI);
            const data= await response.json();
            const menuData=data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
            const filterData= menuData.filter((info) =>  'title' in info?.card?.card)
            setRestData(filterData)
        }
        fetchMenu();
    },[])
    // console.log(restData)
    return (
        <div className="px-4 max-w-7xl mx-auto mt-12">
            <div className="flex flex-wrap items-center gap-3 md:gap-6 mb-6">
                <button
                    onClick={() => setSelectedTab(null)}
                    className={`cursor-pointer text-sm md:text-lg font-semibold rounded-full py-2 px-5 transition ${selectedTab===null ? 'bg-gray-200 text-gray-900' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                    All
                </button>
                <button
                    onClick={() => setSelectedTab('Veg')}
                    className={`cursor-pointer text-sm md:text-lg font-semibold rounded-full py-2 px-5 transition ${selectedTab==='Veg' ? 'bg-green-100 text-green-800' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                    Veg
                </button>
                <button
                    onClick={() => setSelectedTab('non-veg')}
                    className={`cursor-pointer text-sm md:text-lg font-semibold rounded-full py-2 px-5 transition ${selectedTab==='non-veg' ? 'bg-red-100 text-red-800' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                    Non-Veg
                </button>
                <input type="text" placeholder="Search items" className=" border-2 h-8 w-100 p-3 rounded-xl" value={inputValue} onChange={handleInput}></input>
            </div>
            {
                restData.map((menuCard) => <RestMenuCard key={menuCard?.card?.card?.title} menuCard={menuCard?.card?.card} foodSelected= {selectedTab}></RestMenuCard>)
            }
        </div>  
    )
}