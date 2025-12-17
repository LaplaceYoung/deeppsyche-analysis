import React, { useState, useEffect } from 'react';
import { Question, Language } from '../types';
import { Button } from './ui/Button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../utils';

interface QuizProps {
  questions: Question[];
  onComplete: (answers: Record<string, number>) => void;
  onExit: () => void;
  language: Language;
}

export const Quiz: React.FC<QuizProps> = ({ questions, onComplete, onExit, language }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [animating, setAnimating] = useState(false);

  // 1: Strongly Disagree, 2: Disagree, 3: Neutral, 4: Agree, 5: Strongly Agree
  const options = [
    { val: 1, label: { en: 'Strongly Disagree', zh: '强烈反对' } },
    { val: 2, label: { en: 'Disagree', zh: '反对' } },
    { val: 3, label: { en: 'Neutral', zh: '中立' } },
    { val: 4, label: { en: 'Agree', zh: '同意' } },
    { val: 5, label: { en: 'Strongly Agree', zh: '强烈同意' } },
  ];

  const handleAnswer = (val: number) => {
    setAnswers(prev => ({ ...prev, [questions[currentIdx].id]: val }));
    
    if (currentIdx < questions.length - 1) {
      triggerTransition('forward', () => setCurrentIdx(prev => prev + 1));
    } else {
      onComplete({ ...answers, [questions[currentIdx].id]: val });
    }
  };

  const handleBack = () => {
    if (currentIdx > 0) {
      triggerTransition('backward', () => setCurrentIdx(prev => prev - 1));
    } else {
      onExit();
    }
  };

  const triggerTransition = (dir: 'forward' | 'backward', callback: () => void) => {
    setAnimating(true);
    setDirection(dir);
    setTimeout(() => {
      callback();
      setAnimating(false);
    }, 300);
  };

  const currentQuestion = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;

  const t = {
    question: language === 'en' ? 'Question' : '问题',
    back: language === 'en' ? 'Back' : '返回',
    hint: language === 'en' ? 'Select an option to continue' : '请选择一项以继续'
  };

  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      {/* Enhanced Progress Bar */}
      <div className="w-full h-2 bg-surface sticky top-0 z-50">
        <div 
          className="h-full bg-primary transition-all duration-500 ease-out shadow-[0_0_10px_rgba(99,102,241,0.5)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 max-w-3xl mx-auto w-full">
        
        {/* Question Counter */}
        <div className="text-neutral-500 text-sm font-sans tracking-widest mb-8 uppercase">
          {t.question} {currentIdx + 1} / {questions.length}
        </div>

        {/* Question Text with Animation */}
        <div 
          className={cn(
            "min-h-[160px] flex items-center justify-center transition-all duration-300 ease-in-out transform",
            animating && direction === 'forward' ? '-translate-y-4 opacity-0' : 'translate-y-0 opacity-100',
            animating && direction === 'backward' ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
          )}
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-center text-text leading-tight">
            "{currentQuestion.text[language]}"
          </h2>
        </div>

        {/* Options */}
        <div className="w-full max-w-xl grid gap-3 mt-12">
          {options.map((opt) => (
            <button
              key={opt.val}
              onClick={() => handleAnswer(opt.val)}
              className={cn(
                "w-full p-4 border rounded transition-all duration-200 text-left flex justify-between items-center group",
                answers[currentQuestion.id] === opt.val 
                  ? "border-primary bg-primary/10 text-primary-content"
                  : "border-neutral-800 bg-surface/50 text-neutral-400 hover:border-neutral-600 hover:bg-surface hover:text-neutral-200"
              )}
            >
              <span className="text-sm tracking-wide font-medium">{opt.label[language]}</span>
              <div className={cn(
                "w-3 h-3 rounded-full border border-current transition-all",
                answers[currentQuestion.id] === opt.val ? "bg-primary" : "bg-transparent group-hover:scale-110"
              )} />
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between w-full max-w-xl mt-8">
          <Button variant="ghost" size="sm" onClick={handleBack} className="flex items-center gap-2 text-neutral-500">
            <ArrowLeft className="w-4 h-4" /> {t.back}
          </Button>
          <div className="text-xs text-neutral-700 flex items-center">
             {t.hint}
             <ArrowRight className="w-3 h-3 ml-2 opacity-50" />
          </div>
        </div>

      </div>
    </div>
  );
};
