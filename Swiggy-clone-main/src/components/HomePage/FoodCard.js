
export default function FoodCard({foodData}){
    return(
        <>
            <a href={foodData?.action?.link}>
                <img src={"https://media-assets.swiggy.com/swiggy/image/upload/"+foodData?.imageId} className="h-[180px] w-[140px] object-cover"></img>
            </a>
        </>
    )
}