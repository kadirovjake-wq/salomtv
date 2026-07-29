import { useEffect, useState } from "react";
function TV() {
  const [categories, setCategories] = useState([]);
  const [channels, setChannels] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(0);

  useEffect(() => {
    fetch("http://localhost:7777/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));

    fetch("http://localhost:7777/channels")
      .then((res) => res.json())
      .then((data) => setChannels(data));
  }, []);

  const filteredChannels =
    selectedCategory === 0
      ? channels
      : channels.filter(
          (item) => Number(item.categoryId) === Number(selectedCategory),
        );

  return (
    <div className="container">
      <h1> Salomtv.UZ</h1>

      <div className="categories">
        <button
          className={selectedCategory === 0 ? "active" : ""}
          onClick={() => setSelectedCategory(0)}
        >
          Barchasi
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            className={selectedCategory === category.id ? "active" : ""}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="cards">
        {filteredChannels.map((channel) => (
          <div className="card" key={channel.id}>
            <img src={channel.logo} alt={channel.name} />

            <div className="content">
              <h3>{channel.name}</h3>

              <p>{channel.description}</p>

              <div className="badges">
                <span className="quality">{channel.quality}</span>
                <span className="status">{channel.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TV;
