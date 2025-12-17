import React from 'react';
import { Button } from './ui/Button';
import { Fingerprint, Shield, Activity, Globe } from 'lucide-react';
import { Language } from '../types';

interface LandingProps {
  onStart: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Landing: React.FC<LandingProps> = ({ onStart, language, setLanguage }) => {
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  const t = {
    slogan: language === 'en' ? 'EXPLORE YOUR HIDDEN GEOMETRY' : '探索你隐秘的灵魂几何',
    start: language === 'en' ? 'Start Analysis' : '开始潜意识分析',
    psychometric: language === 'en' ? 'Psychometric' : '心理测量学',
    privacy: language === 'en' ? 'Local & Private' : '本地隐私优先',
    identity: language === 'en' ? 'Identity Map' : '身份图谱',
    disclaimer: language === 'en' 
      ? 'By continuing, you acknowledge that this analysis is for self-discovery purposes. All processing happens locally on your device. No data is sent to the cloud.'
      : '继续即代表您知悉：本分析仅供自我探索使用。所有数据处理均在您的设备本地完成，不会上传至云端。'
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-background">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Language Switcher */}
      <div className="absolute top-6 right-6 z-50">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={toggleLanguage}
          className="flex items-center gap-2 text-neutral-500 hover:text-white"
        >
          <Globe className="w-4 h-4" />
          {language === 'en' ? 'EN' : '中文'}
        </Button>
      </div>

      <div className="z-10 max-w-2xl text-center space-y-12 animate-fade-in">
        <div className="space-y-4">
          <div className="flex justify-center mb-6">
             <Fingerprint className="w-16 h-16 text-neutral-500 opacity-80" strokeWidth={1} />
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-text tracking-tighter">
            DeepPsyche
          </h1>
          <p className="text-muted text-lg font-light tracking-wide">
            {t.slogan}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-neutral-500 max-w-xl mx-auto">
          <div className="flex flex-col items-center space-y-2">
            <Activity className="w-5 h-5" />
            <span>{t.psychometric}</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <Shield className="w-5 h-5" />
            <span>{t.privacy}</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <Fingerprint className="w-5 h-5" />
            <span>{t.identity}</span>
          </div>
        </div>

        <div className="pt-8">
          <Button 
            onClick={onStart} 
            size="lg" 
            variant="outline"
            className="min-w-[200px] border-neutral-600 text-neutral-300 hover:text-white hover:border-white hover:bg-white/5 font-serif tracking-[0.2em] transition-all duration-500"
          >
            {t.start}
          </Button>
          <p className="mt-6 text-xs text-neutral-600 max-w-md mx-auto leading-relaxed">
            {t.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
};
