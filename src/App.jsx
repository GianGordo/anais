import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import FloatingHearts from './components/FloatingHearts';
import LandingPage from './components/LandingPage';
import QuestionCard from './components/QuestionCard';
import Celebration from './components/Celebration';
import './App.css';

function App() {
  const [stage, setStage] = useState('landing'); // landing, question, celebration

  const handleContinue = () => {
    setStage('question');
  };

  const handleYes = () => {
    setStage('celebration');
  };

  return (
    <div className="app">
      <FloatingHearts />
      
      <AnimatePresence mode="wait">
        {stage === 'landing' && (
          <LandingPage key="landing" onContinue={handleContinue} />
        )}
        
        {stage === 'question' && (
          <QuestionCard 
            key="question" 
            onYes={handleYes}
          />
        )}
        
        {stage === 'celebration' && (
          <Celebration key="celebration" />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
