import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom'; // Importante para la navegación
import { Code2, Mail, Briefcase, Sparkles, Menu, X, Zap, Home } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation(); // Para saber en qué página estamos

  // Detectar móvil
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Configuración de los enlaces
  const links = [
    { name: 'Inicio', path: '/', icon: <Home size={18} />, type: 'page' },
    { name: 'Proyectos', path: '/proyectos', icon: <Briefcase size={18} />, type: 'page' },
    { name: 'Habilidades', path: '/habilidades', icon: <Code2 size={18} />, type: 'page' },
    // Los de abajo siguen siendo secciones en el Home, así que usamos anchors
    { name: 'Paquetes', path: '/#paquetes', icon: <Zap size={18} />, type: 'anchor' },
    { name: 'Contacto', path: '/#contacto', icon: <Mail size={18} />, type: 'anchor' },
  ];

  // Función para cerrar menú y hacer scroll si es necesario
  const handleNavigation = (link) => {
    setIsOpen(false);
    // Si es un anchor y estamos en otra página, React Router lo maneja con el path '/#...'
    // Si estamos en home, el comportamiento nativo del navegador ayuda
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'fixed', top: '20px', left: 0, right: 0, zIndex: 100,
          display: 'flex', justifyContent: 'center', padding: '0 20px'
        }}
      >
        {/* --- CÁPSULA FLOTANTE --- */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          width: '100%', maxWidth: '850px',
          padding: '12px 24px',
          background: 'rgba(15, 15, 15, 0.85)', // Fondo oscuro elegante semi-transparente
          backdropFilter: 'blur(12px)',          // Efecto cristal
          borderRadius: '50px',
          border: '1px solid rgba(255, 255, 255, 0.1)', // Borde sutil
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
        }}>
          
          {/* LOGO */}
          <Link to="/" onClick={() => setIsOpen(false)} style={{ textDecoration: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'white' }}>
              <div style={{ 
                background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-cyan))', 
                borderRadius: '50%', padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' 
              }}>
                <Sparkles size={18} color="white" />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '1.1rem', letterSpacing: '0.5px' }}>
                PORTFOLIO
              </span>
            </div>
          </Link>

          {/* MENÚ DESKTOP */}
          {!isMobile && (
            <div style={{ display: 'flex', gap: '5px' }}>
              {links.map((link) => {
                const isActive = location.pathname === link.path;
                
                return link.type === 'page' ? (
                  // Usamos Link de React Router para páginas
                  <Link 
                    key={link.name} 
                    to={link.path}
                    style={{
                      color: isActive ? 'white' : '#a3a3a3',
                      background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                      textDecoration: 'none', display: 'flex', gap: '8px', alignItems: 'center',
                      fontSize: '0.9rem', fontWeight: '600', padding: '8px 16px', borderRadius: '20px',
                      transition: 'all 0.2s'
                    }}
                  >
                    {link.icon} {link.name}
                  </Link>
                ) : (
                  // Usamos <a> normal para anclas (#contacto)
                  <a 
                    key={link.name} 
                    href={link.path}
                    style={{
                      color: '#a3a3a3', textDecoration: 'none', display: 'flex', gap: '8px', alignItems: 'center',
                      fontSize: '0.9rem', fontWeight: '600', padding: '8px 16px', borderRadius: '20px',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#a3a3a3'}
                  >
                    {link.icon} {link.name}
                  </a>
                );
              })}
            </div>
          )}

          {/* BOTÓN HAMBURGUESA (MÓVIL) */}
          {isMobile && (
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              style={{ background: 'transparent', border: 'none', color: 'white', padding: '5px' }}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>
      </motion.nav>

      {/* --- MENÚ DESPLEGABLE MÓVIL --- */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            style={{
              position: 'fixed', top: '90px', left: '20px', right: '20px', zIndex: 99,
              background: '#1a1a1a', borderRadius: '20px', padding: '20px',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {links.map((link) => (
                link.type === 'page' ? (
                  <Link 
                    key={link.name} 
                    to={link.path}
                    onClick={() => handleNavigation(link)}
                    style={{ 
                      color: 'white', textDecoration: 'none', padding: '15px', borderRadius: '12px',
                      background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '15px',
                      fontWeight: 'bold'
                    }}
                  >
                    {link.icon} {link.name}
                  </Link>
                ) : (
                  <a 
                    key={link.name} 
                    href={link.path}
                    onClick={() => handleNavigation(link)}
                    style={{ 
                      color: 'white', textDecoration: 'none', padding: '15px', borderRadius: '12px',
                      background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '15px',
                      fontWeight: 'bold'
                    }}
                  >
                    {link.icon} {link.name}
                  </a>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;