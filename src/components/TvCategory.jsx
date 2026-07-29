import { useState } from "react";
import { FaChevronRight } from "react-icons/fa";

const TvCategory = () => {
  const [active, setActive] = useState("Barchasi");

  const categories = [
    "Barchasi",
    "Milliy",
    "Sport",
    "Kino",
    "Yangiliklar",
    "Xorijiy TV",
    "Hujjatli TV",
    "Ko'ngilochar",
  ];

  const channels = [
    {
      id: 1,
      name: "Setanta 2",
      category: "Sport",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/5/5d/Setanta-logo.jpg",
    },
    {
      id: 2,
      name: "National Geographic",
      category: "Hujjatli TV",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/National-Geographic-Logo.svg/3840px-National-Geographic-Logo.svg.png",
    },
    {
      id: 3,
      name: "RETRO",
      category: "Ko'ngilochar",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPUAiPC7cd_cKABun_YGm7f2YHtpLVWowGZq5DQsvENLTpxu5A5aj55jA&s=10",
    },
    {
      id: 4,
      name: "LUX TV",
      category: "Xorijiy TV",
      image:
        "https://w7.pngwing.com/pngs/898/922/png-transparent-tv-lux-satellite-television-logo-lyngsat-invert-television-angle-text.png",
    },
    {
      id: 5,
      name: "HTB",
      category: "Xorijiy TV",
      image:
        "https://static.vecteezy.com/system/resources/previews/009/131/062/non_2x/htb-logo-htb-letter-htb-letter-logo-design-initials-htb-logo-linked-with-circle-and-uppercase-monogram-logo-htb-typography-for-technology-business-and-real-estate-brand-vector.jpg",
    },
    {
      id: 6,
      name: "BBC WORLD",
      category: "Yangiliklar",
      image: "https://ichef.bbci.co.uk/images/ic/1200x675/p07kfh1t.jpg",
    },
    {
      id: 7,
      name: "QIZIQ TV",
      category: "Ko'ngilochar",
      image:
        "https://yt3.googleusercontent.com/1MLcUmLEtjARllCA-7fDVcAlBTq_T_Ak80ooKxdR1A_IA6bU57UsWkIGbCJETy5Vj9McGMFAAA=s900-c-k-c0x00ffffff-no-rj",
    },
    {
      id: 8,
      name: "Madaniyat",
      category: "Milliy",
      image:
        "https://www.gazeta.uz/media/img/2023/04/3nfozi16810159204628_b.jpg",
    },
  ];

  const filtered =
    active === "Barchasi"
      ? channels
      : channels.filter((item) => item.category === active);

  return (
    <div className="tv">
      <div className="tv-top">
        <h2>Onlayn televizor</h2>

        <span>
          Barchasini ko'rsatish <FaChevronRight />
        </span>
      </div>

      <div className="tv-category">
        {categories.map((item) => (
          <button
            key={item}
            className={active === item ? "active" : ""}
            onClick={() => setActive(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="tv-grid">
        {filtered.map((item) => (
          <div className="tv-card" key={item.id}>
            <img src={item.image} alt="" />

            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TvCategory;
