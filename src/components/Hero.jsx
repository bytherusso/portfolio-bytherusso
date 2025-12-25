import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import NeonShapes from './NeonShapes'; // <--- IMPORTAMOS EL FONDO NUEVO

const Hero = () => {
  return (
    <section id="hero" style={{
      height: '100vh',
      display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      background: 'var(--bg-main)'
    }}>
      
      {/* 1. FONDO DE LUZ NEÓN ANIMADO */}
      <NeonShapes /> 

      <div style={{ zIndex: 2, textAlign: 'center', maxWidth: '800px', padding: '0 20px' }}>
        
        {/* Badge pequeño */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ 
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(139, 92, 246, 0.1)', // Violeta muy sutil
            border: '1px solid rgba(139, 92, 246, 0.2)',
            padding: '8px 16px', borderRadius: '30px',
            marginBottom: '25px', color: 'var(--accent-cyan)', fontWeight: '500', fontSize: '0.9rem'
          }}
        >
          <span style={{ display: 'block', width: '8px', height: '8px', background: 'var(--accent-cyan)', borderRadius: '50%', boxShadow: '0 0 10px var(--accent-cyan)' }}></span>
          Portfolio 2025 // Ingeniero & Creativo
        </motion.div>

        {/* TÍTULO HÍBRIDO ACTUALIZADO */}
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ 
            fontFamily: 'var(--font-heading)', // Fuente Outfit (Moderna)
            fontSize: 'clamp(3.5rem, 8vw, 6rem)', 
            fontWeight: '900',
            lineHeight: '0.65',
            marginBottom: '20px',
            letterSpacing: '-2px'
          }}
        >
          DISEÑO NIVEL <br />
          
          {/* NUEVO ESTILO: SERIO, MODERNO Y ROJO */}
          <span style={{ 
            // Ya no usamos font-graffiti. Heredará 'Outfit' pero extra grueso.
            fontWeight: '900', 
            textTransform: 'uppercase', // Asegura que se vea imponente
            
            // Nuevo Degradado "Plasma Rojo"
            background: 'linear-gradient(to right, #dc2626 20%, #f97316 100%)', 
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            
            // Resplandor rojo intenso
            filter: 'drop-shadow(0 0 40px rgba(220, 38, 38, 0.6))', 
            
            display: 'inline-block',
            // Eliminamos la rotación para que se vea serio y estable
            transform: 'translateY(10px)', 
            padding: '10px'
          }}>
            LEGENDARIO
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 40px', lineHeight: '1.6' }}
        >
          La fusión exacta entre la precisión de la ingeniería y el caos del arte digital. Creo experiencias web que no se olvidan.
        </motion.p>

        {/* BOTÓN ACTUALIZADO (ROJO -> MORADO) */}
        <motion.a
          href="#proyectos"
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(220, 38, 38, 0.6)' }} // Resplandor rojo al pasar el mouse
          whileTap={{ scale: 0.98 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            
            // EL CAMBIO DE COLOR ESTÁ AQUÍ:
            background: 'linear-gradient(135deg, #dc2626 0%, #db7210ff 100%)', // De Rojo Intenso a Violeta
            
            color: 'white', textDecoration: 'none',
            padding: '18px 36px', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '12px',
            
            // Sombra rojiza para que combine
            boxShadow: '0 10px 20px -10px rgba(220, 38, 38, 0.5)',
            
            border: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          EXPLORAR MI TRABAJO <ArrowRight size={20} />
        </motion.a>
      </div>

      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
        style={{ position: 'absolute', bottom: '30px', color: 'var(--text-muted)' }}
      >
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown size={32} opacity={0.6} />
        </motion.div>
      </motion.div>

    </section>
  );
};

export default Hero;