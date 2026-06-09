import React from 'react';
import Button from './Button';

/**
 * Reusable Apple homepage promo grid card component.
 * 
 * @param {object} props
 * @param {string|React.ReactNode} props.title - Main header text of the card
 * @param {string|React.ReactNode} props.subtitle - Smaller sub-header
 * @param {string} [props.description] - Bottom disclaimer/promo line
 * @param {string} props.image - Product graphic or background image
 * @param {string} [props.theme='dark'] - Color theme: 'dark' (black/gray card) | 'light' (white/light gray card)
 * @param {Array<{text: string, href: string, variant?: string}>} props.ctas - Array of buttons/links
 * @param {string} [props.className=''] - Extra classes (e.g. col-span override)
 * @param {string} [props.imageAlt='Promotional graphic'] - Image accessibility label
 */
export default function Section({
  title,
  subtitle,
  description,
  image,
  theme = 'dark',
  ctas = [],
  className = '',
  imageAlt = 'Promotional graphic',
  ...props
}) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative w-full h-[450px] md:h-[500px] lg:h-[550px] overflow-hidden flex flex-col justify-between items-center text-center p-8 select-none apple-transition border border-black/5 rounded-none ${
        isDark ? 'bg-black text-apple-gray-100' : 'bg-[#f5f5f7] text-apple-gray-600'
      } ${className}`}
      {...props}
    >
      {/* Text block */}
      <div className="z-10 flex flex-col items-center max-w-[90%]">
        {/* Title */}
        <h3
          className={`text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight ${
            isDark ? 'text-white' : 'text-apple-gray-600'
          }`}
        >
          {title}
        </h3>

        {/* Subtitle */}
        <p className="text-sm md:text-base lg:text-lg mt-1 font-normal tracking-wide max-w-[320px] md:max-w-md">
          {subtitle}
        </p>

        {/* CTA buttons */}
        {ctas.length > 0 && (
          <div className="flex items-center gap-4 mt-2.5">
            {ctas.map((cta, index) => (
              <Button
                key={index}
                variant={cta.variant || 'link'}
                href={cta.href || '#'}
                className="text-[15px] md:text-base"
              >
                {cta.text}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Product Image */}
      <div className="w-full flex-grow flex items-end justify-center overflow-hidden mt-4">
        <img
          src={image}
          alt={imageAlt}
          className="w-auto h-[70%] md:h-[75%] lg:h-[80%] object-contain apple-transition apple-hover-scale"
          loading="lazy"
        />
      </div>

      {/* Optional Description / Fine print */}
      {description && (
        <span className="z-10 text-[11px] md:text-xs text-apple-gray-400 font-light mt-2">
          {description}
        </span>
      )}
    </div>
  );
}
