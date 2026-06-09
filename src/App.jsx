import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Section from './components/Section';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-apple-gray-100 flex flex-col font-sans selection:bg-apple-blue selection:text-white">
      {/* Navigation Bar */}
      <Nav />

      {/* Educational Disclaimer Banner */}
      <div className="w-full bg-amber-500 text-black text-xs font-semibold py-2 px-4 text-center select-none">
        ⚠️ EDUCATIONAL CLONE: This is a front-end UI replica built for developer portfolio purposes. It is not affiliated with Apple Inc.
      </div>

      {/* Announcement Bar */}
      <div className="w-full bg-[#1d1d1f] text-white/90 text-xs md:text-sm py-3 px-4 text-center select-none border-b border-white/5">
        <p className="max-w-[900px] mx-auto font-light">
          Get up to ₹8,000.00 instant cashback with eligible cards.*{' '}
          <a href="#" className="text-apple-blue hover:underline font-normal inline-flex items-center group">
            Shop iPhone
            <svg
              className="w-3 h-3 ml-0.5 transform transition-transform group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </p>
      </div>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col">
        {/* HERO 1: iPhone 16 Pro (Dark Theme) */}
        <Hero
          title="iPhone 16 Pro"
          subtitle="Hello, Apple Intelligence."
          image="/assets/iphone_16_pro_hero.png"
          theme="dark"
          ctas={[
            { text: 'Learn more', href: '#', variant: 'pill-blue' },
            { text: 'Buy', href: '#', variant: 'pill-dark' },
          ]}
          imageAlt="iPhone 16 Pro in Desert Titanium"
        />

        {/* HERO 2: iPhone 16 (Light Theme) */}
        <Hero
          title="iPhone 16"
          subtitle="Hello, Apple Intelligence."
          image="/assets/iphone_16_hero.png"
          theme="light"
          ctas={[
            { text: 'Learn more', href: '#', variant: 'pill-blue' },
            { text: 'Buy', href: '#', variant: 'pill-gray' },
          ]}
          imageAlt="iPhone 16 in Ultramarine"
        />

        {/* HERO 3: Apple Watch Series 10 (Dark Theme) */}
        <Hero
          title={
            <span className="flex items-center gap-1 justify-center">
              <svg viewBox="0 0 18 18" className="w-[22px] h-[22px] fill-current">
                <path d="M15.56 10.1c-.04-2.22 1.82-3.28 1.9-3.33-1.03-1.51-2.64-1.72-3.21-1.76-1.37-.14-2.68.81-3.38.81-.69 0-1.79-.8-2.95-.78-1.52.02-2.93.89-3.71 2.24-1.59 2.76-.4 6.84 1.13 9.06.75 1.08 1.64 2.3 2.81 2.26 1.13-.05 1.56-.73 2.92-.73 1.36 0 1.76.73 2.93.7 1.2-.02 1.98-1.1 2.72-2.19.86-1.25 1.21-2.46 1.23-2.52-.05-.02-2.37-.91-2.39-3.63zM12.9 3.51c.62-.75 1.03-1.79.91-2.82-.88.04-1.95.59-2.58 1.33-.56.65-1.05 1.71-.92 2.72.98.08 1.97-.48 2.59-1.23z" />
              </svg>
              WATCH
            </span>
          }
          subtitle={
            <span className="flex flex-col items-center">
              <span className="text-red-500 text-xs font-semibold tracking-wider uppercase mb-1">Series 10</span>
              <span className="font-light">Thinstant classic.</span>
            </span>
          }
          image="/assets/apple_watch_s10.png"
          theme="dark"
          ctas={[
            { text: 'Learn more', href: '#', variant: 'pill-blue' },
            { text: 'Buy', href: '#', variant: 'pill-dark' },
          ]}
          imageAlt="Apple Watch Series 10 Jet Black Aluminum"
        />

        {/* PROMO GRID: 2-Column Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 bg-black">
          {/* Card 1: iPad Pro M4 */}
          <Section
            title="iPad Pro"
            subtitle="Thinpossible."
            description="Apple Intelligence coming in English (US) in late 2026."
            image="/assets/ipad_pro_m4.png"
            theme="dark"
            ctas={[
              { text: 'Learn more', href: '#' },
              { text: 'Buy', href: '#' },
            ]}
          />

          {/* Card 2: MacBook Air M3 */}
          <Section
            title="MacBook Air"
            subtitle="Lean. Mean. M3 machine."
            image="/assets/macbook_air.png"
            theme="light"
            ctas={[
              { text: 'Learn more', href: '#' },
              { text: 'Buy', href: '#' },
            ]}
          />

          {/* Card 3: AirPods 4 */}
          <Section
            title="AirPods 4"
            subtitle="Iconic. Now sonic."
            description="Available with Active Noise Cancellation."
            image="/assets/airpods_4.png"
            theme="light"
            ctas={[
              { text: 'Learn more', href: '#' },
              { text: 'Buy', href: '#' },
            ]}
          />

          {/* Card 4: Trade In (Custom CSS Gradient) */}
          <div className="relative w-full h-[450px] md:h-[500px] lg:h-[550px] bg-[#f5f5f7] text-apple-gray-600 flex flex-col justify-between items-center text-center p-8 select-none border border-black/5">
            <div className="z-10 flex flex-col items-center">
              <span className="flex items-center gap-1 text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-apple-gray-600">
                <svg viewBox="0 0 18 18" className="w-6 h-6 fill-current text-green-600">
                  <path d="M15.56 10.1c-.04-2.22 1.82-3.28 1.9-3.33-1.03-1.51-2.64-1.72-3.21-1.76-1.37-.14-2.68.81-3.38.81-.69 0-1.79-.8-2.95-.78-1.52.02-2.93.89-3.71 2.24-1.59 2.76-.4 6.84 1.13 9.06.75 1.08 1.64 2.3 2.81 2.26 1.13-.05 1.56-.73 2.92-.73 1.36 0 1.76.73 2.93.7 1.2-.02 1.98-1.1 2.72-2.19.86-1.25 1.21-2.46 1.23-2.52-.05-.02-2.37-.91-2.39-3.63zM12.9 3.51c.62-.75 1.03-1.79.91-2.82-.88.04-1.95.59-2.58 1.33-.56.65-1.05 1.71-.92 2.72.98.08 1.97-.48 2.59-1.23z" />
                </svg>
                Trade In
              </span>
              <p className="text-sm md:text-base lg:text-lg mt-1 max-w-[280px] md:max-w-xs">
                Get ₹40,000–₹67,500 in credit when you trade in iPhone 11 or higher.<sup>2</sup>
              </p>
              <div className="mt-3">
                <a href="#" className="inline-flex items-center text-apple-blue hover:text-blue-500 hover:underline text-[15px] md:text-base group">
                  Get your estimate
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
              </div>
            </div>

            {/* Custom exchange icon visual */}
            <div className="w-full flex-grow flex items-center justify-center mt-6">
              <div className="w-36 h-36 rounded-full bg-linear-to-tr from-green-500/10 to-emerald-500/20 border-2 border-emerald-500/15 flex items-center justify-center p-4 transform transition-transform hover:scale-105 apple-transition">
                <svg className="w-16 h-16 text-emerald-600/90" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.656 48.656 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3M3 12c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M3 12l-3 3m3-3l3 3" />
                </svg>
              </div>
            </div>
          </div>

          {/* Card 5: Apple TV+ Cinema Showcase (Dark Cinema background) */}
          <div className="relative w-full h-[450px] md:h-[500px] lg:h-[550px] bg-neutral-950 text-white flex flex-col justify-between items-center text-center p-8 select-none border border-black/5">
            <div className="z-10 flex flex-col items-center">
              <span className="flex items-center gap-1.5 text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
                <svg viewBox="0 0 18 18" className="w-6 h-6 fill-current">
                  <path d="M15.56 10.1c-.04-2.22 1.82-3.28 1.9-3.33-1.03-1.51-2.64-1.72-3.21-1.76-1.37-.14-2.68.81-3.38.81-.69 0-1.79-.8-2.95-.78-1.52.02-2.93.89-3.71 2.24-1.59 2.76-.4 6.84 1.13 9.06.75 1.08 1.64 2.3 2.81 2.26 1.13-.05 1.56-.73 2.92-.73 1.36 0 1.76.73 2.93.7 1.2-.02 1.98-1.1 2.72-2.19.86-1.25 1.21-2.46 1.23-2.52-.05-.02-2.37-.91-2.39-3.63zM12.9 3.51c.62-.75 1.03-1.79.91-2.82-.88.04-1.95.59-2.58 1.33-.56.65-1.05 1.71-.92 2.72.98.08 1.97-.48 2.59-1.23z" />
                </svg>
                tv<span className="text-xs font-bold bg-white text-black px-1 py-0.5 rounded ml-0.5 align-middle">+</span>
              </span>
              <p className="text-sm md:text-base lg:text-lg mt-1 font-medium text-neutral-300">
                New shows and movies every month.
              </p>
              <div className="mt-3">
                <a href="#" className="inline-flex items-center text-apple-blue hover:text-blue-500 hover:underline text-[15px] md:text-base group">
                  Stream now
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
              </div>
            </div>

            {/* Apple TV poster showcase placeholder (with beautiful cinematic overlay) */}
            <div className="w-full flex-grow flex items-end justify-center mt-6 h-1/2 relative overflow-hidden rounded-lg group">
              <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-950/20 to-transparent z-10" />
              <div className="w-full h-full bg-linear-to-tr from-purple-900/40 via-red-900/30 to-blue-900/40 absolute inset-0 flex items-center justify-center p-8 group-hover:scale-105 transition-transform duration-700">
                <div className="flex flex-col items-center">
                  <span className="text-xs tracking-widest text-neutral-400 font-semibold uppercase mb-1">APPLE ORIGINAL</span>
                  <span className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-2">SEVERANCE</span>
                  <span className="text-[11px] text-neutral-300 border border-neutral-600 px-2 py-0.5 rounded">Season 2 Streaming Now</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 6: Support / Help */}
          <div className="relative w-full h-[450px] md:h-[500px] lg:h-[550px] bg-[#f5f5f7] text-apple-gray-600 flex flex-col justify-between items-center text-center p-8 select-none border border-black/5">
            <div className="z-10 flex flex-col items-center">
              <span className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-apple-gray-600">
                Apple Support
              </span>
              <p className="text-sm md:text-base lg:text-lg mt-1 max-w-[280px]">
                Support and services. Customised for you.
              </p>
              <div className="mt-3">
                <a href="#" className="inline-flex items-center text-apple-blue hover:text-blue-500 hover:underline text-[15px] md:text-base group">
                  Get support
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
              </div>
            </div>

            {/* Custom Support Icon Visual */}
            <div className="w-full flex-grow flex items-center justify-center mt-6">
              <div className="w-36 h-36 rounded-full bg-linear-to-tr from-sky-500/10 to-blue-500/20 border-2 border-blue-500/15 flex items-center justify-center p-4 transform transition-transform hover:scale-105 apple-transition">
                <svg className="w-16 h-16 text-blue-600/90" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer component */}
      <Footer />
    </div>
  );
}
