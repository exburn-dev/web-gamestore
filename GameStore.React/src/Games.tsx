import { ImCross } from "react-icons/im";
import { RxCross1 } from "react-icons/rx";
import { GoPencil } from "react-icons/go";
import type GameInfo from "./GameInfo";

interface GamesProps {
    isLoading: boolean,
    games: GameInfo[]
}

function Games({isLoading, games}: GamesProps) {
    if(isLoading) {
        return <p>
            Loading...
        </p>
    }
    return <div >
        <ul className="m-4 flex ">
            {games.map(game =>
            <li key={game.id} className="mr-4 p-4 p bg-slate-200 text-slate-700 rounded-md text-left">
                <p className="mb-4 text-lg font-bold text-center border-b-2 border-indigo-400">{game.name}</p>
                <p>Genre: {game.genre}</p>
                <p>Price: {game.price}</p>
                <p>Release Date: {game.releaseDate}</p>
                <div className="mt-4 flex justify-end gap-2 text-slate-100 text-xl">
                    <button className="px-4 py-2 bg-zinc-900"><RxCross1 /></button>
                    <button className="px-4 py-2 bg-zinc-900"><GoPencil /></button>
                </div>
            </li>)}
        </ul>
    </div>
}

export default Games;