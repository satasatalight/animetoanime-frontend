import { ArrowRightIcon } from "@heroicons/react/16/solid";
import { AnimeSummary, EntrySummary, StaffSummary } from "./Types";
import LoadingIcon from "./assets/3-dots-rotate.svg";

export function EntryCard({entry} : {entry: EntrySummary}){
    return (
        <div className="flex-col outline-white outline-2 outline-offset-2 bg-slate-900 rounded-lg overflow-hidden drop-shadow-lg">
            <img className="md:w-2xs" src={entry.imageUrl}/>
            <h4 className="my-1">{entry.name}</h4>
        </div>
    );
}

type ChangeEntryFunction = {
    (newEntry: EntrySummary): void;
}

export function EntryListView({entry, changeEntry}: 
    {entry: AnimeSummary | StaffSummary, changeEntry: ChangeEntryFunction}){
    let subtitle: Array<string> = [];

    // if(entry instanceof AnimeSummary)
        // subtitle = entry.role;
    // else
        // subtitle = entry.positions;

    return (
        <button 
            type="button" 
            className="flex h-40 w-full overflow-hidden outline-white outline-2 outline-offset-2 bg-slate-900 hover:bg-slate-600 rounded-lg cursor-pointer hover:drop-shadow-md/75 drop-shadow-white" 
            onClick={() => changeEntry(entry)}
        >
            <img className="h-full min-h-full w-30 object-cover" src={entry.imageUrl}/>
            <div className="text-start m-2 grow">
                <h2 className="text-white text-lg">{entry.name}</h2>
                <h3>
                    {<LoadingEntryList entryList={subtitle}/>}
                    {subtitle.map((position) => {
                        return <p className="italic" key={position}>{position}<br/></p>;
                    })}
                </h3>
            </div>
        </button>
    );
}

export function EntryInline({entry}: {entry: EntrySummary}){
    return <>
        <img className="inline me-1 mb-1 rounded-full aspect-1/1 object-cover max-h-8" src={entry.imageUrl}/>
        {entry.name}
    </>;
}

export function EntryTopLine({entry}: {entry: EntrySummary}){
    return <div className="flex">
        <img className="me-1 rounded-full aspect-1/1 object-cover h-12" src={entry.imageUrl}/>
        <div className="ms-2">
            {entry.name}
        </div>
    </div>;
}

export function LoadingEntryList({entryList}: {entryList: Array<any>}){
    if(entryList.length > 0)
        return <></>;

    return <div className="text-white">
        Loading
        <img className="inline invert mx-2" src={LoadingIcon}/>
    </div>;
}

export function ViewConnections({connections}: {connections: Array<EntrySummary>}) {
    return <>
        {connections.map((connection, index) => {
            return <>
                <EntryInline key={connection.id} entry={connection}/>
                {index != connections.length - 1 && <ArrowRightIcon className="inline mx-2 size-8 fill-white"/>}
            </>
        })}
    </>;
}