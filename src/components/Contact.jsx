import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, MapPin, Send, CheckCircle, ArrowRight, Github, Linkedin, MessageCircle } from 'lucide-react';

const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState('idle');

  // --- CONFIGURACIÓN DE TUS CREDENCIALES ---
  // Rellena esto con los datos que sacaste de EmailJS
  const SERVICE_ID = 'service_46extwc';   // Ej: 'service_xq9...'
  const TEMPLATE_ID = 'template_7y1aj7t'; // Ej: 'template_mp2...'
  const PUBLIC_KEY = 'pQS3uSC3WYG-uXvui';   // Ej: 'user_8s2...'
  
  // --- CONFIGURACIÓN WHATSAPP ---
  const WHATSAPP_NUMBER = '584120307816'; // Tu número con código de país (Sin +)
  const WHATSAPP_MESSAGE = 'Hola, vi tu portafolio y me interesa cotizar un proyecto.';

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatus('success');
        formRef.current.reset();
        setTimeout(() => setStatus('idle'), 4000);
      }, (error) => {
        console.error(error);
        setStatus('error');
      });
  };

  return (
    <section id="contacto" style={{ padding: '100px 20px', background: '#050505', position: 'relative' }}>
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px', alignItems: 'start' }}>
        
        {/* --- IZQUIERDA: INFO + WHATSAPP --- */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
             <div style={{ width: '40px', height: '2px', background: 'var(--accent)' }}></div>
             <span style={{ color: 'var(--accent)', fontWeight: '600', letterSpacing: '1px' }}>CONTACTO</span>
          </div>
          
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', lineHeight: '1.1', marginBottom: '30px', color: 'white' }}>
            Hablemos de tu <br /> <span style={{ color: '#555' }}>próximo proyecto.</span>
          </h2>
          
          <p style={{ color: '#aaa', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '40px', maxWidth: '450px' }}>
            ¿Prefieres una respuesta inmediata o tienes una duda rápida? Escríbeme directo al WhatsApp.
          </p>

          {/* BOTÓN WHATSAPP DESTACADO */}
          <motion.a 
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              background: '#25D366', // Verde WhatsApp Oficial
              color: 'white',
              padding: '15px 30px',
              borderRadius: '50px',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '1.1rem',
              marginBottom: '50px',
              boxShadow: '0 10px 20px rgba(37, 211, 102, 0.2)'
            }}
          >
            <MessageCircle size={24} />
            Chat en WhatsApp
          </motion.a>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={iconBoxStyle}><Mail size={24} color="white" /></div>
              <div>
                <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '4px' }}>Correo Electrónico</p>
                <a href="mailto:bytherusso@gmail.com" style={{ color: 'white', textDecoration: 'none', fontSize: '1.1rem', fontWeight: '500' }}>bytherusso@gmail.com</a>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={iconBoxStyle}><MapPin size={24} color="white" /></div>
              <div>
                <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '4px' }}>Ubicación</p>
                <p style={{ color: 'white', fontSize: '1.1rem', fontWeight: '500' }}>Remoto / Venezuela</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* --- DERECHA: FORMULARIO SÓLIDO --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '24px',
            padding: '40px',
            backdropFilter: 'blur(10px)'
          }}
        >
          <form ref={formRef} onSubmit={sendEmail} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ color: 'white', marginBottom: '10px' }}>O envíame un correo detallado:</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={labelStyle}>Tu Nombre</label>
              <input type="text" name="user_name" placeholder="Ej. Juan Pérez" required style={inputSolidStyle} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={labelStyle}>Tu Email</label>
              <input type="email" name="user_email" placeholder="juan@empresa.com" required style={inputSolidStyle} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={labelStyle}>Tu Mensaje</label>
              <textarea name="message" rows="4" placeholder="Cuéntame los detalles..." required style={inputSolidStyle}></textarea>
            </div>

            <motion.button 
              disabled={status === 'sending' || status === 'success'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                marginTop: '10px',
                padding: '18px',
                borderRadius: '12px',
                background: status === 'success' ? '#10b981' : 'var(--accent)',
                color: 'white',
                border: 'none',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                transition: 'background 0.3s'
              }}
            >
              {status === 'idle' && <>Enviar Correo <ArrowRight size={18} /></>}
              {status === 'sending' && "Enviando..."}
              {status === 'success' && <>¡Mensaje Enviado! <CheckCircle size={18} /></>}
              {status === 'error' && "Error, intenta de nuevo"}
            </motion.button>

          </form>
        </motion.div>

      </div>
    </section>
  );
};

// --- ESTILOS AUXILIARES ---
const iconBoxStyle = { width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.05)' };
const labelStyle = { color: '#ccc', fontSize: '0.9rem', fontWeight: '500', marginLeft: '4px' };
const inputSolidStyle = { background: 'rgba(0,0,0,0.3)', border: '1px solid #333', borderRadius: '10px', padding: '16px', color: 'white', fontFamily: 'var(--font-body)', fontSize: '1rem', outline: 'none', transition: 'border-color 0.3s, background 0.3s', width: '100%' };

export default Contact;