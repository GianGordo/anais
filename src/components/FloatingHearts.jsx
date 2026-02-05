import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);
  
  useEffect(() => {
    // Generate initial hearts
    const initialHearts = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
      size: 15 + Math.random() * 25,
      opacity: 0.3 + Math.random() * 0.4,
    }));
    setHearts(initialHearts);
  }, []);

  return (
    <div className="floating-hearts-container">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="floating-heart"
          initial={{ 
            x: `${heart.x}vw`, 
            y: '110vh',
            opacity: 0 
          }}
          animate={{ 
            y: '-10vh',
            opacity: [0, heart.opacity, heart.opacity, 0]
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear'
          }}
          style={{
            fontSize: heart.size,
            position: 'absolute',
            left: 0,
            pointerEvents: 'none',
          }}
        >
          💕
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
