import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LearnCards from "./components/LearnCards";
import QuickStart from "./components/QuickStart";
import Topics from "./components/Topics";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

import Techniques from "./pages/Techniques";
import BestPractices from "./pages/BestPractices";

function App() {
  return (
    <Router>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <>
              <Hero />
              <LearnCards />
              <QuickStart />
              <Topics />
              <CTA />
            </>
          }
        />

        <Route path="/techniques" element={<Techniques />} />

        <Route path="/best-practices" element={<BestPractices />} />

      </Routes>

      <Footer />

    </Router>
  );
}

export default App;