import { ArrowRightIcon } from "@heroicons/react/16/solid";
import { AnimeSummary, EntrySummary, StaffSummary } from "./Types";
import LoadingIcon from "./assets/3-dots-rotate.svg";
import { useState } from "react";
import axios from "axios";
import { useOnInView } from "react-intersection-observer";

export function EntryCard({ entry }: { entry: EntrySummary }) {
  return (
    <div className="flex flex-col bg-slate-800 rounded-xl overflow-hidden drop-shadow-lg w-35 sm:w-auto">
      <img
        className="aspect-9/10 object-cover sm:aspect-7/10"
        src={entry.imageUrl}
      />
      <div className="mt-2 mb-3 mx-2 text-white grow place-content-center">
        {entry.name}
      </div>
    </div>
  );
}

type ChangeEntryFunction = {
  (newEntry: EntrySummary): void;
};

export function EntryListView({
  entry,
  changeEntry,
  sourceId,
}: {
  entry: AnimeSummary | StaffSummary;
  changeEntry: ChangeEntryFunction;
  sourceId: number;
}) {
  const [subtitle, setSubtitle] = useState([]);
  const [isInView, setIsInView] = useState(false);
  const onView = useOnInView(
    (inView) => {
      if (inView) {
        // call API for subtitle
        if (subtitle.length == 0) {
          getSubtitle(entry, sourceId).then((array) => {
            setSubtitle(array);
          });
        }
        setIsInView(true);
      } else {
        setIsInView(false);
      }
    },
    { threshold: 0.1 },
  );

  return (
    <button
      type="button"
      className="flex h-40 w-full overflow-hidden bg-slate-900 rounded-lg cursor-pointer drop-shadow-white 
        hover:drop-shadow-md/25 hover:bg-slate-700 duration-350
        data-[inView=false]:animate-out data-[inView=false]:blur-out  
        data-[inView=true]:animate-in data-[inView=true]:blur-in-10"
      onClick={() => changeEntry(entry)}
      data-inView={isInView}
      ref={onView}
    >
      <img className="h-full object-cover aspect-7/10" src={entry.imageUrl} />
      <div className="text-start m-2 grow">
        <h2 className="text-lg">{entry.name}</h2>
        <h3 className="text-text-secondary">
          {<LoadingEntryList entryList={subtitle} />}
          {subtitle.map((position) => {
            return (
              <p className="italic" key={position}>
                {position}
                <br />
              </p>
            );
          })}
        </h3>
      </div>
    </button>
  );
}

async function getSubtitle(
  entry: AnimeSummary | StaffSummary,
  sourceId: number,
) {
  const API = import.meta.env.VITE_API_URL;
  const isStaff = entry instanceof StaffSummary;
  const endpoint = isStaff ? `${API}/staff/credits` : `${API}/anime/roles`;
  try {
    const data = (
      await axios.get(endpoint, {
        params: { entryId: entry.id, sourceId: sourceId },
      })
    ).data;
    return isStaff ? data.credits : data.roles;
  } catch {
    return [];
  }
}

export function EntryInline({ entry }: { entry: EntrySummary }) {
  return (
    <>
      <img
        className="inline me-1 mb-1 rounded-full aspect-1/1 object-cover h-8"
        src={entry.imageUrl}
      />
      {entry.name}
    </>
  );
}

export function EntryTopLine({ entry }: { entry: EntrySummary }) {
  return (
    <div className="flex text-wrap truncate break-all">
      <img
        className="me-1 rounded-full aspect-1/1 object-cover h-5 sm:h-12 my-auto"
        src={entry.imageUrl}
      />
      <div className="ms-2 content-center">{entry.name}</div>
    </div>
  );
}

export function LoadingEntryList({ entryList }: { entryList: Array<any> }) {
  if (entryList.length > 0) return <></>;

  return (
    <div>
      Loading
      <img className="inline invert mx-2" src={LoadingIcon} />
    </div>
  );
}

export function ViewConnections({
  connections,
}: {
  connections: Array<EntrySummary>;
}) {
  return (
    <>
      {connections.map((connection, index) => {
        return (
          <>
            <EntryInline key={connection.id} entry={connection} />
            {index != connections.length - 1 && (
              <ArrowRightIcon className="inline mx-2 size-8 fill-white" />
            )}
          </>
        );
      })}
    </>
  );
}
