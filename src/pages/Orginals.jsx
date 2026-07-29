import React, { useState } from 'react';


const Originals = () => {
  const [promoCode, setPromoCode] = useState('');

  const handleBuy = () => {
    alert("Tarif sotib olinmoqda...");
  };

  return (
    <div className="E-container">
      
      {/* Promokod qismi */}
      <div className="E-promo-section">
        <div className="E-promo-header">
          <span>🎁</span>
          <span>Promokodni faollashtirish</span>
        </div>
        <input 
          type="text" 
          className="E-promo-input" 
          placeholder="Promokodni kiriting"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
        />
      </div>

      {/* Asosiy Kartochka */}
      <div className="E-card-section">
        <span className="E-card-subtitle">Originals 7 kun bepul</span>
        
        <div className="E-card-price-row">
          <span className="E-card-title">Originals</span>
          <span className="E-card-badge">0 SO'M!</span>
        </div>

        <div className="E-action-row">
          {/* Chap o'q (Qo'lda chizilgan SVG) */}
          <svg className="E-arrow E-arrow-left" viewBox="0 0 100 100">
            <path d="M20,60 Q50,20 80,50" markerEnd="url(#arrowhead)"/>
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#9b86b5" />
              </marker>
            </defs>
          </svg>

          {/* Sotib olish tugmasi */}
          <button className="E-buy-btn" onClick={handleBuy}>
            Tarif sotib olish
          </button>

          {/* O'ng o'q */}
          <svg className="E-arrow E-arrow-right" viewBox="0 0 100 100">
            <path d="M20,60 Q50,20 80,50" markerEnd="url(#arrowhead)"/>
          </svg>
        </div>
      </div>

    </div>
  );
};

export default Originals;