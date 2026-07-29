import React, { useState } from "react";
import {
  FaBell,
  FaSearch,
  FaGift,
  FaSignInAlt,
  FaTimes,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import Search from "./Search/Search";

const Nav = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [showPromo, setShowPromo] = useState(false);

  const [search, setSearch] = useState("");
  const [promo, setPromo] = useState("");

  const handleSearch = () => {
    if (search.trim() === "") return;

    console.log("Qidirildi:", search);
    // Bu yerga qidiruv logikasini yozasiz
  };

  const handlePromo = () => {
    if (promo.trim() === "") return;

    alert(`Promo kod: ${promo}`);
    // Bu yerga promo kodni tekshirish logikasini yozasiz
  };

  return (
    <>
      <nav className="Enavbar">
        <div className="Enav-left">
          <Link to="/">
            <img
              width={150}
              src="https://qaimaq.uz/media/establishment_logos/IMG_2314.png"
              alt="Logo"
            />
          </Link>

          <ul className="Enav-links">
            <li>
              <Link to="/">SalomTV dan eksklyuziv</Link>
            </li>

            <li>
              <Link to="/filmlar">Filmlar</Link>
            </li>

            <li>
              <Link to="/tv">TV</Link>
            </li>

            <li>
              <Link to="/seriallar">Seriallar</Link>
            </li>
          </ul>
        </div>

        <div className="Enav-right">
          <button className="Eicon-btn">
            <FaBell />
          </button>

          <button
            className="Eicon-btn"
            onClick={() => {
              setShowSearch(!showSearch);
              setShowPromo(false);
            }}
          >
            <FaSearch />
          </button>

          <button
            className="Eicon-btn"
            onClick={() => {
              setShowPromo(!showPromo);
              setShowSearch(false);
            }}
          >
            <FaGift />
          </button>

          <Link to="/profile">
            <button className="Elogin-btn">
              <FaSignInAlt />
              <span>Kirish</span>
            </button>
          </Link>

          <select className="Elang-select">
            <option>UZ</option>
            <option>RU</option>
            <option>EN</option>
          </select>
        </div>
      </nav>

      {showSearch && (
       <Search showSearch={showSearch} setShowSearch={setShowSearch}/>
      )}

      {showPromo && (
        <div className="Epopup">
          <div className="Epopup-box">
            <FaTimes
              className="Eclose"
              onClick={() => setShowPromo(false)}
            />

            <h3>Promo kod</h3>

            <input
              type="text"
              className="Epromo-input"
              placeholder="Promo kod kiriting"
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
            />

            <button
              className="Epromo-btn"
              onClick={handlePromo}
            >
              Tasdiqlash
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Nav;