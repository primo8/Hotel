import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  showArrow = false,
  loading = false,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-1.5',
    md: 'text-sm sm:text-base px-6 py-3 gap-2',
    lg: 'text-base sm:text-lg px-8 py-4 gap-2.5 shadow-lg',
  };

  const variantStyles = {
    primary: 'bg-brand-blue hover:bg-brand-hover text-white shadow-luxury hover:shadow-glow-blue hover:-translate-y-0.5 focus:ring-brand-blue',
    secondary: 'bg-white text-navy-900 border border-slate-200 hover:border-brand-blue hover:bg-brand-light shadow-sm hover:shadow-md hover:-translate-y-0.5 focus:ring-brand-blue',
    gold: 'bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-navy-950 font-semibold shadow-luxury hover:shadow-glow-gold hover:-translate-y-0.5 focus:ring-amber-400',
    dark: 'bg-navy-900 hover:bg-navy-800 text-white shadow-luxury hover:-translate-y-0.5 focus:ring-navy-700 border border-white/10',
    glass: 'bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-white/25 hover:border-white/50 shadow-luxury focus:ring-white',
    outline: 'bg-transparent border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white focus:ring-brand-blue',
    outlineWhite: 'bg-transparent border-2 border-white/80 text-white hover:bg-white hover:text-navy-900 focus:ring-white',
  };

  const combinedClass = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  const content = (
    <>
      {loading && <Loader2 className="w-4 h-4 animate-spin mr-1.5" />}
      {!loading && Icon && <Icon className="w-4 h-4" />}
      <span>{children}</span>
      {!loading && showArrow && (
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`group ${combinedClass}`} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={`group ${combinedClass}`} target="_blank" rel="noopener noreferrer" {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={`group ${combinedClass}`}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {content}
    </button>
  );
}
