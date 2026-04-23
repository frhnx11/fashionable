import { useSnapshot } from "valtio";

import state from "./store";
import Canvas from "./canvas/index.jsx";
import Customizer from "./pages/Customizer.jsx";
import Home from "./pages/Home.jsx";

function App() {
  const snap = useSnapshot(state);

  return (
    <main className="app transition-all ease-in">
      <Home />
      {!snap.intro && <Canvas />}
      <Customizer />
    </main>
  );
}

export default App;
