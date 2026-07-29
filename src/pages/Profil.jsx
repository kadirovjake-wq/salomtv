import { useState, useEffect } from "react";
import {
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
  FaSave,
} from "react-icons/fa";

const Profile = () => {
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(false);

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState(
    "https://i.pravatar.cc/150"
  );

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setName(user.name);
      setSurname(user.surname);
      setPhone(user.phone);
      setImage(user.image);
    }
  }, []);

  const saveProfile = () => {
    const user = {
      name,
      surname,
      phone,
      image,
    };

    localStorage.setItem("user", JSON.stringify(user));
    setEdit(false);
  };

  const logout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <div className="profile">

      <button
        className="login-btn"
        onClick={() => setOpen(!open)}
      >
        <img src={image} alt="" />
        <span>
          {name || "Profil"}
        </span>
      </button>

      {open && (
        <div className="profile-menu">

          <div className="profile-top">
            <img src={image} alt="" />

            <div>
              <h3>
                {name} {surname}
              </h3>

              <p>{phone}</p>

              <span className="premium">
                PREMIUM
              </span>
            </div>
          </div>

          <hr />

          {!edit ? (
            <>
              <button onClick={() => setEdit(true)}>
                <FaCog />
                Profilni tahrirlash
              </button>

              <button
                className="logout"
                onClick={logout}
              >
                <FaSignOutAlt />
                Chiqish
              </button>
            </>
          ) : (
            <div className="edit-box">

              <input
                placeholder="Ism"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />

              <input
                placeholder="Familiya"
                value={surname}
                onChange={(e) =>
                  setSurname(e.target.value)
                }
              />

              <input
                placeholder="+998..."
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
              />

              <input
                placeholder="Profil rasmi URL"
                value={image}
                onChange={(e) =>
                  setImage(e.target.value)
                }
              />

              <button
                className="save"
                onClick={saveProfile}
              >
                <FaSave />
                Saqlash
              </button>
            </div>
          )}

        </div>
      )}
    </div>
  );
};

export default Profile;