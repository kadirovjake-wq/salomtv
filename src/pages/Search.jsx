import axios from "axios";
import React, { useEffect, useState } from "react";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:7777/movies")
      .then((res) => setMovies(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="search-box">
        <input
          type="text"
          placeholder="🎬 Kino qidiring..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="cards">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <div className="card" key={movie.id}>
              <img src={movie.image} alt={movie.title} />
              <h3>{movie.title}</h3>
              <p>{movie.year}</p>
              <span>⭐ {movie.rating}</span>
            </div>
          ))
        ) : (
          <h2 className="not-found">😔 Kino topilmadi</h2>
        )}
      </div>
    </>
  );
};

export default Home;