import React, { useState } from 'react';

const footerData = [
  {
    title: 'Shop and Learn',
    links: [
      { text: 'Store', href: '#' },
      { text: 'Mac', href: '#' },
      { text: 'iPad', href: '#' },
      { text: 'iPhone', href: '#' },
      { text: 'Watch', href: '#' },
      { text: 'AirPods', href: '#' },
      { text: 'TV & Home', href: '#' },
      { text: 'AirTag', href: '#' },
      { text: 'Accessories', href: '#' },
      { text: 'Gift Cards', href: '#' },
    ],
  },
  {
    title: 'Apple Wallet',
    links: [
      { text: 'Wallet', href: '#' },
      { text: 'Apple Pay', href: '#' },
    ],
  },
  {
    title: 'Account',
    links: [
      { text: 'Manage Your Apple ID', href: '#' },
      { text: 'Apple Store Account', href: '#' },
      { text: 'iCloud.com', href: '#' },
    ],
  },
  {
    title: 'Entertainment',
    links: [
      { text: 'Apple One', href: '#' },
      { text: 'Apple TV+', href: '#' },
      { text: 'Apple Music', href: '#' },
      { text: 'Apple Arcade', href: '#' },
      { text: 'Apple Podcasts', href: '#' },
      { text: 'Apple Books', href: '#' },
      { text: 'App Store', href: '#' },
    ],
  },
  {
    title: 'Apple Store',
    links: [
      { text: 'Find a Store', href: '#' },
      { text: 'Genius Bar', href: '#' },
      { text: 'Today at Apple', href: '#' },
      { text: 'Group Reservations', href: '#' },
      { text: 'Apple Camp', href: '#' },
      { text: 'Apple Trade In', href: '#' },
      { text: 'Ways to Buy', href: '#' },
      { text: 'Recycling Programme', href: '#' },
      { text: 'Order Status', href: '#' },
      { text: 'Shopping Help', href: '#' },
    ],
  },
  {
    title: 'For Business',
    links: [
      { text: 'Apple and Business', href: '#' },
      { text: 'Shop for Business', href: '#' },
    ],
  },
  {
    title: 'For Education',
    links: [
      { text: 'Apple and Education', href: '#' },
      { text: 'Shop for Education', href: '#' },
      { text: 'Shop for University', href: '#' },
    ],
  },
  {
    title: 'For Healthcare',
    links: [
      { text: 'Apple in Healthcare', href: '#' },
      { text: 'Health on Apple Watch', href: '#' },
    ],
  },
  {
    title: 'Apple Values',
    links: [
      { text: 'Accessibility', href: '#' },
      { text: 'Education', href: '#' },
      { text: 'Environment', href: '#' },
      { text: 'Inclusion and Diversity', href: '#' },
      { text: 'Privacy', href: '#' },
      { text: 'Racial Equity and Justice', href: '#' },
      { text: 'Supply Chain Responsibility', href: '#' },
    ],
  },
  {
    title: 'About Apple',
    links: [
      { text: 'Newsroom', href: '#' },
      { text: 'Apple Leadership', href: '#' },
      { text: 'Career Opportunities', href: '#' },
      { text: 'Investors', href: '#' },
      { text: 'Ethics & Compliance', href: '#' },
      { text: 'Events', href: '#' },
      { text: 'Contact Apple', href: '#' },
    ],
  },
];

export default function Footer() {
  // Store expanded state of sections on mobile
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (title) => {
    setExpandedSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  // Group columns for desktop layout
  // Col 1: Shop & Learn + Apple Wallet
  // Col 2: Account + Entertainment
  // Col 3: Apple Store
  // Col 4: For Business + For Education + For Healthcare
  // Col 5: Apple Values + About Apple
  const desktopColumns = [
    [footerData[0], footerData[1]], // Shop and Learn, Apple Wallet
    [footerData[2], footerData[3]], // Account, Entertainment
    [footerData[4]],                // Apple Store
    [footerData[5], footerData[6], footerData[7]], // For Business, For Education, For Healthcare
    [footerData[8], footerData[9]], // Apple Values, About Apple
  ];

  return (
    <footer className="w-full bg-[#f5f5f7] text-apple-gray-500 text-[11px] md:text-xs leading-relaxed py-8 px-[22px] select-none selection:bg-apple-blue selection:text-white border-t border-apple-gray-200 text-left">
      <div className="max-w-[1024px] mx-auto">
        {/* Educational Disclaimer Banner */}
        <div className="bg-amber-600/10 border-l-4 border-amber-600 p-4 mb-6 rounded text-amber-800/90 dark:text-amber-500/90">
          <p className="font-semibold text-xs mb-1">Educational Clone Project Disclaimer</p>
          <p className="font-light leading-relaxed">
            This website is a front-end UI clone built purely for demonstration, layout replication, and educational purposes. It is <strong>NOT</strong> affiliated, associated, authorized, endorsed by, or in any way officially connected with Apple Inc. or any of its subsidiaries. All product names, logos, brand titles, and images used are the copyright/trademarks of their respective owners.
          </p>
        </div>

        {/* Footnotes Disclaimer */}
        <div className="space-y-2 border-b border-apple-gray-300 pb-6 mb-6 text-apple-gray-400 font-light">
          <p>
            1. Apple Intelligence is available in beta on all iPhone 16 models, iPhone 15 Pro, and iPhone 15 Pro Max with Siri and device language set to US English, as an iOS 18 update. Some features and additional languages will be coming over the course of the next year.
          </p>
          <p>
            2. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. Not all devices are eligible for credit. You must be at least 18 years old to be eligible to trade in for credit or for an Apple Store Gift Card. Trade-in value may be applied toward qualifying new device purchase, or added to an Apple Store Gift Card. Actual value awarded is based on receipt of a qualifying device matching the description provided when estimate was made.
          </p>
          <p>
            3. Subscription is required for Apple TV+, Apple Music, Apple Arcade, and Apple Fitness+.
          </p>
          <p>
            4. Meets energy efficiency standards set by the Bureau of Energy Efficiency (BEE). Financing options are subject to credit approval and eligibility terms.
          </p>
        </div>

        {/* Links Grid: Mobile Accordion view / Desktop Multi-column view */}
        <div className="hidden md:grid grid-cols-5 gap-6 mb-8">
          {desktopColumns.map((col, colIdx) => (
            <div key={colIdx} className="space-y-6">
              {col.map((section) => (
                <div key={section.title} className="flex flex-col">
                  <h4 className="font-semibold text-apple-gray-600 mb-2.5">
                    {section.title}
                  </h4>
                  <ul className="space-y-2">
                    {section.links.map((link) => (
                      <li key={link.text}>
                        <a
                          href={link.href}
                          className="hover:text-apple-gray-600 hover:underline apple-transition text-apple-gray-400"
                        >
                          {link.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Mobile Accordion Links */}
        <div className="md:hidden flex flex-col divide-y divide-apple-gray-300 mb-6">
          {footerData.map((section) => {
            const isExpanded = !!expandedSections[section.title];
            return (
              <div key={section.title} className="py-2.5">
                <button
                  onClick={() => toggleSection(section.title)}
                  className="w-full flex items-center justify-between text-apple-gray-600 font-semibold focus:outline-none"
                >
                  <span>{section.title}</span>
                  <span className="text-sm font-light leading-none">
                    {isExpanded ? '−' : '+'}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isExpanded ? 'max-h-80 opacity-100 mt-2.5' : 'max-h-0 opacity-0'
                  }`}
                >
                  <ul className="space-y-2 pl-2 pb-2">
                    {section.links.map((link) => (
                      <li key={link.text}>
                        <a
                          href={link.href}
                          className="text-apple-gray-400 hover:text-apple-gray-600 transition-colors"
                        >
                          {link.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Retail Note */}
        <p className="border-b border-apple-gray-300 pb-4 mb-4 text-apple-gray-400 font-light">
          More ways to shop:{' '}
          <a href="#" className="text-apple-blue hover:underline">
            Find an Apple Store
          </a>{' '}
          or other retailer near you. Or call 000800 040 1966.
        </p>

        {/* Copyright & Country Info */}
        <div className="flex flex-col-reverse md:flex-row md:justify-between md:items-center text-apple-gray-400 font-light gap-2">
          <div className="flex flex-col md:flex-row md:items-center gap-1.5 md:gap-4">
            <span>Copyright © 2026 Apple Inc. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-x-2.5 divide-x divide-apple-gray-300 md:divide-none">
              <a href="#" className="hover:underline hover:text-apple-gray-600">
                Privacy Policy
              </a>
              <span className="hidden md:inline">|</span>
              <a href="#" className="pl-2.5 md:pl-0 hover:underline hover:text-apple-gray-600">
                Terms of Use
              </a>
              <span className="hidden md:inline">|</span>
              <a href="#" className="pl-2.5 md:pl-0 hover:underline hover:text-apple-gray-600">
                Sales Policy
              </a>
              <span className="hidden md:inline">|</span>
              <a href="#" className="pl-2.5 md:pl-0 hover:underline hover:text-apple-gray-600">
                Legal
              </a>
              <span className="hidden md:inline">|</span>
              <a href="#" className="pl-2.5 md:pl-0 hover:underline hover:text-apple-gray-600">
                Site Map
              </a>
            </div>
          </div>

          <div className="text-apple-gray-500 hover:text-apple-gray-600 font-normal self-start md:self-auto flex items-center">
            <a href="#" className="hover:underline">
              India
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
