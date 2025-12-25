import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

// Aquí podrías tener una lista MÁS LARGA de proyectos
const projects = [
  { id: 1, title: "FigmaPro React", category: "SaaS", img: "linear-gradient(to right, #4c1d95, #000)" },
  { id: 2, title: "E-Commerce UI", category: "Dashboard", img: "linear-gradient(to right, #be123c, #000)" },
  { id: 3, title: "Landing 3D", category: "WebGL", img: "linear-gradient(to right, #1e40af, #000)" },
  // ... agrega más proyectos aquí
];

const AllProjects = () => {
  // Truco: Al cargar la página, ir arriba automáticamente
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={{ background: 'var(--bg-main)', minHeight: '100vh', paddingBottom: '50px' }}>
      <Navbar />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '120px 20px 0' }}>
        
        {/* ENCABEZADO */}
        <div style={{ marginBottom: '60px' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '20px' }}>
                <ArrowLeft size={20} /> Volver al Inicio
            </Link>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', lineHeight: '0.9', color: 'white' }}>
                GALERÍA DE <br /> <span style={{ color: 'var(--accent-cyan)' }}>PROYECTOS</span>
            </h1>
        </div>

        {/* GRID DE PROYECTOS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {projects.map((item, index) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    style={{ 
                        height: '300px', 
                        background: item.img, 
                        borderRadius: '20px', 
                        padding: '30px',
                        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                        border: '1px solid rgba(255,255,255,0.1)',
                        cursor: 'pointer'
                    }}
                    whileHover={{ scale: 1.02, border: '1px solid var(--accent-cyan)' }}
                >
                    <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{item.category}</span>
                    <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', margin: '5px 0 15px' }}>{item.title}</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}>
                        Ver Detalles <ExternalLink size={16} />
                    </div>
                </motion.div>
            ))}
        </div>

      </div>
    </div>
  );
};

export default AllProjects;