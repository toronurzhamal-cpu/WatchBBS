import React from 'react';
import { motion } from 'motion/react';
import { Clock, ArrowUpRight, Shield, Star, Award } from 'lucide-react';
import { formatPrice } from '../data';
import { Language, TRANSLATIONS } from '../translations';

interface BrandInfo {
  id: string;
  name: string;
  founded: string;
  image: string;
  startingPriceCHF: number;
}

const BRANDS: BrandInfo[] = [
  {
    id: 'Rolex',
    name: 'Rolex',
    founded: '1905',
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80',
    startingPriceCHF: 12500
  },
  {
    id: 'Patek Philippe',
    name: 'Patek Philippe',
    founded: '1839',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80',
    startingPriceCHF: 45000
  },
  {
    id: 'Omega',
    name: 'Omega',
    founded: '1848',
    image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80',
    startingPriceCHF: 6200
  },
  {
    id: 'Cartier',
    name: 'Cartier',
    founded: '1847',
    image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80',
    startingPriceCHF: 5400
  },
  {
    id: 'Balmain',
    name: 'Balmain',
    founded: '1987',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80',
    startingPriceCHF: 950
  },
  {
    id: 'Ebel',
    name: 'Ebel',
    founded: '1911',
    image: 'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=800&q=80',
    startingPriceCHF: 1800
  }
];

interface BrandGridProps {
  currency: 'CHF' | 'USD' | 'EUR' | 'RUB';
  onSelectBrand: (brandName: string) => void;
  lang: Language;
}

export default function BrandGrid({ currency, onSelectBrand, lang }: BrandGridProps) {
  const t = TRANSLATIONS[lang];

  // Specific localized mappings for brand cards to keep things incredibly tidy and dynamic
  const brandDetails: Record<string, {
    tagline: string;
    specialty: string;
    badge: string;
    origin: string;
  }> = {
    Rolex: {
      tagline: t.brandGrid.rolexDesc,
      specialty: lang === 'en' ? 'High-precision sports chronographs and gold' : lang === 'ky' ? 'Жогорку тактыктагы спорттук хронографтар жана алтын' : 'Высокоточные спортивные хронографы и золото',
      badge: lang === 'en' ? 'Legendary Status' : lang === 'ky' ? 'Легендарлуу Статус' : 'Легендарный статус',
      origin: lang === 'en' ? 'Geneva, Switzerland' : lang === 'ky' ? 'Женева, Швейцария' : 'Женева, Швейцария'
    },
    'Patek Philippe': {
      tagline: t.brandGrid.patekDesc,
      specialty: lang === 'en' ? 'Complicated manufacture calibers and complications' : lang === 'ky' ? 'Татаал мануфактуралык калибрлер жана кошумчалар' : 'Сложнейшие мануфактурные калибры и усложнения',
      badge: lang === 'en' ? 'Holy Grail' : lang === 'ky' ? 'Ыйык Грааль' : 'Священный Грааль',
      origin: lang === 'en' ? 'Geneva, Switzerland' : lang === 'ky' ? 'Женева, Швейцария' : 'Женева, Швейцария'
    },
    Omega: {
      tagline: t.brandGrid.omegaDesc,
      specialty: lang === 'en' ? 'Co-Axial Master Chronometer, magnetic field resistance' : lang === 'ky' ? 'Коаксиалдуу Master Chronometer, магниттик талаага туруктуулук' : 'Коаксиальный Master Chronometer, защита от магнитных полей',
      badge: lang === 'en' ? 'Space Tested' : lang === 'ky' ? 'Космосто сыналган' : 'Испытано космосом',
      origin: lang === 'en' ? 'Biel, Switzerland' : lang === 'ky' ? 'Бьен, Швейцария' : 'Бьен, Швейцария'
    },
    Cartier: {
      tagline: t.brandGrid.cartierDesc,
      specialty: lang === 'en' ? 'Roman numerals, sapphire cabochons, skeleton dials' : lang === 'ky' ? 'Рим цифралары, сапфир кабошондору, скелетондор' : 'Римская разметка, сапфировые кабошоны, скелетоны',
      badge: lang === 'en' ? 'King of Jewelers' : lang === 'ky' ? 'Зергерлердин Падышасы' : 'Король ювелиров',
      origin: lang === 'en' ? 'La Chaux-de-Fonds, Switzerland / Paris' : lang === 'ky' ? 'Ла-Шо-де-Фон, Швейцария / Париж' : 'Ла-Шо-де-Фон, Швейцария / Париж'
    },
    Balmain: {
      tagline: t.brandGrid.balmainDesc,
      specialty: lang === 'en' ? 'Arabesque motifs, mother of pearl, Wesselton diamonds' : lang === 'ky' ? 'Арабеска оюмдары, перламутр, Wesselton бриллианттары' : 'Арабесковые узоры, перламутр, бриллианты Wesselton',
      badge: lang === 'en' ? 'Haute Couture' : lang === 'ky' ? 'Кутюрдук Эстетика' : 'Кутюрная эстетика',
      origin: lang === 'en' ? 'Saint-Imier, Switzerland' : lang === 'ky' ? 'Сент-Имье, Швейцария' : 'Сент-Имье, Швейцария'
    },
    Ebel: {
      tagline: t.brandGrid.ebelDesc,
      specialty: lang === 'en' ? 'Signature ergonomic Wave bracelet and screw bezel' : lang === 'ky' ? 'Фирмалык эргономикалык Wave браслети жана бурама безели' : 'Фирменный эргономичный браслет Wave и винтовой безель',
      badge: lang === 'en' ? 'Architects of Time' : lang === 'ky' ? 'Убакыттын Архитекторлору' : 'Архитекторы времени',
      origin: lang === 'en' ? 'La Chaux-de-Fonds, Switzerland' : lang === 'ky' ? 'Ла-Шо-де-Фон, Швейцария' : 'Ла-Шо-де-Фон, Швейцария'
    }
  };

  return (
    <div className="bg-sand py-16 text-zinc-900 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-[10px] font-sans tracking-[0.25em] text-champagne-dark uppercase block mb-2 font-semibold">
              {lang === 'en' ? 'Authorized Brands' : lang === 'ky' ? 'Авторизацияланган бренддер' : 'Авторизованные бренды'}
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-zinc-900">
              {t.brandGrid.title}
            </h3>
            <div className="w-12 h-[1.5px] bg-champagne-dark mt-3" />
          </div>
          <p className="text-zinc-650 text-xs sm:text-sm max-w-md font-sans mt-4 md:mt-0 leading-relaxed font-light">
            {t.brandGrid.subtitle}
          </p>
        </div>

        {/* Grid Layout - Clean editorial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BRANDS.map((brand, idx) => {
            const details = brandDetails[brand.id] || {
              tagline: brand.id,
              specialty: '',
              badge: '',
              origin: ''
            };

            return (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => onSelectBrand(brand.id)}
                className="group cursor-pointer bg-white border border-zinc-200 hover:border-zinc-400 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 flex flex-col justify-between"
              >
                {/* Card Image section */}
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 opacity-90 group-hover:opacity-100 group-hover:scale-102 transition-all duration-700"
                  />
                  
                  {/* Subtle vignette cover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  
                  {/* Corner Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-zinc-200 px-3 py-1 rounded-sm">
                    <span className="text-[8px] font-sans tracking-[0.2em] text-zinc-800 uppercase font-semibold">
                      {details.badge}
                    </span>
                  </div>

                  {/* Founded overlay */}
                  <div className="absolute bottom-3 right-4 bg-white/80 px-2 py-0.5 rounded-sm text-[9px] font-mono text-zinc-650">
                    {t.brandGrid.founded} {brand.founded} {lang === 'en' ? '' : 'г.'}
                  </div>
                </div>

                {/* Card Content section */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="text-xl font-serif font-light tracking-wide text-zinc-900 group-hover:text-champagne-dark transition-colors">
                        {brand.name}
                      </h4>
                      <span className="text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                        <ArrowUpRight className="w-4 h-4 text-zinc-800 stroke-[1.5]" />
                      </span>
                    </div>
                    
                    <p className="text-[9px] font-mono text-zinc-400 uppercase mt-1">
                      {lang === 'en' ? 'Origin' : lang === 'ky' ? 'Келип чыгышы' : 'Происхождение'}: {details.origin}
                    </p>
                    
                    <p className="text-zinc-600 text-xs mt-3.5 leading-relaxed font-sans font-light">
                      {details.tagline}
                    </p>
                  </div>

                  {/* Highlights Table */}
                  <div className="mt-5 pt-4 border-t border-zinc-100 space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-zinc-400 uppercase tracking-wider">
                        {lang === 'en' ? 'Specialty:' : lang === 'ky' ? 'Адистешүүсү:' : 'Специализация:'}
                      </span>
                      <span className="text-zinc-700 font-sans text-xs max-w-[170px] truncate text-right">
                        {details.specialty}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-zinc-400 uppercase tracking-wider">
                        {lang === 'en' ? 'Min Entry:' : lang === 'ky' ? 'Минималдуу баасы:' : 'Минимальный порог:'}
                      </span>
                      <span className="text-zinc-900 font-bold text-xs">
                        {lang === 'en' ? 'from' : lang === 'ky' ? 'баштап' : 'от'} {formatPrice(brand.startingPriceCHF, 'CHF', currency)}
                      </span>
                    </div>
                  </div>

                  {/* Direct Action Indicator */}
                  <div className="mt-4 pt-3 flex justify-end">
                    <span className="text-[9px] font-sans font-medium text-champagne-dark tracking-[0.15em] uppercase group-hover:underline">
                      {lang === 'en' ? `Explore Catalog` : lang === 'ky' ? `Каталогду көрүү` : `Смотреть каталог`} &rarr;
                    </span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
