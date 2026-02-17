import React from 'react';

interface LoadingSpinnerProps {
  size: 'small' | 'medium' | 'large';
  color: 'primary' | 'secondary';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size, color }) => {
  const spinnerSizeClass = {
    small: 'w-4 h-4',
    medium: 'w-6 h-6',
    large: 'w-8 h-8',
  }[size];

  const spinnerColorClass = {
    primary: 'border-blue-600 border-t-transparent animate-spin',
    secondary: 'border-gray-600 border-t-transparent animate-spin',
  }[color];

  return (
    <div className={`inline-block ${spinnerSizeClass} border-4 rounded-full ${spinnerColorClass}`}></div>
  );
};

export default LoadingSpinner;