import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { EntryCard } from "./Components";
import Game from "./Game";
import { Anime, DailyData, placeHolderAnime } from "./Types";
import axios from "axios";
import { ArrowRightIcon } from "@heroicons/react/16/solid";

export default function Home({setPage}: {setPage: React.Dispatch<SetStateAction<React.JSX.Element>>}){
    // initialize and type placeholder daily data
    const [start, setStart] = useState(placeHolderAnime);
    const [end, setEnd] = useState(placeHolderAnime);

    const [dailyData, setDailyData]: 
        [dailyData: DailyData, setDailyData: Dispatch<DailyData>] = 
        useState(new DailyData("Loading Game...", start, end, []));
    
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

            setStart(new Anime(data.anime1.name, data.anime1.imageUrl, data.anime1.id, data.anime1.role));
            setEnd(new Anime(data.anime2.name, data.anime2.imageUrl, data.anime2.id, data.anime2.role));

            setDailyData(new DailyData(data.name, start, end, data.shortestPath));
            setInit(true);
        }
    }; a();}, []);

    function swapAnime() {
        // swap anime
        const tempStart = start;
        const tempEnd = end;
        setStart(tempEnd);
        setEnd(tempStart);
    }

    return (
        <>
            <h1 className='text-white text-5xl'>Anime to Anime</h1>
            <h3 className="mx-5 mt-3 text-lg">Find the shortest path between these two anime via their staff and voice actors</h3>
            <div className='grid grid-cols-3 pt-8 pb-5 mx-5 md:mx-20'>
                <EntryCard entry={start}/>
                <div className='align-middle my-auto cursor-pointer rotate-0 hover:rotate-180 transition-all duration-750' onClick={swapAnime}>
                    <ArrowRightIcon/>
                </div>
                <EntryCard entry={end}/>
            </div>
            <button 
                type="button" 
                onClick={() => {
                    if(init)
                        setPage(<Game initStart={start} initEnd={end}
                            setPage={setPage} shortestPath={dailyData.shortestPath}/>);
                }} 
                className='mx-auto rounded-md bg-teal-500 px-4 py-3 text-white hover:bg-teal-400 w-3xs text-center mt-5 cursor-pointer'
            >
                {(init) ? "Play Daily Game" : "Loading..."}
            </button>
        </>
    );
}