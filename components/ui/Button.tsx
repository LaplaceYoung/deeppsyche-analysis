import React from 'react';
import { cn } from '../../utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  ...props 
}) => {
  const variants = {
    primary: 'bg-primary text-white hover:bg-indigo-600 shadow-[0_0_15px_rgba(99,102,241,0.3)]',
    secondary: 'bg-secondary text-white hover:bg-pink-700 shadow-[0_0_15px_rgba(190,24,93,0.3)]',
    ghost: 'bg-transparent text-text hover:bg-white/5',
    outline: 'border border-neutral-700 text-text hover:border-neutral-500 hover:bg-neutral-900',
    danger: 'bg-red-900/20 text-red-400 border border-red-900/50 hover:bg-red-900/40'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-6 py-3 text-sm tracking-widest uppercase',
    lg: 'px-8 py-4 text-base tracking-widest uppercase'
  };

  return (
    <button 
      className={cn(
        'rounded transition-all duration-300 font-sans font-medium disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
