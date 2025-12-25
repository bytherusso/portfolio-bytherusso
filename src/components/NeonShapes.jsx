import React from 'react';
import { motion } from 'framer-motion';

// Definimos orbes de luz en lugar de formas sólidas
const shapes = [
  // Orbe Violeta Grande (Arriba Izquierda)
  { color: 'var(--accent-purple)', size: 400, x: '-10%', y: '-10%', blur: 150, delay: 0 },
  // Orbe Cian (Medio Derecha)
  { color: 'var(--accent-cyan)', size: 300, x: '80%', y: '40%', blur: 120, delay: 2 },
  // Orbe Rosa Pequeño (Abajo Centro)
  { color: 'var(--accent-pink)', size: 250, x: '30%', y: '80%', blur: 100, delay: 1 },
];

const NeonShapes = () => {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
      overflow: 'hidden', pointerEvents: 'none', zIndex: 0,
      opacity: 0.6 // Controla la intensidad global del fondo
    }}>
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          animate={{ 
            x: [0, 30, -30, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.2, 0.9, 1]
          }}
          transition={{ 
            duration: 15 + Math.random() * 5, // Movimiento muy lento y elegante
            repeat: Infinity, 
            ease: "easeInOut",
            delay: shape.delay 
          }}
          style={{
            position: 'absolute',
            left: shape.x,
            top: shape.y,
            width: shape.size,
            height: shape.size,
            borderRadius: '50%',
            background: shape.color,
            filter: `blur(${shape.blur}px)`, // El secreto de la elegancia: mucho desenfoque
            opacity: 0.5 // Transparencia individual
          }}
        />
      ))}
      
      {/* Una capa de ruido sutil encima para textura premium (Opcional) */}
      <div style={{
         position: 'absolute', inset: 0,
         backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 256 256%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27noiseFilter%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.65%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23noiseFilter)%27 opacity=%270.05%27/%3E%3C/svg%3E")',
         opacity: 0.3,
         mixBlendMode: 'overlay'
      }}></div>
    </div>
  );
};

export default NeonShapes;