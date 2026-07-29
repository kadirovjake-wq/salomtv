import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Section from "./Section";
import TvCategory from "../components/TvCategory";
import Top10 from "../components/Top10";

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("Barchasi");

    useEffect(() => {
        axios
            .get("http://localhost:7777/movies")
            .then((res) => setMovies(res.data))
            .catch((err) => console.log(err));
    }, []);

    const filteredMovies = movies.filter((movie) => {
        const searchMatch = movie.title
            .toLowerCase()
            .includes(search.toLowerCase());

        let categoryMatch = true;

        switch (category) {
            case "Premium":
                categoryMatch = movie.premium;
                break;
            case "Kino":
                categoryMatch = movie.genre === "Kino";
                break;
            case "Serial":
                categoryMatch = movie.genre === "Serial";
                break;
            case "Multfilm":
                categoryMatch = movie.genre === "Multfilm";
                break;
            default:
                categoryMatch = true;
        }

        return searchMatch && categoryMatch;
    });

    return (
        <>
            <Section />

            <div className="home">
                {/* Search */}
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="🔍 Kino qidiring..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {/* Category */}
                <div className="category-bar">
                    <button
                        className={category === "Barchasi" ? "active" : ""}
                        onClick={() => setCategory("Barchasi")}
                    >
                        Barchasi
                    </button>

                    <button
                        className={category === "Premium" ? "active" : ""}
                        onClick={() => setCategory("Premium")}
                    >
                        Premium
                    </button>

                    <button
                        className={category === "Kino" ? "active" : ""}
                        onClick={() => setCategory("Kino")}
                    >
                        Kino
                    </button>

                    <button
                        className={category === "Serial" ? "active" : ""}
                        onClick={() => setCategory("Serial")}
                    >
                        Serial
                    </button>

                    <button
                        className={category === "Multfilm" ? "active" : ""}
                        onClick={() => setCategory("Multfilm")}
                    >
                        Multfilm
                    </button>
                </div>

                {/* Movies */}
                <div className="movie-grid">
                    {filteredMovies.length > 0 ? (
                        filteredMovies.map((el) => (
                            <Link key={el.id} to={`/movie/${el.id}`} className="movie-card">
                                {el.premium && <div className="premium">PREMIUM</div>}

                                <img src={el.image} alt={el.title} />

                                <div className="movie-info">
                                    <h3>{el.title}</h3>
                                    <p>
                                        ⭐ {el.rating} • {el.year}
                                    </p>
                                    <span>{el.category}</span>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <h2
                            style={{
                                color: "white",
                                textAlign: "center",
                                width: "100%",
                            }}
                        >
                            😔 Kino topilmadi
                        </h2>
                    )}
                </div>
            </div>
            <TvCategory />

            <Top10 />
        </>
    );
};

export default Home;
