import React from 'react';
import { cn } from '@/lib/utils';

interface YumifyLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { icon: 'h-6 w-6', text: 'text-xl', container: 'gap-2', iconWrapper: 'h-9 w-9' },
  md: { icon: 'h-7 w-7', text: 'text-2xl', container: 'gap-2.5', iconWrapper: 'h-11 w-11' },
  lg: { icon: 'h-10 w-10', text: 'text-4xl', container: 'gap-3', iconWrapper: 'h-16 w-16' },
  xl: { icon: 'h-14 w-14', text: 'text-5xl', container: 'gap-4', iconWrapper: 'h-22 w-22' },
};

// Premium Yumify Logo - Stylized "Y" with leaf accent forming a modern food mark
const YumifyIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 48 48" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="yumifyLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
        <stop offset="100%" stopColor="#ecfdf5" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id="leafAccent" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#a7f3d0" stopOpacity="0.7" />
      </linearGradient>
    </defs>
    
    {/* Main "Y" shape - modern, bold, slightly rounded */}
    <path 
      d="M12 10L24 26L36 10" 
      stroke="url(#yumifyLogoGradient)"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    
    {/* Stem of Y */}
    <path 
      d="M24 26L24 40" 
      stroke="url(#yumifyLogoGradient)"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
    
    {/* Elegant leaf accent on the right side */}
    <path 
      d="M36 8C36 8 40 12 40 18C40 22 38 24 36 24C38 20 37 14 36 8Z" 
      fill="url(#leafAccent)"
    />
    
    {/* Small decorative dot/seed */}
    <circle 
      cx="38" 
      cy="13" 
      r="2" 
      fill="url(#yumifyLogoGradient)"
      fillOpacity="0.8"
    />
  </svg>
);

export const YumifyLogo = ({ size = 'md', showText = true, className }: YumifyLogoProps) => {
  const sizes = sizeMap[size];

  return (
    <div className={cn('flex items-center', sizes.container, className)}>
      <div className={cn(
        "relative flex items-center justify-center rounded-2xl shadow-lg overflow-hidden bg-primary",
        sizes.iconWrapper
      )}>
        {/* Subtle inner glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent" />
        <YumifyIcon className={cn(sizes.icon, 'relative z-10')} />
      </div>
      {showText && (
        <span className={cn(sizes.text, 'font-bold tracking-tight')}>
          <span className="text-primary">Yum</span>
          <span className="text-muted-foreground">ify</span>
        </span>
      )}
    </div>
  );
};

export const YumifyIconOnly = ({ size = 'md', className }: Omit<YumifyLogoProps, 'showText'>) => {
  const iconSizes = {
    sm: 'h-9 w-9',
    md: 'h-11 w-11',
    lg: 'h-16 w-16',
    xl: 'h-22 w-22',
  };

  const iconInner = {
    sm: 'h-5 w-5',
    md: 'h-6 w-6',
    lg: 'h-9 w-9',
    xl: 'h-12 w-12',
  };

  return (
    <div className={cn(
      'rounded-2xl shadow-lg flex items-center justify-center relative overflow-hidden bg-primary', 
      iconSizes[size], 
      className
    )}>
      {/* Subtle inner glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent" />
      <YumifyIcon className={cn(iconInner[size], 'relative z-10')} />
    </div>
  );
};

// Small inline logo for tight spaces
export const YumifyLogoSmall = ({ className }: { className?: string }) => (
  <div className={cn('flex items-center gap-1.5', className)}>
    <div className="h-7 w-7 rounded-lg flex items-center justify-center shadow-sm overflow-hidden bg-primary relative">
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent" />
      <YumifyIcon className="h-4 w-4 relative z-10" />
    </div>
    <span className="text-sm font-bold">
      <span className="text-primary">Yum</span>
      <span className="text-muted-foreground">ify</span>
    </span>
  </div>
);

export default YumifyLogo;