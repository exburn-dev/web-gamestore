import { NavLink } from "react-router-dom"

export default function TopBar() {
    return (
        <div className='p-4 pl-24 flex text-4xl font-bold'>
            <NavLink to="/">
                Game Store
            </NavLink>
        </div>
    )
}