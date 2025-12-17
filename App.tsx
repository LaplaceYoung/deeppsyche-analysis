import React, { useState } from 'react';
import { Landing } from './components/Landing';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';
import { ScreenState, Language } from './types';
import { QUESTIONS } from './constants';
import { Activity } from 'lucide-react';

const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenState>('landing');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [language, setLanguage] = useState<Language>('en');

  const startQuiz = () => {
    setScreen('quiz');
  };

  const handleQuizComplete = (finalAnswers: Record<string, number>) => {
    setAnswers(finalAnswers);
    setScreen('analyzing');
    // Simulate calculation delay for dramatic effect
    setTimeout(() => {
      setScreen('results');
    }, 2000);
  };

  const resetApp = () => {
    setAnswers({});
    setScreen('landing');
  };

  return (
    <div className="min-h-screen bg-background text-text font-sans antialiased selection:bg-primary/30 selection:text-white">
      {screen === 'landing' && (
        <Landing 
          onStart={startQuiz} 
          language={language}
          setLanguage={setLanguage}
        />
      )}

      {screen === 'quiz' && (
        <Quiz 
          questions={QUESTIONS} 
          onComplete={handleQuizComplete} 
          onExit={resetApp}
          language={language}
        />
      )}

      {screen === 'analyzing' && (
        <div className="min-h-screen flex flex-col items-center justify-center space-y-6 animate-fade-in">
           <div className="relative">
             <div className="w-16 h-16 border-t-2 border-primary rounded-full animate-spin"></div>
             <Activity className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-primary" />
           </div>
           <p className="text-sm tracking-[0.3em] text-neutral-500 uppercase animate-pulse">
             {language === 'en' ? 'Calculating Geometry...' : '正在计算几何模型...'}
           </p>
        </div>
      )}

      {screen === 'results' && (
        <Results 
          answers={answers} 
          onReset={resetApp} 
          language={language}
        />
      )}
    </div>
  );
};

export default App;
