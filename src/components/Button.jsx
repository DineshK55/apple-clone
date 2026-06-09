import React from 'react';

/**
 * Reusable Apple-styled Button / Link component.
 * 
 * @param {object} props
 * @param {string} [props.variant='link'] - Style variant: 'link' | 'pill-blue' | 'pill-dark' | 'pill-white' | 'pill-gray'
 * @param {string} [props.href='#'] - Anchor link destination
 * @param {React.ReactNode} props.children - Button label text
 * @param {string} [props.className=''] - Extra css classes
 * @param {function} [props.onClick] - Optional click handler
 */
export default function Button({
  variant = 'link',
  href = '#',
  children,
  className = '',
  onClick,
  ...props
}) {
  // Base classes for different variations
  let baseClasses = 'inline-flex items-center justify-center font-medium apple-transition';

  if (variant === 'link') {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`${baseClasses} text-apple-blue hover:text-blue-500 hover:underline group text-base md:text-lg lg:text-xl font-normal ${className}`}
        {...props}
      >
        <span>{children}</span>
        <svg
          className="w-3.5 h-3.5 ml-1 transform transition-transform group-hover:translate-x-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </a>
    );
  }

  // Pill variations styling
  let pillClasses = '';
  switch (variant) {
    case 'pill-blue':
      pillClasses = 'bg-apple-blue hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-full font-normal shadow-sm';
      break;
    case 'pill-dark':
      pillClasses = 'bg-transparent border border-white hover:bg-white hover:text-black text-white text-sm px-4 py-2 rounded-full font-normal';
      break;
    case 'pill-white':
      pillClasses = 'bg-white hover:bg-apple-gray-100 text-black text-sm px-4 py-2 rounded-full font-normal shadow-sm';
      break;
    case 'pill-gray':
      pillClasses = 'bg-apple-gray-200 hover:bg-apple-gray-300 text-apple-gray-600 text-sm px-4 py-2 rounded-full font-normal';
      break;
    default:
      pillClasses = 'bg-apple-blue hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-full';
  }

  return (
    <a
      href={href}
      onClick={onClick}
      className={`${baseClasses} ${pillClasses} hover:scale-[1.02] active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
