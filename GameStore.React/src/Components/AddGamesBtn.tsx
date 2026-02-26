import { FaPlus } from "react-icons/fa";
import { NavLink } from "react-router-dom";

function AddGamesBtn() {
    return <div>
        <NavLink to="/addgame" className="inline-flex justify-center items-center px-4 py-2">
            <FaPlus />
            <span className="pl-2">Add Game</span>
        </NavLink>
    </div> 
}

export default AddGamesBtn;