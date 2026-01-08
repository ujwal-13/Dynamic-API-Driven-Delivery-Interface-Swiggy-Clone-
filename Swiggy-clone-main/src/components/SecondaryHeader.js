import { Outlet } from "react-router";
import RestHeader from "./RestHeader";                              

export default function SecondaryHeader(){
    return (
        <>
            <RestHeader></RestHeader>
            <Outlet></Outlet>
        </>
    )
}