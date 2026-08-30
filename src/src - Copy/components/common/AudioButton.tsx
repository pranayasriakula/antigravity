import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AudioButtonProps {
  textToSpeak: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({ 
  textToSpeak, 
  className = '', 
  size = 'md',
  label
}) => {
  const { speak, stopSpeaking, isSpeaking, language } = useApp();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speak(textToSpeak, language);
    }
  };

  const sizeClasses = {
    sm: 'p-1.5 text-xs gap-1',
    md: 'p-2.5 text-sm gap-2',
    lg: 'p-3.5 text-base gap-2.5 font-medium'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      className={`inline-flex items-center justify-center rounded-full transition-all duration-200 border shadow-sm ${
        isSpeaking
          ? 'bg-amber-500 text-white border-amber-600 animate-pulse'
          : 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900/60 hover:border-teal-300'
      } ${sizeClasses[size]} ${className}`}
      title={isSpeaking ? 'Stop voice reading' : 'Read aloud'}
      aria-label={label || 'Read text aloud'}
    >
      {isSpeaking ? (
        <VolumeX className={iconSizes[size]} />
      ) : (
        <Volume2 className={iconSizes[size]} />
      )}
      {label && <span>{label}</span>}
    </button>
  );
};
