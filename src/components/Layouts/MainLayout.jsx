import { Outlet } from "react-router-dom"
import { Footers } from "./Footer"
import { Headers } from "./Header"

export const MainLayout = () => {
    return ( 
        <>
        <Headers />
        <Outlet />
        <Footers />
        </>
    )
}