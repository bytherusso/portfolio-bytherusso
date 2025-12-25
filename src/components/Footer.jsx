import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Wallet, Bitcoin, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  // Función para volver arriba suavemente
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: 'black', borderTop: '1px solid rgba(255,255,255,0.1)', padding: '80px 20px 40px', position: 'relative', overflow: 'hidden' }}>
      
      {/* Luz ambiental decorativa */}
      <div style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '200px', background: 'var(--accent-purple)', filter: 'blur(150px)', opacity: 0.15, zIndex: 0 }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '50px', marginBottom: '60px' }}>
          
          {/* COLUMNA 1: IDENTIDAD & FRASE */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: 'white', marginBottom: '20px' }}>
              PORTFOLIO<span style={{ color: 'var(--accent-cyan)' }}>.</span>
            </h3>
            <p style={{ color: '#a3a3a3', lineHeight: '1.6', fontSize: '1.1rem', marginBottom: '30px' }}>
              "Tu negocio no puede permitirse ser aburrido. Construyamos una experiencia digital que destaque en el caos."
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              {[<Github />, <Linkedin />, <Twitter />].map((icon, i) => (
                <motion.a 
                  key={i} href="#" 
                  whileHover={{ y: -5, color: 'white' }}
                  style={{ color: '#666', cursor: 'pointer', transition: '0.3s' }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* COLUMNA 2: NAVEGACIÓN */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 'bold', marginBottom: '25px', letterSpacing: '1px' }}>EXPLORAR</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {['Inicio', 'Proyectos', 'Habilidades', 'Contacto'].map((item, i) => (
                <li key={i}>
                  <Link to={item === 'Inicio' ? '/' : `/${item.toLowerCase()}`} style={{ color: '#a3a3a3', textDecoration: 'none', transition: '0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-cyan)'} onMouseLeave={(e) => e.target.style.color = '#a3a3a3'}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMNA 3: PAGOS & LEGAL */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 'bold', marginBottom: '25px', letterSpacing: '1px' }}>MÉTODOS DE PAGO</h4>
            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '20px' }}>Flexibilidad total para clientes internacionales.</p>
            
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              
              {/* BINANCE BADGE */}
              <div style={{ 
                display: 'flex', alignItems: 'center', gap: '8px', 
                background: 'rgba(243, 186, 47, 0.1)', border: '1px solid rgba(243, 186, 47, 0.3)', 
                padding: '10px 15px', borderRadius: '12px', color: '#F3BA2F', fontWeight: 'bold' 
              }}>
                <Bitcoin size={20} /> BINANCE
              </div>

              {/* PAYPAL BADGE */}
              <div style={{ 
                display: 'flex', alignItems: 'center', gap: '8px', 
                background: 'rgba(0, 112, 186, 0.1)', border: '1px solid rgba(0, 112, 186, 0.3)', 
                padding: '10px 15px', borderRadius: '12px', color: '#0070BA', fontWeight: 'bold' 
              }}>
                <Wallet size={20} /> PAYPAL
              </div>

            </div>
          </div>
        </div>

        {/* BARRA INFERIOR */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <span style={{ color: '#444', fontSize: '0.9rem' }}>© 2025 Tu Nombre. Todos los derechos reservados.</span>
          
          <button 
            onClick={scrollToTop}
            style={{ 
              background: 'var(--bg-secondary)', border: '1px solid rgba(255,255,255,0.1)', 
              color: 'white', width: '40px', height: '40px', borderRadius: '10px', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' 
            }}
          >
            <ArrowUp size={20} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;