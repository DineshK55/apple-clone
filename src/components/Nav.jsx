import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, Leaf } from 'lucide-react';

const navItems = [
  { label: 'Store', href: '#' },
  { label: 'Mac', href: '#' },
  { label: 'iPad', href: '#' },
  { label: 'iPhone', href: '#' },
  { label: 'Watch', href: '#' },
  { label: 'AirPods', href: '#' },
  { label: 'TV & Home', href: '#' },
  { label: 'Entertainment', href: '#' },
  { label: 'Accessories', href: '#' },
  { label: 'Support', href: '#' },
];

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full h-[44px] bg-[rgba(22,22,23,0.8)] backdrop-blur-md border-b border-white/10 text-white/80 selection:bg-apple-blue selection:text-white apple-transition">
        <div className="max-w-[1024px] mx-auto h-full px-[22px] flex items-center justify-between text-xs font-normal">
          {/* Logo */}
          <a href="#" className="hover:text-white apple-transition flex items-center gap-1.5" title="Leaf Store (Portfolio Demo)">
            <Leaf className="w-4.5 h-4.5 text-emerald-500 fill-emerald-500/10" strokeWidth={2.5} />
            <span className="font-semibold text-sm tracking-tight text-white">Leaf</span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-[28px] lg:space-x-[36px]">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-white/100 transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Search, Bag and Mobile Trigger */}
          <div className="flex items-center space-x-[22px] md:space-x-[26px]">
            {/* Search Icon */}
            <button className="hover:text-white apple-transition cursor-pointer">
              <Search className="w-3.5 h-3.5" strokeWidth={2.5} />
            </button>

            {/* Bag Icon */}
            <button className="hover:text-white apple-transition cursor-pointer">
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={2.5} />
            </button>

            {/* Hamburger (Mobile) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden hover:text-white apple-transition cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? (
                <X className="w-[18px] h-[18px]" strokeWidth={2} />
              ) : (
                <Menu className="w-[18px] h-[18px]" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 top-[44px] bg-[#161617] z-40 transition-all duration-300 md:hidden flex flex-col px-10 py-8 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col space-y-6 text-2xl font-semibold text-white/95">
          {navItems.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`transform transition-all duration-500 delay-[${idx * 30}ms] hover:text-white ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
