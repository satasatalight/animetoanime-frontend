import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { EntryCard } from "./Components";
import Game from "./Game";
import { Anime, DailyData, placeHolderAnime } from "./Types";
import axios from "axios";

export default function Home({setPage}: {setPage: React.Dispatch<SetStateAction<React.JSX.Element>>}){
    // initialize and type placeholder daily data
    const [dailyData, setDailyData]: 
        [dailyData: DailyData, setDailyData: Dispatch<DailyData>] = 
        useState(new DailyData("Loading Game...", placeHolderAnime, placeHolderAnime, []));
    
    const [init, setInit] = useState(false);
    
    useEffect(() => { const a = async () => {
        const today = new Date();
        const d = String(today.getDate()).padStart(2, '0');
        const m = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        const y = today.getFullYear();

        //const response = await fetch(`http://localhost:8080/getDailyGame?date=${y}-${m}-${d}`);
        const response = await axios.get(`https://anime-to-anime-backend-60b3af0c7546.herokuapp.com/getDailyGame?date=${y}-${m}-${d}`);

        if(response != null){
            const data = await response.data;
            setDailyData(new DailyData(
                data.name, 
                new Anime(data.anime1.name, data.anime1.imageUrl, data.anime1.id, data.anime1.role),
                new Anime(data.anime2.name, data.anime2.imageUrl, data.anime2.id, data.anime2.role),
                data.shortestPath
            ));
            setInit(true);
        }
    }; a();}, [setDailyData])

    return (
        <>
            <h1 className=''>Anime to Anime</h1>
            <h3 className="mx-5">Find the shortest path between these two anime via their staff and voice actors</h3>
            <div className='grid grid-cols-3 pt-10 pb-5 mx-5 md:mx-20'>
                <EntryCard entry={dailyData.anime1}/>
                <div className='align-middle my-auto text-4xl md:text-6xl'>➡️</div>
                <EntryCard entry={dailyData.anime2}/>
            </div>
            <button 
                type="button" 
                onClick={() => {
                    if(init)
                        setPage(<Game start={dailyData.anime1} end={dailyData.anime2}
                            setPage={setPage} shortestPath={dailyData.shortestPath}/>);
                }} 
                className='mx-auto rounded-md bg-teal-500 px-4 py-3 text-white hover:bg-teal-400 w-3xs text-center mt-5 cursor-pointer'
            >
                {(init) ? "Play Daily Game" : "Loading..."}
            </button>
        </>
    );
}