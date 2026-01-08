import { imageGridCards } from "../../utils/foodData"
import FoodCard from "./FoodCard"
export default function FoodOption(){
    return (
        <div className="mx-20 mt-10 ">
            <h1 className="font-bold text-3xl">Order our best food options</h1>
            <div className="flex flex-wrap mt-10 gap-4  overflow-hidden justify-center">
                {
                    imageGridCards.map((foodData) => <FoodCard key= {foodData.id} foodData= {foodData}/>)
                }
            </div>
        </div>
    )
}
