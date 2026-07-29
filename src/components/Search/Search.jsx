import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { FaSearch, FaTimes, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import s from "./Search.module.css";

const Search = ({ showSearch, setShowSearch }) => {
  const navigate = useNavigate();
  const boxRef = useRef();

  const [movies, setMovies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Barcha filmlarni olish
  useEffect(() => {
    const getMovies = async () => {
      try {
        setLoading(true);

        const res = await axios.get("http://localhost:7777/movies");

        setMovies(res.data);
        setFiltered(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getMovies();
  }, []);

  // Input bo'yicha filter
  useEffect(() => {
    if (search.trim() === "") {
      setFiltered(movies);
      return;
    }

    const result = movies.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );

    setFiltered(result);
  }, [search, movies]);

  // Popup tashqarisini bosganda yopish
  useEffect(() => {
    const close = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setShowSearch(false);
      }
    };

    document.addEventListener("mousedown", close);

    return () => {
      document.removeEventListener("mousedown", close);
    };
  }, [setShowSearch]);

  // Enter bosilganda birinchi natijaga o'tish
  const handleSearch = () => {
    if (filtered.length === 0) return;

    const item = filtered[0];

    if (item.genre === "Serial") {
      navigate(`/serial/${item.id}`);
    } else {
      navigate(`/movie/${item.id}`);
    }

    setShowSearch(false);
  };  return (
    <div className={s.overlay}>
      <div className={s.searchBox} ref={boxRef}>
        <div className={s.header}>
          <h2>Qidirish</h2>

          <FaTimes
            className={s.close}
            onClick={() => setShowSearch(false)}
          />
        </div>

        <div className={s.inputBox}>
          <input
            type="text"
            placeholder="Film yoki serial nomini kiriting..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <button onClick={handleSearch}>
            <FaSearch />
          </button>
        </div>

        {loading ? (
          <h3 className={s.loading}>Yuklanmoqda...</h3>
        ) : filtered.length === 0 ? (
          <h3 className={s.empty}>Hech narsa topilmadi</h3>
        ) : (
          <div className={s.list}>
            {filtered.map((item) => (
              <div
                key={item.id}
                className={s.card}
                onClick={() => {
                  if (item.genre === "Serial") {
                    navigate(`/serial/${item.id}`);
                  } else {
                    navigate(`/movie/${item.id}`);
                  }

                  setShowSearch(false);
                }}
              >
                <img src={item.image} alt={item.title} />

                <div className={s.info}>
                  <h3>{item.title}</h3>

                  <p>{item.genre}</p>

                  <span>{item.year}</span>

                  <div className={s.rating}>
                    <FaStar />
                    {item.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;