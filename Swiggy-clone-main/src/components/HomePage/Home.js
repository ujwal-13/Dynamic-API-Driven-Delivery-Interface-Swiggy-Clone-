import Header from './Header'
import FoodOption from './FoodOption'
import GroceryOption from './GroceryOption'
import DineoutOption from './DineoutOption'

export default function Home(){
    return (
        <div className='overflow-x-hidden'>
            <Header></Header>
            <FoodOption></FoodOption>
            <GroceryOption></GroceryOption>
            <DineoutOption></DineoutOption>
            <div>
                <img src='https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png'></img>
            </div>
        </div>
    )
}