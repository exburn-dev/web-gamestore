import { useState, useEffect } from 'react'

import { RxReload } from 'react-icons/rx'
import Games from "../Games"
import AddGamesBtn from '../Components/AddGamesBtn'

import type GameInfo from "../GameInfo"
import type GenreInfo from "../Data/GenreInfo"

import '../styles/App.css'

const baseUrl = "http://localhost:5173/api/";

function App() {
  const [games, setGames] = useState<GameInfo[]>([]);
  const [genres, setGenres] = useState<GenreInfo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchData = async () => {
    const [gamesRes, genresRes] = await Promise.all([
      fetch(baseUrl + "games"),
      fetch(baseUrl + "genres"),
    ]);
    
    const [gamesData, genresData] = await Promise.all([
      gamesRes.json(),
      genresRes.json(),
    ]);

    setGames(gamesData);
    setGenres(genresData);
    setLoading(false);
    console.log(gamesData);
    console.log(genresData);
  }

  useEffect(() => {
    fetchData();
  }, [])

  return (
    <div>
      <div className='p-4 flex gap-4 *:bg-indigo-400 *:rounded-md'>
        <AddGamesBtn />
        <button className="px-4 py-2 bg-zinc-900" onClick={() => {
          setLoading(true);
          fetchData();
        }}>
          <RxReload />
        </button>
      </div>
      <div>
        <Games isLoading={loading} games={games}/>
      </div>
    </div>
  )
}

export default App
