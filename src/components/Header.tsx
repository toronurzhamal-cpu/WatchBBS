import React from 'react';
import { motion } from 'motion/react';
import { Gem, Clock, Sparkles, MessageSquare, ShieldCheck, Heart, Languages } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currency: 'CHF' | 'USD' | 'EUR' | 'RUB';
  setCurrency: (currency: 'CHF' | 'USD' | 'EUR' | 'RUB') => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

export default function Header({
  currentTab,
  setCurrentTab,
  currency,
  setCurrency,
  wishlistCount,
  onOpenWishlist,
  lang,
  setLang
}: HeaderProps) {
  const t = TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-zinc-200 text-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Section */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentTab('home')}>
            <div className="relative flex items-center justify-center w-10 h-10 border border-zinc-300 rounded-sm bg-white">
              <Gem className="w-5 h-5 text-zinc-850 stroke-[1.2]" />
            </div>
            <div>
              <h1 className="text-lg font-serif tracking-[0.25em] font-light text-zinc-900">
                SWISS WATCH BBS
              </h1>
              <p className="text-[8px] font-mono tracking-[0.25em] text-champagne-dark uppercase font-medium">
                {t.header.logoSubtitle}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs tracking-[0.2em] font-sans uppercase">
            <button
              onClick={() => setCurrentTab('home')}
              className={`relative py-2.5 transition-colors duration-300 ${
                currentTab === 'home' ? 'text-zinc-950 font-semibold' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <span>{t.header.home}</span>
              {currentTab === 'home' && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-zinc-900"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => setCurrentTab('watches')}
              className={`relative py-2.5 flex items-center space-x-1.5 transition-colors duration-300 ${
                currentTab === 'watches' ? 'text-zinc-950 font-semibold' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <Clock className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>{t.header.watches}</span>
              {currentTab === 'watches' && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-zinc-900"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => setCurrentTab('diamonds')}
              className={`relative py-2.5 flex items-center space-x-1.5 transition-colors duration-300 ${
                currentTab === 'diamonds' ? 'text-zinc-950 font-semibold' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <Gem className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>{t.header.diamonds}</span>
              {currentTab === 'diamonds' && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-zinc-900"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => setCurrentTab('configurator')}
              className={`relative py-2.5 flex items-center space-x-1.5 transition-colors duration-300 ${
                currentTab === 'configurator' ? 'text-zinc-950 font-semibold' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-champagne-dark stroke-[1.5]" />
              <span>{t.header.atelier}</span>
              {currentTab === 'configurator' && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-zinc-900"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => setCurrentTab('concierge')}
              className={`relative py-2.5 flex items-center space-x-1.5 transition-colors duration-300 ${
                currentTab === 'concierge' ? 'text-zinc-950 font-semibold' : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>{t.header.concierge}</span>
              {currentTab === 'concierge' && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-zinc-900"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          </nav>

          {/* Action Utilities (Language selector, Currency switcher, Wishlist) */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Language Selector */}
            <div className="flex bg-zinc-100 border border-zinc-200 rounded-sm p-0.5 items-center">
              <Languages className="w-3 h-3 text-zinc-400 mx-1 hidden sm:block" />
              {(['ru', 'en', 'ky'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-1.5 py-0.5 text-[9px] font-mono rounded-sm transition-all duration-200 uppercase ${
                    lang === l
                      ? 'bg-zinc-900 text-white font-semibold'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Currency Selector */}
            <div className="flex bg-zinc-100 border border-zinc-200 rounded-sm p-0.5">
              {(['CHF', 'USD', 'EUR', 'RUB'] as const).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-mono rounded-sm transition-all duration-200 ${
                    currency === curr
                      ? 'bg-zinc-900 text-white font-semibold'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-zinc-700 hover:text-rose-500 transition-colors duration-200"
              title={t.header.wishlist}
            >
              <Heart className="w-4.5 h-4.5 stroke-[1.5]" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-zinc-900 text-white rounded-full text-[9px] flex items-center justify-center font-semibold">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Swiss Flag and Secure Badge */}
            <div className="hidden lg:flex items-center space-x-2 text-xs border-l border-zinc-200 pl-4">
              <span className="text-base" title="VIP Secure Quality">🇨🇭</span>
              <div className="flex items-center text-zinc-500 space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-zinc-800" />
                <span className="font-mono text-[9px] tracking-wider uppercase">SECURE</span>
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </header>
  );
}
