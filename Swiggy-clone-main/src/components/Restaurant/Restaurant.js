import { useEffect, useState } from "react"
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";
import { GoArrowRight, GoArrowLeft } from "react-icons/go";
import { useRef } from "react";

export default function Restaurant(){
    const [restData, setRestData]= useState([]);
    const [items,setItems]= useState([]);
    const [randomData, setRandomData]= useState([]); // yeh isliye kyuki initially data random thaa if user wants it again it should be stored as we are changing the original (RestData) to keep a copy of random data
    const [tab,setTab] = useState('All');
    const scrollRef = useRef(null);     
    const setCost= (datarest,btn) =>{
        let data=[];
        if(btn=== 'highToLow'){
            setTab('highToLow')
            data= ([...datarest].toSorted((a,b) => Number(b.info.costForTwo.replace(/[^0-9]/g,'') || 0)- Number(a.info.costForTwo.replace(/[^0-9]/g, '') || 0)))
            setRestData(data);}     
        else if(btn=== 'lowToHigh'){
            setTab('lowToHigh')
            data= ([...datarest].toSorted((a,b) => Number(a.info.costForTwo.replace(/[^0-9]/g,'') || 0)- Number(b.info.costForTwo.replace(/[^0-9]/g, '') || 0)))
            setRestData(data);    } 
        else if(btn=== 'rating'){
            setTab('rating')
            data= [...datarest].toSorted((a,b) => (b.info.avgRating || 0) - (a.info.avgRating || 0))
            setRestData(data);     }
        else if(btn=== 'All'){
            setTab('All')
            setRestData(randomData);
        }
        console.log(restData)
    }
    
    const scroll = (direction) => {
        const { current } = scrollRef;
        const scrollAmount = 500; 
        // console.log(current);
        if(!current) 
            return ;

        if (direction === 'left') {
            current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        } else {
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };
    useEffect(() =>{
        async function fetchData(){
            const proxyServer= `https://cors-anywhere.herokuapp.com/`
            const swiggyAPI= 'https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true'
            // const swiggyAPI= 'https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true'
            // const swiggyAPI= `https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.2813939&lng=72.8788707&is-seo-homepage-enabled=true`

            const response= await fetch(proxyServer + swiggyAPI);
            const data= await response.json();
            setItems(data.data.cards[0]?.card.card.gridElements?.infoWithStyle?.info)    
            setRestData(data.data.cards[1].card.card.gridElements?.infoWithStyle?.restaurants);
            setRandomData(data.data.cards[1].card.card.gridElements?.infoWithStyle?.restaurants);
        }
        fetchData();
        // console.log(restData);
    },[]);

    // console.log(restData);
    // console.log(items)
    if(restData.length=== 0){
        return (
            <Shimmer/>
        )    
    }
    return(
        <div className="mt-10 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mt-6">
                    <h1 className="font-bold text-2xl">What's on your mind</h1>
                    <div className="text-2xl flex gap-3">
                        <button className="bg-gray-300 text-gray-700 cursor-pointer rounded-2xl p-2 hover:bg-gray-400" onClick={() => scroll('left')}>
                            <GoArrowLeft/>
                        </button>
                        <button className="bg-gray-300 text-gray-700 cursor-pointer rounded-2xl p-2 hover:bg-gray-400" onClick={() => scroll('right')}>
                            <GoArrowRight/>
                        </button>
                    </div>
                </div>

                <div className="flex flex-nowrap gap-4 overflow-x-auto scrollbar-hide py-6" ref={scrollRef}>
                    {items && 
                        items.map((item) => (
                            <div key={item?.id} className="flex-none">
                                <a href={item?.action?.link} className="block overflow-hidden rounded-md shadow-sm">
                                    <img
                                        src={"https://media-assets.swiggy.com/swiggy/image/upload/"+item?.imageId}
                                        className="h-44 w-[150px] object-cover rounded-md"
                                    />
                                </a>
                            </div>
                        ))
                    }
                </div>
            </div>
            <div>
                <h1 className="mt-12 font-bold text-2xl text-[#02060c] max-w-4xl mx-auto text-center">Top restaurant chains in Delhi</h1>
                <div className="flex justify-center font-bold mt-10 gap-10 text-xl ">
                    <button className={`cursor-pointer ${tab==='All'? 'text-black': 'text-gray-500'}`} onClick={()=>setCost(restData,"All")}>All</button>
                    <button className={`cursor-pointer ${tab==='highToLow'? 'text-black': 'text-gray-500'}`} onClick={() => setCost(restData,"highToLow")}>Cost: High to Low</button>
                    <button className={`cursor-pointer ${tab==='lowToHigh'? 'text-black': 'text-gray-500'}`} onClick={() => setCost(restData,"lowToHigh")}>Cost: Low to High</button>
                    <button className={`cursor-pointer ${tab==='rating'? 'text-black': 'text-gray-500'}`} onClick={() => setCost(restData,"rating")}>Rating</button>
                </div>
                <div className="flex flex-wrap w-full max-w-7xl mx-auto mt-8 gap-6 justify-center">
                    {restData && 
                        restData?.map((restInfo)=><RestCard key={restInfo?.info.id} restInfo={restInfo}></RestCard>)
                    }
                </div>
            </div>
        </div>  
    )
}

// import { useEffect, useState } from "react";
// import RestCard from "./RestCard";

// export default function Restaurant(){
   
//     const [RestData, setRestData] = useState([])

//     useEffect(()=>{
    
//      async function fetchData() {
        
//         const proxyServer = "https://cors-anywhere.herokuapp.com/"
//         const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
//         const response = await fetch(proxyServer+swiggyAPI);
//         const data = await response.json();
//         setRestData(data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
//      }

//      fetchData();
//     },[])

//     console.log(RestData);

//     return (
//         <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
//             {
//                 RestData.map((restInfo)=><RestCard key={restInfo.info.id} restInfo={restInfo}></RestCard>)
//             }

//         </div>
//     )

// }