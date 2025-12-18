import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-container">
      <div className="about-content">
        
        <div className="about-text">
          <h2 className="section-title">Sobre Mim</h2>
          <p className="highlight-text">
            Tenho 28 anos, gosto de desafios e de aprender algo novo todo dia.
          </p>
          <p>
            Sou Web Developer de <strong>Gravataí/RS</strong>. Sempre tive apreço pela tecnologia o meu hobby já foi editar templates no Blogspot!
          </p>
          <p>
            Acredito que a <strong>disciplina</strong> é a chave para o sucesso. 
          </p>
        </div>

       
        <div className="about-cards">
          
          
          <div className="info-card">
            <h3>🎓 Formação</h3>
            <p>
              De <strong>Técnico em Mecânica</strong> para a Tecnologia.
            </p>
            <p>
              Atualmente cursando <strong>Análise e Desenvolvimento de Sistemas</strong>. 
            </p>
          </div>

          <div className="info-card">
            <h3>🚀 Sonhos & Aspirações</h3>
            <p>
              O meu maior sonho é atingir um alto nível de proficiência e ser peça-chave em grandes projetos.
            </p>
            <p className="dream-highlight">
              Meta Pessoal: Conhecer os EUA e fazer uma road trip. 
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;