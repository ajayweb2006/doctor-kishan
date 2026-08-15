import React from 'react';

export const Button = ({
  children,
  variant = 'primary', // primary, secondary, emergency, outline, ghost
  size = 'md', // sm, md, lg
  fullWidth = false,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  icon: Icon,
  ...props
}) => {
  const baseStyles = 'touch-target inline-flex items-center justify-center font-bold rounded-2xl transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 cursor-pointer shadow-sm';

  const variants = {
    primary: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20',
    secondary: 'bg-slate-800 hover:bg-slate-900 text-white',
    emergency: 'bg-red-600 hover:bg-red-700 text-white shadow-red-600/20 animate-pulse',
    outline: 'border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 bg-white',
    ghost: 'text-slate-700 hover:bg-slate-100 bg-transparent shadow-none',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-base gap-2.5',
    lg: 'px-8 py-4 text-lg gap-3 font-extrabold',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {Icon && <Icon className={size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'} />}
      <span>{children}</span>
    </button>
  );
};
