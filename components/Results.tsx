import React, { useMemo, useState } from 'react';
import { AnalysisResult, Dimension, Language, KinkCharacter } from '../types';
import { DIMENSIONS, QUESTIONS, KINK_CHARACTERS } from '../constants';
import { calculateScore, calculateKinkScore, cn } from '../utils';
import { RadarChartComponent } from './RadarChart';
import { Button } from './ui/Button';
import { Download, RefreshCw, Trash2, ShieldAlert } from 'lucide-react';

interface ResultsProps {
  answers: Record<string, number>;
  onReset: () => void;
  language: Language;
}

export const Results: React.FC<ResultsProps> = ({ answers, onReset, language }) => {
  const [showPanicConfirm, setShowPanicConfirm] = useState(false);

  // Calculate Scores
  const results: AnalysisResult[] = useMemo(() => {
    return DIMENSIONS.map(dim => {
      let rawScore = 0;
      let maxPossible = 0;

      QUESTIONS.forEach(q => {
        const weight = q.weights[dim.id];
        if (weight !== undefined) {
          const userVal = answers[q.id] || 3; // default to neutral if missing
          rawScore += calculateScore(userVal, weight);
          maxPossible += Math.abs(weight) * 2; // Max deviation is 2 (e.g. 5-3=2 or 1-3=-2)
        }
      });

      // Normalize to 0-100
      const normalized = maxPossible > 0 
        ? ((rawScore + maxPossible) / (2 * maxPossible)) * 100 
        : 50;
      
      const isPositive = normalized > 50;
      
      return {
        dimensionId: dim.id,
        score: rawScore,
        normalizedScore: Math.round(normalized),
        // Select the correct localized label based on the score
        label: isPositive ? dim.positiveLabel[language] : dim.negativeLabel[language]
      };
    });
  }, [answers, language]);

  // Calculate Global Kink Score and Character
  const kinkProfile = useMemo(() => {
    const score = calculateKinkScore(answers);
    const character = KINK_CHARACTERS.find(c => score >= c.minScore && score <= c.maxScore) || KINK_CHARACTERS[KINK_CHARACTERS.length - 1];
    return { score, character };
  }, [answers]);

  // Determine Archetype (Dimension with most extreme deviation from 50)
  const archetype = useMemo(() => {
    let maxDeviation = -1;
    let dominantDim: Dimension | null = null;
    let isPositive = true;

    results.forEach(res => {
      const deviation = Math.abs(res.normalizedScore - 50);
      if (deviation > maxDeviation) {
        maxDeviation = deviation;
        dominantDim = DIMENSIONS.find(d => d.id === res.dimensionId) || null;
        isPositive = res.normalizedScore >= 50;
      }
    });

    return {
      title: isPositive ? dominantDim?.positiveLabel[language] : dominantDim?.negativeLabel[language],
      description: isPositive ? dominantDim?.positiveDesc[language] : dominantDim?.negativeDesc[language],
      dimensionName: dominantDim?.name[language]
    };
  }, [results, language]);

  const handlePanic = () => {
    window.location.href = "https://www.google.com";
    onReset();
  };

  const t = {
    complete: language === 'en' ? 'Analysis Complete' : '分析完成',
    breakdown: language === 'en' ? 'Dimensional Breakdown' : '维度解析',
    save: language === 'en' ? 'Save Report' : '保存报告',
    retake: language === 'en' ? 'Retake' : '重新测试',
    panic: language === 'en' ? 'Panic Exit' : '紧急退出',
    destroyTitle: language === 'en' ? 'Destroy Data?' : '销毁数据？',
    destroyDesc: language === 'en' 
      ? 'This will immediately clear your session, delete all local data, and redirect you to Google.'
      : '此操作将立即清除会话，删除所有本地数据，并跳转至 Google。',
    cancel: language === 'en' ? 'Cancel' : '取消',
    confirmDestroy: language === 'en' ? 'DESTROY & EXIT' : '销毁并退出',
    tabooScore: language === 'en' ? 'Taboo Score' : '禁忌指数',
    percentile: language === 'en' ? 'Percentile' : '百分位',
    characterDesc: language === 'en' ? 'Kink Equivalent' : '性癖原型'
  };

  return (
    <div className="min-h-screen bg-background text-text p-6 animate-fade-in pb-24">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-2 mt-8">
          <p className="text-sm text-primary font-bold tracking-[0.2em] uppercase">{t.complete}</p>
          <h1 className="text-4xl md:text-5xl font-serif text-white">
            {language === 'en' ? 'The' : ''} {archetype.title}
          </h1>
          <p className="text-neutral-400 max-w-lg mx-auto italic border-l-2 border-primary/30 pl-4 py-2 mt-4 text-left">
            {archetype.description}
          </p>
        </div>

        {/* Character Card */}
        <div className="bg-surface/50 border border-white/10 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-serif text-9xl text-white select-none pointer-events-none">
            {kinkProfile.character.name.charAt(0)}
          </div>
          
          <div className="flex-1 space-y-4 z-10">
            <div>
              <h3 className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">{t.characterDesc}</h3>
              <h2 className="text-3xl font-serif text-white">{kinkProfile.character.name}</h2>
            </div>
            <p className="text-neutral-300 font-light text-lg">
              {kinkProfile.character.description[language]}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-black/30 p-3 rounded border border-white/5">
                <div className="text-xs text-neutral-500 uppercase">{t.tabooScore}</div>
                <div className="text-2xl font-mono text-primary">{kinkProfile.score}</div>
              </div>
              <div className="bg-black/30 p-3 rounded border border-white/5">
                <div className="text-xs text-neutral-500 uppercase">{t.percentile}</div>
                <div className="text-2xl font-mono text-secondary">{kinkProfile.character.percentile}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="grid md:grid-cols-2 gap-8 items-center bg-surface/30 p-8 rounded-2xl border border-white/5">
          <RadarChartComponent data={results} />
          
          <div className="space-y-6">
             <h3 className="text-xl font-serif border-b border-white/10 pb-2">{t.breakdown}</h3>
             <div className="space-y-4">
               {results.map(res => {
                 const dim = DIMENSIONS.find(d => d.id === res.dimensionId);
                 if (!dim) return null;
                 
                 const barWidth = Math.abs(res.normalizedScore - 50);
                 const barLeft = Math.min(res.normalizedScore, 50);
                 
                 return (
                   <div key={res.dimensionId} className="space-y-2">
                     <div className="flex justify-between text-xs uppercase tracking-wider text-neutral-500">
                       <span className={res.normalizedScore < 50 ? 'text-secondary' : ''}>{dim.negativeLabel[language]}</span>
                       <span className={res.normalizedScore > 50 ? 'text-primary' : ''}>{dim.positiveLabel[language]}</span>
                     </div>
                     
                     <div className="h-3 bg-black/50 rounded-full overflow-hidden relative border border-white/5">
                       {/* Center Marker */}
                       <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-neutral-700 z-10" />
                       
                       {/* The Value Bar */}
                       <div 
                         className={cn(
                           "absolute top-0 bottom-0 transition-all duration-1000 ease-out rounded-full", 
                           res.normalizedScore >= 50 
                             ? "bg-primary shadow-[0_0_10px_rgba(99,102,241,0.4)]" 
                             : "bg-secondary shadow-[0_0_10px_rgba(190,24,93,0.4)]"
                         )}
                         style={{ 
                           left: `${barLeft}%`,
                           width: `${barWidth}%`
                         }} 
                       />
                     </div>
                     
                     <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-neutral-300">{dim.name[language]}</span>
                        <span className="text-xs font-mono text-neutral-500">{res.normalizedScore}%</span>
                     </div>
                   </div>
                 );
               })}
             </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="fixed bottom-0 left-0 w-full bg-background/80 backdrop-blur-md border-t border-white/5 p-4 z-50">
          <div className="max-w-4xl mx-auto flex flex-wrap justify-between items-center gap-4">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => window.print()}>
                <Download className="w-4 h-4 mr-2" /> {t.save}
              </Button>
              <Button variant="outline" size="sm" onClick={onReset}>
                <RefreshCw className="w-4 h-4 mr-2" /> {t.retake}
              </Button>
            </div>
            
            <Button 
              variant="danger" 
              size="sm" 
              onClick={() => setShowPanicConfirm(true)}
              className="ml-auto"
            >
              <ShieldAlert className="w-4 h-4 mr-2" /> {t.panic}
            </Button>
          </div>
        </div>

        {/* Panic Confirmation Dialog */}
        {showPanicConfirm && (
          <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4">
            <div className="bg-neutral-900 border border-red-900/50 p-6 rounded-lg max-w-sm w-full space-y-4">
              <div className="flex items-center gap-3 text-red-500">
                <Trash2 className="w-6 h-6" />
                <h3 className="text-lg font-bold">{t.destroyTitle}</h3>
              </div>
              <p className="text-sm text-neutral-400">
                {t.destroyDesc}
              </p>
              <div className="flex gap-3 justify-end pt-2">
                <Button variant="ghost" onClick={() => setShowPanicConfirm(false)}>{t.cancel}</Button>
                <Button variant="danger" onClick={handlePanic}>{t.confirmDestroy}</Button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
