import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const Celebration = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [celebrationHearts, setCelebrationHearts] = useState([]);

  useEffect(() => {
    // Fire confetti
    const fireConfetti = () => {
      // Heart-shaped confetti burst
      const defaults = {
        spread: 360,
        ticks: 100,
        gravity: 0.5,
        decay: 0.94,
        startVelocity: 30,
        colors: ['#FF69B4', '#FF1493', '#FFB6C1', '#FF85A2', '#E11D48', '#FFC0CB']
      };

      confetti({
        ...defaults,
        particleCount: 50,
        scalar: 1.2,
        shapes: ['circle']
      });

      confetti({
        ...defaults,
        particleCount: 30,
        scalar: 2,
        shapes: ['circle']
      });
    };

    // Multiple bursts
    fireConfetti();
    setTimeout(fireConfetti, 300);
    setTimeout(fireConfetti, 600);
    setTimeout(fireConfetti, 1000);

    // Generate floating hearts for celebration
    const hearts = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 4,
      size: 20 + Math.random() * 30,
      emoji: ['💖', '💕', '💗', '💝', '❤️', '💓'][Math.floor(Math.random() * 6)]
    }));
    setCelebrationHearts(hearts);

    // Show message after initial celebration
    setTimeout(() => setShowMessage(true), 1500);

    // Continuous confetti
    const interval = setInterval(() => {
      confetti({
        particleCount: 10,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF69B4', '#FF1493', '#FFB6C1']
      });
      confetti({
        particleCount: 10,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF69B4', '#FF1493', '#FFB6C1']
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      className="celebration-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Floating hearts background */}
      {celebrationHearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="celebration-heart"
          initial={{ 
            x: `${heart.x}vw`, 
            y: '110vh',
            opacity: 0,
            rotate: 0
          }}
          animate={{ 
            y: '-20vh',
            opacity: [0, 1, 1, 0],
            rotate: [-20, 20, -20]
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeOut'
          }}
          style={{
            fontSize: heart.size,
            position: 'fixed',
            left: 0,
            pointerEvents: 'none',
            zIndex: 1
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}

      <motion.div 
        className="celebration-content"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 200,
          damping: 15,
          delay: 0.2
        }}
      >
        <motion.div
          className="celebration-emoji"
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ 
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🎉💖🎉
        </motion.div>

        <motion.h1
          className="celebration-title"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Letss gooo
        </motion.h1>

        <AnimatePresence>
          {showMessage && (
            <motion.div
              className="sweet-message"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="message-card"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <motion.p className="message-text">
                  Gib mir deine Hand ich will dich anfassen y dame un besito
                </motion.p>
                <motion.p 
                  className="message-text-secondary"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                >
                  Anais tengo un regalito 💝
                </motion.p>
                <motion.p 
                  className="signature"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 0.8 }}
                >
                  <span className="signature-name">din IT Guy</span> 💖
                </motion.p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Celebration;
