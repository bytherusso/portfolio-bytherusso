import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Database, Terminal, Cpu, Globe } from 'lucide-react';

const skills = [
  { name: "React", level: "Avanzado", icon: <Code2 size={24} color="#61DAFB" /> },
  { name: "JavaScript", level: "Avanzado", icon: <Terminal size={24} color="#F7DF1E" /> },
  { name: "CSS / Tailwind", level: "Experto", icon: <Palette size={24} color="#38BDF8" /> },
  { name: "Figma", level: "Diseño UI", icon: <Globe size={24} color="#F24E1E" /> },
  { name: "Node.js", level: "Básico", icon: <Database size={24} color="#68A063" /> },
  { name: "Git", level: "Control", icon: <Cpu size={24} color="#F05032" /> },
];

const Skills = () => {
  return (
    <section id="habilidades" style={{ padding: '80px 20px', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* TÍTULO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginBottom: '10px' }}>
            ARSENAL TÉCNICO
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>Las herramientas que uso para construir realidades.</p>
        </motion.div>

        {/* GRILLA DE SKILLS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', // Se adapta a cualquier pantalla
          gap: '20px'
        }}>
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring" }} // Efecto rebote al aparecer
              whileHover={{ y: -5, boxShadow: '0 0 15px var(--accent)' }} // Brillo al pasar el mouse
              style={{
                background: 'var(--bg-main)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
                cursor: 'default'
              }}
            >
              <div style={{ 
                background: 'rgba(255,255,255,0.05)', 
                padding: '12px', 
                borderRadius: '50%',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                {skill.icon}
              </div>
              <h3 style={{ fontWeight: '600', fontSize: '1rem' }}>{skill.name}</h3>
              <span style={{ 
                fontSize: '0.75rem', 
                color: 'var(--text-muted)', 
                textTransform: 'uppercase', 
                letterSpacing: '1px',
                background: 'rgba(255,255,255,0.03)',
                padding: '4px 8px',
                borderRadius: '4px'
              }}>
                {skill.level}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;