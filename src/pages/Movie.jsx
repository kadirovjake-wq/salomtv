import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


const Movie = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:7777/movies/${id}`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!movie) {
    return <h2>Yuklanmoqda...</h2>;
  }

  return (
    <div
      className="movie-page"
      style={{ "--bg-poster": `url(${movie.image})` }}
    >
      <img src={movie.image} alt={movie.title} />

      <div className="movie-info">
        <h1>{movie.title}</h1>

        <p>
          <strong>Yili:</strong> {movie.year}
        </p>

        <p>
          <strong>Reyting:</strong> ⭐ {movie.rating}
        </p>

        <p>
          <strong>Janri:</strong> {movie.genre}
        </p>

        <p>
          <strong>Kategoriya:</strong> {movie.category}
        </p>

        <p>{movie.desc}</p>

        {movie.trailer && (
          <iframe
            width="700"
            height="400"
            src={movie.trailer}
            title={movie.title}
            frameBorder="0"
            allowFullScreen
          ></iframe>
        )}
      </div>
    </div>
  );
};

export default Movie;