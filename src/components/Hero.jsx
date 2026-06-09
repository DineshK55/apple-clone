import React from 'react';
import Button from './Button';

/**
 * Reusable Apple-styled Hero banner component.
 * 
 * @param {object} props
 * @param {string|React.ReactNode} props.title - Main large header
 * @param {string|React.ReactNode} props.subtitle - Subtitle or tagline
 * @param {string} [props.description] - Small auxiliary text (e.g., Apple Intelligence)
 * @param {string} props.image - Path to the background/product image
 * @param {string} [props.theme='dark'] - Color scheme: 'dark' (black bg, white text) | 'light' (white/gray bg, dark text)
 * @param {Array<{text: string, href: string, variant?: string}>} props.ctas - Array of Call-To-Action configurations
 * @param {string} [props.className=''] - Additional class names
 * @param {string} [props.imageAlt='Product image'] - Image alt description
 */
export default function Hero({
  title,
  subtitle,
  description,
  image,
  theme = 'dark',
  ctas = [],
  className = '',
  imageAlt = 'Product image',
  ...props
}) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative w-full overflow-hidden flex flex-col items-center justify-between text-center select-none pt-12 md:pt-16 pb-6 border-b-6 border-black ${
        isDark ? 'bg-black text-apple-gray-100' : 'bg-[#f5f5f7] text-apple-gray-600'
      } ${className}`}
      {...props}
    >
      {/* Text Content */}
      <div className="z-10 px-4 flex flex-col items-center max-w-[800px]">
        {/* Title */}
        <h2
          className={`text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight ${
            isDark ? 'text-white' : 'text-apple-gray-600'
          }`}
        >
          {title}
        </h2>

        {/* Subtitle */}
        <p className={`text-lg md:text-xl lg:text-2xl mt-1.5 md:mt-2 font-normal tracking-wide`}>
          {subtitle}
        </p>

        {/* Description / Apple Intelligence Banner */}
        {description && (
          <p className="text-sm md:text-base text-apple-gray-400 mt-2 font-light">
            {description}
          </p>
        )}

        {/* Actions / CTA Buttons */}
        {ctas.length > 0 && (
          <div className="flex items-center gap-4 mt-3 md:mt-4">
            {ctas.map((cta, index) => (
              <Button
                key={index}
                variant={cta.variant || 'pill-blue'}
                href={cta.href || '#'}
              >
                {cta.text}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Product Image Container */}
      <div className="mt-8 md:mt-10 w-full max-w-[900px] flex justify-center px-4">
        <img
          src={image}
          alt={imageAlt}
          className="w-auto h-[250px] md:h-[400px] lg:h-[450px] object-contain apple-transition apple-hover-scale"
          loading="lazy"
        />
      </div>
    </div>
  );
}
