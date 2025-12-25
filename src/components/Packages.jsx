import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Rocket, Shield } from 'lucide-react';

// --- CONFIGURACIÓN DE TUS PAQUETES ---
// Edita solo lo que está entre comillas
const plans = [
  {
    name: "Landing Page", // O "Básico"
    price: "$XXX",        // <--- PON TU PRECIO AQUÍ
    desc: "Ideal para portafolios, promociones o validar una idea.",
    features: [
      "Diseño en 1 sola página (One-Page)", 
      "Adaptable a Móviles", 
      "Botón de WhatsApp", 
      "Formulario de Contacto"
    ],
    color: "#06b6d4", // Cian
    icon: <Zap size={24} />
  },
  {
    name: "Sitio Corporativo", // O "Negocios"
    price: "$XXX",             // <--- PON TU PRECIO AQUÍ
    desc: "Sitio web completo de varias páginas para empresas.",
    features: [
      "Inicio + 3 Páginas Internas", 
      "Blog o Noticias", 
      "Optimización SEO Google", 
      "Panel para editar textos"
    ],
    color: "#8b5cf6", // Violeta (Destacado)
    popular: true,    // Este es el que sale resaltado
    icon: <Rocket size={24} />
  },
  {
    name: "E-Commerce", // O "Tienda Online"
    price: "$XXX",      // <--- PON TU PRECIO AQUÍ
    desc: "Ventas automatizadas las 24 horas.",
    features: [
      "Catálogo de Productos", 
      "Carrito de Compras", 
      "Pagos con Tarjeta/Zelle/PagoMóvil", 
      "Panel de Pedidos"
    ],
    color: "#ec4899", // Rosa
    icon: <Shield size={24} />
  }
];

const Packages = () => {
  return (
    <section id="paquetes" style={{ padding: '120px 20px', background: 'var(--bg-main)', position: 'relative' }}>
      
      {/* Fondo decorativo sutil */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80%', height: '80%', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 70%)', zIndex: 0 }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', color: 'white', lineHeight: 1 }}>
            PLANES A TU <span style={{ color: 'var(--accent-pink)' }}>MEDIDA</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '15px' }}>
            Soluciones digitales con la calidad que tu marca merece.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', alignItems: 'center' }}>
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -15 }}
              style={{
                background: plan.popular ? 'rgba(19, 19, 19, 0.8)' : 'rgba(255, 255, 255, 0.02)',
                border: `2px solid ${plan.popular ? plan.color : 'rgba(255,255,255,0.05)'}`,
                borderRadius: '30px',
                padding: '40px',
                position: 'relative',
                backdropFilter: 'blur(20px)',
                boxShadow: plan.popular ? `0 20px 60px -20px ${plan.color}30` : 'none'
              }}
            >
              {plan.popular && (
                <div style={{ 
                  position: 'absolute', top: '-18px', left: '50%', transform: 'translateX(-50%)',
                  background: plan.color, color: 'white', padding: '8px 20px', borderRadius: '50px',
                  fontSize: '0.85rem', fontWeight: '900', letterSpacing: '1px', textTransform: 'uppercase',
                  boxShadow: `0 5px 20px ${plan.color}50`
                }}>
                  Más Popular
                </div>
              )}

              <div style={{ 
                width: '60px', height: '60px', borderRadius: '15px', background: `${plan.color}20`, 
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: plan.color, marginBottom: '25px'
              }}>
                {plan.icon}
              </div>

              <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', marginBottom: '5px' }}>{plan.name}</h3>
              <p style={{ color: '#888', fontSize: '0.95rem', marginBottom: '25px', minHeight: '45px' }}>{plan.desc}</p>
              
              <div style={{ fontSize: '3rem', fontWeight: '900', color: 'white', marginBottom: '30px', letterSpacing: '-1px' }}>
                {plan.price}
              </div>

              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '40px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {plan.features.map((feat, j) => (
                  <li key={j} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', color: '#ccc', fontSize: '0.95rem' }}>
                    <Check size={18} color={plan.color} style={{ marginTop: '3px' }} /> {feat}
                  </li>
                ))}
              </ul>

              <a href="#contacto" style={{ 
                display: 'block', textAlign: 'center', padding: '18px', 
                background: plan.popular ? plan.color : 'transparent',
                border: plan.popular ? 'none' : '1px solid rgba(255,255,255,0.2)',
                color: 'white', borderRadius: '16px', textDecoration: 'none', fontWeight: 'bold',
                transition: '0.3s',
                boxShadow: plan.popular ? `0 10px 30px -10px ${plan.color}60` : 'none'
              }}>
                Cotizar Ahora
              </a>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Packages;