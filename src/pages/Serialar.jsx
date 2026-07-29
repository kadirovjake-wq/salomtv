import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStar, FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";

const Serialar = () => {
  const [serials, setSerials] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:7777/serial")
      .then((res) => setSerials(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section className="serial-page">
      <div className="container">
        <h1 className="title">🎬 Eng Sara Seriallar</h1>

        <div className="serial-grid">
          {serials.map((item) => (
            <div className="serial-card" key={item.id}>
              <div className="image-box">
                <img src={item.image} alt={item.title} />

                <div className="overlay">
                  <Link to={`/serial/${item.id}`} className="watch-btn">
                    <FaPlay />
                    Tomosha qilish
                  </Link>
                </div>

                {item.premium && <span className="premium">PREMIUM</span>}
              </div>

              <div className="serial-info">
                <h3>{item.title}</h3>

                <div className="top-info">
                  <span>{item.year}</span>

                  <span className="rating">
                    <FaStar />
                    {item.rating}
                  </span>
                </div>

                <span className="genre">{item.genre}</span>

                <p>{item.desc}</p>

                <div className="bottom">
                  <span>{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Serialar;
