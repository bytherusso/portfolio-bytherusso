import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, Globe, Palette, Database, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const skillCategories = [
  {
    title: "Frontend & UI",
    icon: <Globe size={24} color="#3B82F6" />,
    skills: [
      { name: "React / Vite", level: 95, color: "#61DAFB" },
      { name: "Three.js (3D)", level: 80, color: "#ffffff" },
      { name: "Framer Motion", level: 90, color: "#ec4899" },
      { name: "Tailwind CSS", level: 95, color: "#38bdf8" },
    ]
  },
  {
    title: "Backend & Datos",
    icon: <Server size={24} color="#10B981" />,
    skills: [
      { name: "Node.js", level: 85, color: "#68a063" },
      { name: "Firebase", level: 80, color: "#FFCA28" },
      { name: "SQL / NoSQL", level: 75, color: "#cbd5e1" },
    ]
  },
  {
    title: "Diseño & Herramientas",
    icon: <Palette size={24} color="#F43F5E" />,
    skills: [
      { name: "Figma", level: 90, color: "#F24E1E" },
      { name: "Adobe Suite", level: 85, color: "#FF0000" },
      { name: "Git / GitHub", level: 88, color: "#ffffff" },
    ]
  }
];

const AllSkills = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={{ background: 'var(--bg-main)', minHeight: '100vh', paddingBottom: '80px' }}>
      <Navbar />

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '120px 20px 0' }}>
        
        {/* HEADER */}
        <div style={{ marginBottom: '60px' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '20px' }}>
                <ArrowLeft size={20} /> Volver al Inicio
            </Link>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', lineHeight: '1', color: 'white' }}>
                ARSENAL <span style={{ color: 'var(--accent-purple)' }}>TÉCNICO</span>
            </h1>
        </div>

        {/* CATEGORÍAS */}
        <div style={{ display: 'grid', gap: '50px' }}>
            {skillCategories.map((cat, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '12px' }}>{cat.icon}</div>
                        <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)' }}>{cat.title}</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                        {cat.skills.map((skill, j) => (
                            <div key={j} style={{ 
                                background: 'var(--bg-secondary)', 
                                padding: '20px', 
                                borderRadius: '16px',
                                border: '1px solid rgba(255,255,255,0.05)',
                                position: 'relative', overflow: 'hidden'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{skill.name}</span>
                                    <span style={{ color: skill.color, fontWeight: 'bold' }}>{skill.level}%</span>
                                </div>
                                {/* Barra de Progreso */}
                                <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}>
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${skill.level}%` }}
                                        transition={{ duration: 1.5, delay: 0.5 }}
                                        style={{ height: '100%', background: skill.color, borderRadius: '3px', boxShadow: `0 0 10px ${skill.color}` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default AllSkills;