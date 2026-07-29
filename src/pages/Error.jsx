import React from "react";
import { useNavigate } from "react-router-dom";

const Error = () => {
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/");
  };

  return (
    <div className="error-container">
      <h1 className="error-code">404</h1>

      <h2>Sahifa Topilmadi</h2>

      <p>
        Kechirasiz, siz qidirayotgan sahifa mavjud emas yoki o'chirilgan.
      </p>

      <button onClick={goHome} className="home-btn">
        🏠 Bosh sahifaga qaytish
      </button>
    </div>
  );
};

export default Error;