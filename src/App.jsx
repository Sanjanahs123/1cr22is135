import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UrlShortener from "./UrlShortener";
import RedirectPage from "./RedirectPage";
import StatsPage from "./StatsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UrlShortener />} />
        <Route path="/r/:code" element={<RedirectPage />} />
        <Route path="/stats/:code" element={<StatsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
