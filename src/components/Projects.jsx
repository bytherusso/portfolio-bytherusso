import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Layers, Monitor, ShoppingBag, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    id: 0, 
    title: "FigmaPro React",
    subtitle: "SaaS / Editor Gráfico",
    description: "Editor vectorial matemático con manipulación directa del DOM. Ingeniería pura.",
    icon: <Layers size={40} color="white" />,
    color: "#8b5cf6", // Violeta
    bg: "linear-gradient(135deg, #2e1065 0%, #000000 100%)",
  },
  {
    id: 1,
    title: "E-Commerce UI",
    subtitle: "Dashboard & Ventas",
    description: "Panel de control moderno con modo oscuro y gráficos en tiempo real.",
    icon: <ShoppingBag size={40} color="white" />,
    color: "#ec4899", // Rosa/Magenta
    bg: "linear-gradient(135deg, #be123c 0%, #000000 100%)",
  },
  {
    id: 2,
    title: "Landing 3D",
    subtitle: "Three.js Experience",
    description: "Sitio web inmersivo con modelos 3D interactivos y optimización WebGL.",
    icon: <Monitor size={40} color="white" />,
    color: "#06b6d4", // Cian
    bg: "linear-gradient(135deg, #1e40af 0%, #000000 100%)",
  }
];

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(1); 

  const nextProject = () => {
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  return (
    <section id="proyectos" style={{ 
      padding: '100px 20px', 
      background: 'var(--bg-secondary)', 
      overflow: 'hidden',
      display: 'flex', flexDirection: 'column', alignItems: 'center'
    }}>
      
      {/* TÍTULO */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: '60px', position: 'relative', zIndex: 10 }}
      >
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', marginBottom: '10px', color: 'white' }}>
          PROYECTOS <span style={{ color: 'var(--accent-cyan)' }}>DESTACADOS</span>
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>Desliza para explorar la ingeniería detrás del diseño.</p>
      </motion.div>

      {/* CARRUSEL 3D */}
      <div style={{ 
        position: 'relative', 
        width: '100%', maxWidth: '1200px', 
        height: '550px', 
        display: 'flex', justifyContent: 'center', alignItems: 'center' 
      }}>
        
        {/* BOTÓN IZQUIERDA */}
        <button 
          onClick={prevProject}
          style={{
            position: 'absolute', left: '10px', zIndex: 20,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '50%', width: '50px', height: '50px',
            color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(10px)'
          }}
        >
          <ChevronLeft size={24} />
        </button>

        {/* BOTÓN DERECHA */}
        <button 
          onClick={nextProject}
          style={{
            position: 'absolute', right: '10px', zIndex: 20,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '50%', width: '50px', height: '50px',
            color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(10px)'
          }}
        >
          <ChevronRight size={24} />
        </button>

        {/* LAS TARJETAS */}
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          
          let position = 0; 
          if (index === (activeIndex - 1 + projects.length) % projects.length) position = -1; 
          if (index === (activeIndex + 1) % projects.length) position = 1; 

          const isVisible = isActive || position !== 0;

          return (
            <motion.div
              key={project.id}
              onClick={() => setActiveIndex(index)}
              initial={false}
              animate={{
                x: isActive ? '0%' : position === -1 ? '-60%' : '60%',
                scale: isActive ? 1 : 0.8,
                zIndex: isActive ? 10 : 5,
                opacity: isActive ? 1 : 0.4,
                rotateY: isActive ? 0 : position === -1 ? 15 : -15,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                position: 'absolute',
                width: '100%', maxWidth: '450px',
                height: '100%', maxHeight: '550px',
                cursor: isActive ? 'default' : 'pointer',
                perspective: '1000px',
                display: isVisible ? 'block' : 'none'
              }}
            >
              {/* COMPONENTE TILT CON LA CORRECCIÓN DE BORDES */}
              <Tilt
                tiltEnable={isActive}
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                glareEnable={isActive}
                glareMaxOpacity={0.25} // Ajuste sutil al brillo
                scale={1.02}
                transitionSpeed={2000}
                style={{ 
                  height: '100%', 
                  borderRadius: '24px',
                  overflow: 'hidden', // <--- LA MAGIA: ESTO CORTA EL BRILLO CUADRADO
                  transform: 'translateZ(0)' // Fuerza al navegador a respetar los bordes
                }}
              >
                 {/* CAJA 1: EL "BORDE" EXTERIOR */}
                <div style={{
                  height: '100%',
                  padding: '2px', // Grosor del borde
                  background: isActive ? project.color : 'rgba(255,255,255,0.1)', 
                  borderRadius: '24px',
                  boxShadow: isActive ? `0 0 40px -10px ${project.color}50` : 'none', 
                  transition: 'all 0.3s',
                  overflow: 'hidden'
                }}>
                  
                  {/* CAJA 2: EL CONTENIDO INTERIOR */}
                  <div style={{
                    height: '100%',
                    background: 'rgba(20, 20, 20, 0.95)', 
                    borderRadius: '22px', 
                    display: 'flex', flexDirection: 'column',
                    overflow: 'hidden',
                    backdropFilter: 'blur(20px)',
                  }}>
                    
                    <div style={{ 
                      height: '180px', 
                      background: project.bg,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      position: 'relative'
                    }}>
                      <div style={{
                        background: 'rgba(255,255,255,0.1)',
                        padding: '20px', borderRadius: '50%',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                      }}>
                        {project.icon}
                      </div>
                    </div>

                    <div style={{ padding: '30px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <span style={{ 
                          color: project.color, fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase' 
                        }}>
                          {project.subtitle}
                        </span>
                        <h3 style={{ 
                          fontFamily: 'var(--font-heading)', fontSize: '2rem', marginTop: '10px', marginBottom: '15px', color: 'white' 
                        }}>
                          {project.title}
                        </h3>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '1rem' }}>
                          {project.description}
                        </p>
                      </div>

                      <div style={{ marginTop: '20px' }}>
                        <button style={{
                          background: 'transparent', border: 'none', color: 'white',
                          display: 'flex', alignItems: 'center', gap: '10px',
                          fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer',
                          padding: 0
                        }}>
                          Ver Caso de Estudio <ArrowRight size={18} color={project.color} />
                        </button>
                      </div>
                    </div>

                  </div> 
                </div> 
              </Tilt>
            </motion.div>
          );
        })}
      </div>

      {/* INDICADORES */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
        {projects.map((_, index) => (
          <div 
            key={index}
            onClick={() => setActiveIndex(index)}
            style={{
              width: index === activeIndex ? '30px' : '10px',
              height: '10px',
              borderRadius: '10px',
              background: index === activeIndex ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.2)',
              transition: 'all 0.3s',
              cursor: 'pointer'
            }}
          />
        ))}
      </div>

    </section>
  );
};

export default Projects;