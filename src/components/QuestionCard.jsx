import { motion } from 'framer-motion';

const QuestionCard = ({ onYes }) => {
  return (
    <motion.div 
      className="question-card"
      initial={{ scale: 0.8, opacity: 0, y: 50 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 1.1, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        className="question-hearts"
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        💕
      </motion.div>
      
      <motion.h1 
        className="question-title"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        Will you be my Valentine?
      </motion.h1>
      
      <motion.p 
        className="question-from"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        - Gian 💝
      </motion.p>
      
      <motion.div 
        className="buttons-container"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <motion.button
          className="yes-button"
          onClick={onYes}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          JA natürlich 💖
        </motion.button>
        
        <motion.button
          className="yes-button yes-button-alt"
          onClick={onYes}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          SI mi amor 💕
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default QuestionCard;
