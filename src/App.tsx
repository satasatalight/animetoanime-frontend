import { useState } from "react";
import Home from "./Home.tsx";

function App() {
  const [page, setPage] = useState(<Home setPage={(a) => setPage(a)} />);

  return (
    <section className="flex justify-center flex-col bg-linear-to-t from-slate-950 to-slate-900 h-dvh">
      <div className="place-self-center w-xs text-sm sm:w-4xl ">{page}</div>
    </section>
  );
}

export default App;
