import React from 'react';
import './SkillsSection.css';

const SkillsSection = () => {
  const skills = [
    {
      id: 1,
      title: "</> HTML, CSS e JS",
      description: "Desenvolvimento front-end, formatação de sites, estilos, formatação de imagens."
    },
    {
      id: 2,
      title: "💡 Criatividade",
      description: "Propor soluções diferentes e práticas para o dia-a-dia."
    },
    {
      id: 3,
      title: "🗣️ Comunicação Clara",
      description: "Sempre uso de comunicação clara e direta com meus colegas."
    },
    {
      id: 4,
      title: "📚 Aprendizado Constante",
      description: "Minha jornada é movida pela curiosidade e pelo desejo de aprender algo novo todo dia."
    }
  ];

  return (
    <section className="skills-container">
      <h2 className="section-title">Minhas Habilidades</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.id} className="skill-card">
            <div className="card-content">
              <h3 className="skill-title">{skill.title}</h3>
              <p className="skill-description">{skill.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;