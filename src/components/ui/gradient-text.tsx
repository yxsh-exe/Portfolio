import React from 'react';
import { cn } from '@/lib/utils';

interface GradientTextProps {
  children: React.ReactNode;
  colors?: string[];
  animationSpeed?: number;
  showBorder?: boolean;
  className?: string;
}

const GradientText: React.FC<GradientTextProps> = ({
  children,
  colors = ['#ff4040', '#ff40aa', '#a040ff', '#40a0ff', '#40ffaa'],
  animationSpeed = 5,
  showBorder = false,
  className = '',
}) => {
  const gradientStyle = {
    background: `linear-gradient(45deg, ${colors.join(', ')})`,
    backgroundSize: '400% 400%',
    animation: `gradientShift ${animationSpeed}s ease infinite`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  const borderStyle = showBorder ? {
    background: `linear-gradient(45deg, ${colors.join(', ')})`,
    backgroundSize: '400% 400%',
    animation: `gradientShift ${animationSpeed}s ease infinite`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    padding: '2px',
    borderRadius: '4px',
  } : {};

  return (
    <>
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
      <span
        className={cn('font-bold', className)}
        style={showBorder ? borderStyle : gradientStyle}
      >
        {children}
      </span>
    </>
  );
};

export default GradientText;