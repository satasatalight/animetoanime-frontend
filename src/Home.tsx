import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { EntryCard } from "./Components";
import Game from "./Game";
import { AnimeSummary, DailyDataSummary, placeholderEntry } from "./Types";
import axios from "axios";
import { ArrowRightIcon } from "@heroicons/react/16/solid";
import LoadingIcon from "./assets/3-dots-rotate.svg";

export default function Home({
  setPage,
}: {
  setPage: React.Dispatch<SetStateAction<React.JSX.Element>>;
}) {
  // initialize and type placeholder daily data
  const [start, setStart] = useState(placeholderEntry);
  const [end, setEnd] = useState(placeholderEntry);

  const [dailyData, setDailyData]: [
    dailyData: DailyDataSummary,
    setDailyData: Dispatch<DailyDataSummary>,
  ] = useState(new DailyDataSummary("Loading Game...", start, end, []));

  const [init, setInit] = useState(false);

  useEffect(() => {
    const a = async () => {
      const API = import.meta.env.VITE_API_URL;
      const today = new Date();
      const d = String(today.getDate()).padStart(2, "0");
      const m = String(today.getMonth() + 1).padStart(2, "0"); //January is 0!
      const y = today.getFullYear();

      const response = await axios.get(`${API}/daily`, {
        params: { date: `${y}-${m}-${d}` },
      });

      if (response != null) {
        const data = await response.data;

        setStart(
          new AnimeSummary(
            data.anime1.id,
            data.anime1.name,
            data.anime1.imageUrl,
          ),
        );
        setEnd(
          new AnimeSummary(
            data.anime2.id,
            data.anime2.name,
            data.anime2.imageUrl,
          ),
        );

        setDailyData(
          new DailyDataSummary(data.name, start, end, data.shortestPath),
        );
        setInit(true);
      }
    };
    a();
  }, []);

  function swapAnime() {
    // swap anime
    const tempStart = start;
    const tempEnd = end;
    setStart(tempEnd);
    setEnd(tempStart);
  }

  const page = 
    <div className="animate-in fade-in animate-forwards duration-1000">
      <h1 className="text-5xl">Anime to Anime</h1>
      <h3 className="mx-5 mt-3 text-lg text-text-secondary">
        Find the shortest path between these two anime via their staff and voice
        actors
      </h3>
      <div className="grid grid-cols-3 pt-8 pb-5 mx-5 md:mx-20">
        <EntryCard entry={start} />
        <div
          className="align-middle my-auto cursor-pointer rotate-0 hover:rotate-180 transition-all duration-750"
          onClick={swapAnime}
        >
          <ArrowRightIcon />
        </div>
        <EntryCard entry={end} />
      </div>
      <button
        type="button"
        onClick={() => {
          if (init)
            setPage(
              <Game
                initStart={start}
                initEnd={end}
                setPage={setPage}
                shortestPath={dailyData.shortestPath}
              />,
            );
        }}
        className="mx-auto rounded-md bg-teal-500 px-4 py-3 hover:bg-teal-400 w-3xs text-center mt-5 cursor-pointer"
      >
        {init ? "Play Daily Game" : "Loading..."}
      </button>
    </div>

  const loading = <div>
    <img className="inline invert mx-2 size-40" src={LoadingIcon} />
  </div>

  let home = (start == placeholderEntry) ? loading : page;

  return home;
}
