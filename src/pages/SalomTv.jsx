import {
  FaPlay,
  FaHeart,
  FaStar,
  FaClock,
  FaCalendarAlt,
} from "react-icons/fa";

function SalomTv() {
  const episodes = [
    {
      id: 1,
      title: "1-qism • Yangi do'st",
      image: "https://picsum.photos/400/230?1",
      time: "11:20",
    },
    {
      id: 2,
      title: "2-qism • Sehrli o'rmon",
      image: "https://picsum.photos/400/230?2",
      time: "10:45",
    },
    {
      id: 3,
      title: "3-qism • Katta ayiq",
      image: "https://picsum.photos/400/230?3",
      time: "12:10",
    },
    {
      id: 4,
      title: "4-qism • Yo'qolgan xazina",
      image: "https://picsum.photos/400/230?4",
      time: "11:55",
    },
  ];

  const movies = [
    "https://picsum.photos/300/430?5",
    "https://picsum.photos/300/430?6",
    "https://picsum.photos/300/430?7",
    "https://picsum.photos/300/430?8",
    "https://picsum.photos/300/430?9",
  ];

  return (
    <div className="app">

      <div className="hero">

        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600"
          alt=""
        />

        <div className="shadow"></div>

        <div className="heroContent">

          <span className="badge">YANGI</span>

          <h1>BALABOL BALTUN</h1>

          <div className="info">

            <span>
              <FaStar color="gold" /> 9.8
            </span>

            <span>
              <FaCalendarAlt /> 2026
            </span>

            <span>HD</span>

            <span>
              <FaClock /> 12 daqiqa
            </span>

          </div>

          <p>
            Balabol Baltun va uning do'stlari yangi
            sarguzashtlarga yo'l olishadi.
            Har bir qism kulgili voqealar,
            qiziqarli topshiriqlar va
            ajoyib hikoyalarga boy.
          </p>

          <div className="buttons">

            <button className="watch">
              <FaPlay />
              Tomosha qilish
            </button>

            <button className="fav">
              <FaHeart />
              Sevimlilar
            </button>

          </div>

        </div>

      </div>

      <div className="section">

        <h2>🎬 Qismlar</h2>

        <div className="episodeGrid">

          {episodes.map((item) => (
            <div className="episode" key={item.id}>

              <img src={item.image} alt="" />

              <div className="episodeText">
                <h3>{item.title}</h3>
                <span>{item.time}</span>
              </div>

            </div>
          ))}

        </div>

      </div>

      <div className="section">

        <h2>🔥 Sizga yoqishi mumkin</h2>

        <div className="movieGrid">

          {movies.map((img, i) => (
            <div className="movie" key={i}>
              <img src={img} alt="" />
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default SalomTv;