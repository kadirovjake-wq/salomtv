import React from "react";
import s from "./Top10.module.css";

const movies = [
  { id: 1, img: "https://ovva.uz/_next/image?url=https%3A%2F%2Fplay.ovva.uz%2Fimage%2F439422fe-6a0c-4846-84a2-0e0e7cc58cda.png%3Fcrop%3D2x3%26resize%3D1200&w=800&q=75" },
  { id: 2, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6ABvYqBxNEPH5cNeE2K1-HcL8dX0-EhELLVGUwnFS3kQ-4xRgx0j9m7w&s=10" },
  { id: 3, img: "https://asilmedia.org/uploads/mini/fullstory/02/d688e647ff7ae6316551454cc9bfa0.webp" },
  { id: 4, img: "/images/movie4.jpg" },
  { id: 5, img: "/images/movie5.jpg" },
];

const Top10 = () => {
  return (
    <section className={s.top10}>
      <div className={s.container}>
        <div className={s.titleCard}>
          <h2>
            SalomTV
            <br />
            dan top
            <br />
            10 ⚡
          </h2>
        </div>

        {movies.map((movie) => (
          <div className={s.card} key={movie.id}>
            <span className={s.number}>{movie.id}</span>

            <img src={movie.img} alt="" className={s.poster} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Top10;