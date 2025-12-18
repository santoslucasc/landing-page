import React from 'react';
import './Footer.css';

const Footer = ({ onContactClick }) => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <h2>Vamos construir algo juntos?</h2>
        <p>Estou disponível para novos desafios e projetos.</p>
        
        <button className="contact-btn" onClick={onContactClick}>
          Entre em contato
        </button>

        <div className="social-links">
          <a href="mailto:santoslucasc@icloud.com" className="link-item">
            ✉️ santoslucasc@icloud.com
          </a>
          <a href="https://linkedin.com/in/santoslucasc" target="_blank" rel="noreferrer" className="link-item">
            🔗 linkedin.com/in/santoslucasc
          </a>
        </div>
        
        <p className="copyright">© 2025 Lucas Gabriel. Feito com React.</p>
      </div>
    </footer>
  );
};

export default Footer;