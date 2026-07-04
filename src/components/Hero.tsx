import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Award, ShieldCheck, HeartHandshake } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface HeroProps {
  onExploreWatches: () => void;
  onExploreDiamonds: () => void;
  onOpenConcierge: () => void;
  lang: Language;
}

export default function Hero({ onExploreWatches, onExploreDiamonds, onOpenConcierge, lang }: HeroProps) {
  const t = TRANSLATIONS[lang];

  // Localized values for smaller labels inside the box and badges
  const labels: Record<string, Record<Language, string>> = {
    belgianHouse: {
      ru: 'Бельгийский ограночный дом',
      en: 'Belgian Diamond Cutting House',
      ky: 'Бельгиялык кесүү үйү'
    },
    belgianDiamonds: {
      ru: 'Бельгийские бриллианты',
      en: 'Belgian Diamonds',
      ky: 'Бельгиялык бриллианттар'
    },
    labelCut: {
      ru: 'ОЦЕНКА:',
      en: 'CUT GRADE:',
      ky: 'БААСЫ (ОГРАНКА):'
    },
    labelClarity: {
      ru: 'ЧИСТОТА:',
      en: 'CLARITY:',
      ky: 'ТАЗАЛЫГЫ:'
    },
    labelColor: {
      ru: 'ЦВЕТА:',
      en: 'COLORS:',
      ky: 'ТҮСТӨРҮ:'
    },
    topColors: {
      ru: 'D, E, F (Высшие)',
      en: 'D, E, F (Top)',
      ky: 'D, E, F (Жогорку)'
    },
    originSwiss: {
      ru: 'Швейцария',
      en: 'Switzerland',
      ky: 'Швейцария'
    }
  };

  return (
    <div className="relative min-h-[85vh] bg-alabaster flex flex-col justify-center overflow-hidden py-16 border-b border-zinc-200">
      
      {/* Soft luxurious subtle ambient background shading */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,168,128,0.06),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(244,243,239,0.5),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy - 7 Cols */}
          <div className="lg:col-span-7 text-left space-y-8">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-zinc-100 border border-zinc-200 px-4 py-1.5 rounded-sm text-zinc-800 text-xs tracking-[0.2em] uppercase font-sans font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-champagne-dark animate-pulse" />
              <span>{t.hero.badge}</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-normal font-light text-zinc-900 leading-[1.15]"
              >
                {t.hero.title} <br />
                <span className="text-champagne-dark font-serif italic font-light">
                  {t.hero.titleItalic}
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-zinc-600 text-sm sm:text-base font-sans max-w-2xl leading-relaxed font-light"
              >
                {t.hero.subtitle}
              </motion.p>
            </div>

            {/* Brand Logo list in luxury typography */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="border-y border-zinc-200 py-4 grid grid-cols-3 sm:grid-cols-6 gap-4 text-center items-center"
            >
              {[
                { name: 'Rolex', spec: labels.originSwiss[lang] },
                { name: 'Patek Philippe', spec: 'Geneve' },
                { name: 'Omega', spec: 'Co-Axial' },
                { name: 'Cartier', spec: 'Paris' },
                { name: 'Balmain', spec: 'Diamonds' },
                { name: 'Ebel', spec: 'The Wave' }
              ].map((brand, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <span className="block text-xs font-sans tracking-widest text-zinc-800 group-hover:text-champagne-dark transition-colors font-medium">
                    {brand.name}
                  </span>
                  <span className="block text-[8px] font-mono tracking-widest text-zinc-400 uppercase">
                    {brand.spec}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Action buttons with absolute minimalist Waldor & Co style */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={onExploreWatches}
                className="group flex items-center justify-center space-x-2 bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs tracking-widest uppercase py-4 px-8 rounded-sm active:scale-[0.98] transition-all duration-300 border border-zinc-900"
              >
                <span>{t.hero.btnWatches}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform stroke-[1.5]" />
              </button>

              <button
                onClick={onExploreDiamonds}
                className="flex items-center justify-center space-x-2 bg-white hover:bg-zinc-50 border border-zinc-300 text-zinc-800 font-medium text-xs tracking-widest uppercase py-4 px-8 rounded-sm active:scale-[0.98] transition-all duration-300"
              >
                <span>{t.hero.btnDiamonds}</span>
              </button>

              <button
                onClick={onOpenConcierge}
                className="flex items-center justify-center space-x-2 bg-transparent hover:bg-zinc-100 text-zinc-700 border border-zinc-300 hover:border-zinc-500 font-medium text-xs tracking-widest uppercase py-4 px-6 rounded-sm transition-all duration-300 font-mono"
              >
                <span>{t.hero.btnConcierge}</span>
              </button>
            </motion.div>

          </div>

          {/* Featured Diamond Graphic Box in White Editorial Style - 5 Cols */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-full max-w-[360px] aspect-[4/5] bg-white border border-zinc-200 rounded-sm p-6 flex flex-col justify-between shadow-sm"
            >
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-mono text-zinc-450 uppercase tracking-widest">
                  {labels.belgianHouse[lang]}
                </span>
                <span className="text-[9px] font-sans tracking-widest text-zinc-850 bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded-sm uppercase font-semibold">
                  Triple Excellent
                </span>
              </div>

              {/* Central Diamond Illustration in subtle style */}
              <div className="my-6 relative flex flex-col items-center justify-center py-6 border border-zinc-100 rounded-sm bg-zinc-50">
                <div className="relative">
                  <svg className="w-28 h-28 text-zinc-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M6 3h12l4 6-10 12L2 9z" />
                    <path d="M11 3 L10 9" />
                    <path d="M13 3 L14 9" />
                    <path d="M2 9 L22 9" />
                    <path d="M10 9 L12 21" />
                    <path d="M14 9 L12 21" />
                    <path d="M6 3 L10 9" />
                    <path d="M18 3 L14 9" />
                  </svg>
                  <span className="absolute top-2 left-6 text-champagne animate-pulse text-sm">✦</span>
                  <span className="absolute bottom-4 right-6 text-zinc-400 animate-pulse text-xs">✦</span>
                </div>
                
                <p className="mt-4 text-[10px] font-sans tracking-[0.25em] text-zinc-800 uppercase font-medium">
                  {labels.belgianDiamonds[lang]}
                </p>
                <p className="text-[9px] font-mono text-champagne-dark mt-1 font-medium">IGI / GIA • D–F • VVS</p>
              </div>

              {/* Bottom Specs with soft clean layout */}
              <div className="space-y-2 pt-4 border-t border-zinc-100">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-zinc-400 uppercase tracking-wider">{labels.labelCut[lang]}</span>
                  <span className="text-zinc-800 font-semibold">Triple Excellent</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-zinc-400 uppercase tracking-wider">{labels.labelClarity[lang]}</span>
                  <span className="text-zinc-800 font-semibold">FL - VVS2</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-zinc-400 uppercase tracking-wider">{labels.labelColor[lang]}</span>
                  <span className="text-zinc-800 font-semibold">{labels.topColors[lang]}</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Highlight Badges row in pristine light theme */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-zinc-200">
          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-sm bg-white border border-zinc-200 text-zinc-800 shrink-0">
              <Award className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-zinc-900 text-sm font-sans font-medium tracking-wide">
                {lang === 'en' ? 'Authentic Quality' : lang === 'ky' ? 'Түп Нуска Сапаты' : 'Подлинное Качество'}
              </h4>
              <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed font-light">
                {lang === 'en' 
                  ? 'All watches are delivered with original international warranties and boxes of the manufactures.' 
                  : lang === 'ky' 
                    ? 'Бардык сааттар оригиналдуу эл аралык кепилдиктер жана мануфактуралык кутулар менен жеткирилет.' 
                    : 'Все часы поставляются с оригинальными международными гарантиями и коробками мануфактур.'}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-sm bg-white border border-zinc-200 text-zinc-800 shrink-0">
              <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-zinc-900 text-sm font-sans font-medium tracking-wide">
                {lang === 'en' ? 'Absolute Security' : lang === 'ky' ? 'Абсолюттук Коопсуздук' : 'Абсолютная Безопасность'}
              </h4>
              <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed font-light">
                {lang === 'en' 
                  ? 'Certified GIA & IGI diamonds with unique laser inscriptions on the girdle.' 
                  : lang === 'ky' 
                    ? 'Рундистинде уникалдуу лазердик гравировкасы бар тастыкталган GIA жана IGI бриллианттары.' 
                    : 'Сертифицированные бриллианты GIA и IGI с уникальной лазерной гравировкой на рундисте.'}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-sm bg-white border border-zinc-200 text-zinc-800 shrink-0">
              <svg className="w-5 h-5 stroke-[1.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h4 className="text-zinc-900 text-sm font-sans font-medium tracking-wide">
                {lang === 'en' ? 'Tailored Approach' : lang === 'ky' ? 'Жекече Мамиле' : 'Индивидуальный Подход'}
              </h4>
              <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed font-light">
                {lang === 'en' 
                  ? 'Private secured showroom for viewings and personal insured delivery of valuables.' 
                  : lang === 'ky' 
                    ? 'Презентациялар үчүн жеке кайтарылган шоурум жана баалуулуктарды жеке жеткирүү.' 
                    : 'Частный охраняемый шоурум для презентаций и индивидуальная доставка ценностей.'}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
