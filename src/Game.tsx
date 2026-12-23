import { useEffect, useMemo, useRef, useState } from "react";
import { AnimeSummary, EntrySummary, StaffSummary } from "./Types";
import { EntryListView, EntryTopLine, LoadingEntryList, ViewConnections } from "./Components";
import Win from "./Win";
import confetti from "canvas-confetti";
import axios from "axios";
import { ArrowRightIcon } from "@heroicons/react/16/solid";

export default function Game({initStart, initEnd, setPage, shortestPath}: 
    {initStart: AnimeSummary, initEnd: AnimeSummary, setPage: React.Dispatch<React.SetStateAction<React.JSX.Element>>, shortestPath: Array<AnimeSummary | StaffSummary>}){
    // current entry
    const currentEntry = useRef<EntrySummary>(null);

    // current start and end points
    const [start, setStart] = useState(initStart);
    const [end, setEnd] = useState(initEnd);

    // list of user-made connections to final entry
    const [connections, setConnections] = useState<Array<EntrySummary>>([]);

    // list of entries pulled from api
    const [entryList, setEntryList] = useState<Array<AnimeSummary | StaffSummary>>([]);
    
    // user search value
    const [searchVal, setSearchVal] = useState("");

    // create filtered list
    const filteredEntryList = useMemo(() => {
        // search filter functions
        // const arrayIncludes = (element: string) => 
            // element.toLowerCase().includes(searchVal.toLowerCase());

        const searchFilter = (entry : AnimeSummary | StaffSummary) => {
            if(entry.name.toLowerCase().includes(searchVal.toLowerCase()))
                return true;
            // if(entry instanceof AnimeSummary)
                // return entry.role.some(arrayIncludes);
            // else
                // return entry.positions.some(arrayIncludes);
        }

        // return filtered entry list
        return entryList.filter(searchFilter);

    }, [entryList, searchVal]);

    // check for win condition
    useEffect(() => {
        if(connections.length > 1 && connections[connections.length - 1].id == end.id){
            setPage(<Win connections={connections} shortestPath={shortestPath}/>);
            confetti({particleCount: 300, spread: 200});
        }
    }, [connections, setPage, end.id, shortestPath]);

    function swapAnime() {
        // reset connections
        setConnections([]);

        // update entry
        changeEntry(end);

        // swap anime
        const tempStart = start;
        const tempEnd = end;
        setStart(tempEnd);
        setEnd(tempStart);
    }

    // call api and update connections on new entry
    function changeEntry(newEntry: EntrySummary) {
        currentEntry.current = newEntry;
        setEntryList([]);
        setConnections((c: Array<EntrySummary>) => [...c, newEntry]);
        getEntryList(newEntry as (AnimeSummary | StaffSummary)).then((res) => {
            setEntryList(res);
        });
    }

    // initalize first entry
    useEffect(() => changeEntry(initStart), []);

    return <div className="h-screen overflow-scroll max-w-3xl md:w-full w-sm scrollbar-none">
        <h2 className="h-auto pt-6 px-2 text-white text-start content-center grid grid-cols-3">
            <EntryTopLine entry={start}/>
            <div className="m-auto grow">
                <ArrowRightIcon 
                    className="size-8 fill-white text-center cursor-pointer rotate-0 hover:rotate-180 transition-all duration-750"
                    onClick={swapAnime}
                />
            </div>
            <EntryTopLine entry={end}/>
        </h2>

        <div className="text-start mx-2 mt-7 text-white sticky top-0 bg-black/75 rounded-lg p-2 z-1">
            <p className="pb-3 px-2 max-h-30 overflow-scroll">
                <ViewConnections connections={connections}/>
            </p>

            <hr className="mx-2"/>

            <div className="flex place-self-center justify-center">
                <input 
                    placeholder="Search:" 
                    className="mt-4 mb-2 px-2 py-1 w-md bg-black/75 resize-none rounded-lg"
                    onChange={e => setSearchVal(e.target.value)}
                />
            </div>
        </div>

        <div className="px-2 pt-5">
            <LoadingEntryList entryList={entryList}/>
            <div className="grid grid-row gap-y-4 w-full pb-10">
                {filteredEntryList.map((next : AnimeSummary | StaffSummary) => {
                    return <EntryListView key={next.id} entry={next} changeEntry={changeEntry}/>
                })}
            </div>
        </div>
    </div>;
}

async function getEntryList(entry: (AnimeSummary | StaffSummary)){
    let endpoint: string;
    let isStaff = (entry instanceof StaffSummary) ? true : false;

    // get correct endpoint for entry type
    if(isStaff)
        endpoint = "http://localhost:8080/anime/list";
        // endpoint = "https://anime-to-anime-backend-60b3af0c7546.herokuapp.com/getStaffAnime?id=";
    else 
        endpoint = "http://localhost:8080/staff/list";
        // endpoint = "https://anime-to-anime-backend-60b3af0c7546.herokuapp.com/getAnimeStaff?id=";

    const response = await axios.get(endpoint, {params: {id: entry.id}});
    const data = await response.data;
    const list: Array<AnimeSummary | StaffSummary> = []

    // properly cast each list object to their respective class for correct type guarding
    for(const [_key, v] of Object.entries(data)){
        if (isStaff) {
            const value: AnimeSummary = v as AnimeSummary;
            list.push(new AnimeSummary(
                value.id, value.name, value.imageUrl
            ));
        }
        else {
            const value: StaffSummary = v as StaffSummary;
            list.push(new StaffSummary(
                value.id, value.name, value.imageUrl, value.isVoiceActor
            ));
        }
    }

    return list;
}