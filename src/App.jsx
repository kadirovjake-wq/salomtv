import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Nav from "./components/Nav";
import Filmlar from "./pages/Filmlar";
import Serialar from "./pages/Serialar";
import Profil from "./pages/Profil";
import Admin from "./pages/Admin";
import Footer from "./components/Footer/Footer";
import TvCategory from "./components/TvCategory";
import Movie from "./pages/Movie";
import TV from "./pages/TV";
import SalomTv from "./pages/SalomTv";
import Serial from "./pages/Serial";
import Originals from "./components/Orginals";


const App = () => {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filmlar" element={<Filmlar />} />
        <Route path="/seriallar" element={<Serialar />} />
        <Route path="/profile" element={<Profil />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/tv" element={<TV />} />
        <Route path="/movie/:id" element={<Movie />} />
        <Route path="/serial/:id" element={<Serial />} />
        <Route path="/orginals" element={<Originals />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
