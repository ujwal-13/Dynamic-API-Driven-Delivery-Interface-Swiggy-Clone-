export default function GroceryCard({groceryData}){
    return (
        <>
            <a href={groceryData?.action?.link} className="overflow-auto">
                <img src={"https://media-assets.swiggy.com/swiggy/image/upload/"+groceryData?.imageId} className="h-28 w-35 object-cover"></img>
                {/* <img src={"https://media-assets.swiggy.com/swiggy/image/upload/NI_CATALOG/IMAGES/CIW/2025/5/14/43e3c412-4ca9-4894-82ba-24b69da80aa6_06c0d2a9-804c-4bf1-8725-7ebd234e144a"} className="h-[180px] w-[144px]"></img> */}
            </a>
            <h2 className="text-center font-bold pt-2 text-[#02060CBF] text-xl w-30 mx-auto">{groceryData?.description}</h2>
        </>
    )
}