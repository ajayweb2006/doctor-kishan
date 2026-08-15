import React from 'react';

export const Card = ({ children, className = '', hoverable = true, ...props }) => {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200 p-5 shadow-sm ${
        hoverable ? 'hover:shadow-md transition-shadow' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
