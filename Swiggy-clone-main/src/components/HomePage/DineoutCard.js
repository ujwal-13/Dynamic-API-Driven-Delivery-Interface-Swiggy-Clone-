
export default function DineoutCard({options}){
    return (
        <div className="flex-none">
            <a target="_blank" href={options?.cta?.link}>
                <div className="relative">
                    <img src={"https://media-assets.swiggy.com/swiggy/image/upload/"+ options?.info?.mediaFiles[0]?.url} className="h-[189px] w-[326px] rounded-2xl"></img>
                    {/* <img src={"https://media-assets.swiggy.com/swiggy/image/upload/v1695213750/b2334139ca3dcc0392a929d00a6e635d.jpg"} className="h-[189px] w-[326px] rounded-2xl"></img> */}
                    <h1 className="absolute bottom-4 left-2 text-[#ffffff] font-bold">{options?.info?.name}</h1>
                    <h1 className="absolute bottom-4 right-2 text-[#ffffff] font-bold">{options?.info?.rating?.value}</h1>
                </div>
                <div className="flex flex-col border-black">
                    <div className="flex justify-between text-sm text-[#02060C99]"> 
                        <p>{options?.info?.cuisines[0]} * {options?.info?.cuisines[1]}</p>
                        <p>{options?.info?.costForTwo}</p>
                    </div>
                    <div className="flex justify-between text-sm text-[#02060C99]">
                        <p>{options?.info?.locationInfo?.formattedAddress}</p>
                        <p>{options?.info?.locationInfo?.distanceString }</p>
                    </div>
                    <div className="flex text-sm gap-2 text-[#02060C99]">
                        <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/dineout/rx-card/highlights/book.png" className="h-[15px] w-[15px]"></img>
                        <div>Table booking</div>
                    </div>
                </div>
            </a>
        </div>
    )
}