import { useState } from "react";
import { ViewConnections } from "./Components";
import type { AnimeSummary, EntrySummary, StaffSummary } from "./Types";
import { ChevronDownIcon, ClipboardDocumentCheckIcon, ClipboardDocumentIcon, LinkIcon } from "@heroicons/react/16/solid";

export default function Win({connections, shortestPath}: 
    {connections: Array<EntrySummary>, shortestPath: Array<AnimeSummary | StaffSummary>}){
    const [shortestPathSuffix, setShortestPathSuffix] = useState("hidden");
    const [copyIcon, setCopyIcon] = useState(<ClipboardDocumentIcon className="inline size-6 me-1 mb-1"/>);
    
    return <div className="text-white bg-black/75 p-5 rounded-3xl mx-3">
        <p className="py-2 max-w-lg leading-11 max-h-100 md:max-h-50 overflow-scroll">
            <ViewConnections connections={connections}/>
        </p>

        <hr className="py-2"/>
        
        <h1>
            You Made it in {connections.length - 1}!
        </h1>

        <button 
            className="mx-auto rounded-md bg-teal-500 px-4 py-3 text-white hover:bg-teal-400 w-3xs text-center my-3 cursor-pointer"
            onClick={() => copyToClipboard(connections, setCopyIcon)}
        >
            {copyIcon}
            Share Score
        </button>

        <div className="py-2 text-start">
            <button className="cursor-pointer group" onClick={() => setShortestPathSuffix(shortestPathSuffix == "hidden" ? "cropIn" : "hidden")}>
                Show Shortest Path: 
                <ChevronDownIcon className="inline size-6 rotate-0 group-hover:rotate-180 transition-all duration-750"/>
            </button>
            <div className={`max-w-lg leading-11 ${shortestPathSuffix}`}>
                <LinkIcon className="inline size-6 mb-1"/> Length: {shortestPath.length - 1}
                <hr className="py-2"/>
                <p className="max-h-50 overflow-scroll">
                    <ViewConnections connections={shortestPath}/>
                </p>
            </div>
        </div>
    </div>;
}

function copyToClipboard(connections: Array<EntrySummary>, setIcon: React.Dispatch<React.JSX.Element>){
    let copy = "";

    copy += `I completed today's Anime to Anime in ${connections.length - 1} connections!\n\n`;

    if(connections.length < 6)
        for(let i = 0; i < connections.length - 1; i++)
            copy += cutOffString(connections[i].name) + " ➡️ ";
    
    else {
        copy += cutOffString(connections[0].name) + " ➡️ ";
        copy += cutOffString(connections[1].name) + " ➡️ ";
        copy += cutOffString(connections[2].name) + " ➡️ ";
        copy += "... ➡️ "
        copy += cutOffString(connections[connections.length - 3].name)+ " ➡️ ";
        copy += cutOffString(connections[connections.length - 2].name)+ " ➡️ ";
    }
    
    // add final entry without arrow
    copy += cutOffString(connections[connections.length - 1].name);

    copy += "\n\nBeat my score! sata.li/animetoanime";

    navigator.clipboard.writeText(copy);

    setIcon(<ClipboardDocumentCheckIcon className="inline size-6 me-1 mb-1"/>);
    setTimeout(() => setIcon(<ClipboardDocumentIcon className="inline size-6 me-1 mb-1"/>), 500);
}

function cutOffString(s: string){
    if(s.length > 30)
        return s.slice(0, 30) + "...";
    return s;
}