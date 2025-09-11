import { NavLink } from "react-router-dom"

export const Headers = () => {
    return (
        <header>
         <div> 
            <NavLink to="/">ReactTankQuery</NavLink>
            <ul>
                <li>
                    <NavLink to="/">Home</NavLink>
                </li>
                <li>
                    <NavLink to="/trad">FetchOld</NavLink>
                </li>
                <li>
                    <NavLink to="/req">FetchRQ</NavLink>
                </li>
                <li>
                    <NavLink to="/infinite">InfiniteScroll</NavLink>
                </li>
            </ul>
         </div>
        </header>
    )
}