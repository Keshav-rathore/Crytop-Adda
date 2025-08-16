import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Watchlist from "./components/Watchlist";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <Router>
      <Header />
      <main className=" max-w-screen-xl mx-auto px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={<LandingPage/>}
            />
          <Route path="/watchlist" element={<Watchlist />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
