import { Link } from "react-router"
export default function Header(){
    
    return (
        <header className="bg-[#ff5200]">
            <div className="flex justify-between h-[110px] w-[1230px] py-[32px] mx-auto">
                <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>
                <div className="h-[54px] flex gap-12 text-[#ffffff] text-base font-bold items-center">
                    <a target="_blank"  href="https://www.swiggy.com/corporate/" className="h-[21px] w-[135px]">Swiggy Corporate</a>
                    <a target="_blank" href="https://partner.swiggy.com/login#/swiggy" className="h-[21px] w-[128px]">Partner with us</a>
                    <a target="_blank" href="" className="border border-white py-3 px-4 rounded-2xl w-[128px]">Get the App</a>
                    <a className="border border-black bg-black py-3 px-4 rounded-2xl w-[128px] text-center cursor-pointer" target="_blank">Sign in</a>  
                </div>
            </div>
            <div className="text-[#ffffff] pt-16 pb-8 relative">
                <img className='absolute  h-[450px] w-[250px] top-0 left-0' src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
                <img className='absolute  h-[450px] w-[250px] top-0 right-0' src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
                <div className="px-[12px] font-bold text-[45px] wrap  text-center max-w-[50%] mx-auto">
                    Order food & groceries. Discover best restaurants. Swiggy it!
                </div>
                <div className="max-w-[70%] container mx-auto flex gap-5 mt-10 text-[#000000] justify-center">
                    <input className="bg-white w-[30%] text-xl px-6 py-4 rounded-2xl" placeholder="Delhi, India"></input>
                    <input className="bg-white w-[45%] text-xl px-6 py-4 rounded-2xl" placeholder="Search for restaurant and items for more"></input>
                </div>
            </div>
            <div className="container mx-auto flex justify-center">
                <Link to='/restaurants'>
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/fa01e85b-3057-482d-9523-5289722b1df2_Food4BU.png" className="h-[370px] w-[400px]"></img>
                </Link>
                
                <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/16/ca34e375-f1bd-4a2e-a3e7-0a20833be83b_IM4BU1.png" className="h-[370px] w-[400px]"></img>
                </a>
                <a href="https://www.swiggy.com/dineout">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/76c30e5a-8adb-4795-bf5b-fa64e9e9e1d3_DO4BU.png" className="h-[370px] w-[400px]"></img>
                </a>
                <a href="https://www.swiggy.com/genie">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/31/14033c0b-8907-420b-b72a-d26cfa68dc7b_Genie4BU.png" className="h-[370px] w-[400px]"></img>
                </a>

            </div>
        </header>
    )
}