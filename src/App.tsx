import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Coins from "./routes/Coins";
import Coin from "./routes/Coin";

interface AppProps {
  toggleTheme: () => void;
}

function App({ toggleTheme }: AppProps) {
  return (
    <Router>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <Routes>
        <Route path="/" element={<Coins />} />
        <Route path="/:coinId/*" element={<Coin />} />
      </Routes>
    </Router>
  );
}

export default App;