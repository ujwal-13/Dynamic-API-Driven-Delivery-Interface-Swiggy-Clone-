import { useSelector } from "react-redux"

export default function CartSection(){
    const cartItems= useSelector((state) => state.cartslice.items)
    console.log(cartItems.map((item)=> item.name));
    return (
        <div>
            {
                cartItems.map((item) => (<div className="text-2xl">{item.name}</div>))
            }
        </div>
    )
}