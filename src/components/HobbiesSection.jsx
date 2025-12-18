import React from 'react';
import './HobbiesSection.css';

const HobbiesSection = () => {
  const hobbies = [
    {
      id: 1,
      title: "Moto & Adrenalina",
      text: "Conhecer novos lugares sobre duas rodas e curtir arrancadas.",
      icon: "🏍️" 
    },
    {
      id: 2,
      title: "Cozinhar",
      text: "Nada como preparar uma boa massa caseira.",
      icon: "🍝"
    },
    {
      id: 3,
      title: "Tradição & Fotografia",
      text: "Como um bom gaúcho: tomar mate e registrar momentos.", 
      icon: "📸"
    }
  ];

  return (
    <section className="hobbies-container">
      <h2 className="hobbie-title">O que me move</h2>
      <div className="hobbies-gallery">
        {hobbies.map((hobby) => (
          <div key={hobby.id} className="hobby-card">
            <div className="hobby-image-placeholder">
              <span className="hobby-icon">{hobby.icon}</span>
            </div>
            <div className="hobby-info">
              <h3>{hobby.title}</h3>
              <p>{hobby.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HobbiesSection;