import React from 'react';
import './ContactModal.css';

const ContactModal = ({ onClose }) => {
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Obrigado pela mensagem! (Isto é uma simulação)");
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>

      <div className="modal-container" onClick={handleModalClick}>
        
        <button className="close-btn" onClick={onClose}>&times;</button>
        
        <h2>Fale Comigo</h2>
        <p>Preencha os dados abaixo para enviar uma mensagem.</p>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nome</label>
            <input type="text" id="name" placeholder="Seu nome" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="seu@email.com" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Mensagem</label>
            <textarea id="message" rows="4" placeholder="Sua mensagem..." required></textarea>
          </div>
          
          <button type="submit" className="submit-btn">Enviar Mensagem</button>
        </form>

      </div>
    </div>
  );
};

export default ContactModal;