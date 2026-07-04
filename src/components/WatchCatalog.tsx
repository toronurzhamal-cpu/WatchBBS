import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Watch } from '../types';
import { WATCHES, formatPrice } from '../data';
import { Search, Info, SlidersHorizontal, CheckCircle2, Bookmark, Heart, Send } from 'lucide-react';
import { Language, TRANSLATIONS, getLocalizedWatchSpecs, getLocalizedDescription } from '../translations';

interface WatchCatalogProps {
  currency: 'CHF' | 'USD' | 'EUR' | 'RUB';
  onInquire: (watch: Watch) => void;
  wishlist: string[];
  onToggleWishlist: (watchId: string) => void;
  initialBrand?: string;
  lang: Language;
}

export default function WatchCatalog({
  currency,
  onInquire,
  wishlist,
  onToggleWishlist,
  initialBrand = 'All',
  lang
}: WatchCatalogProps) {
  const t = TRANSLATIONS[lang];

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedWatchForDetails, setSelectedWatchForDetails] = useState<Watch | null>(null);

  // Sync brand selection when changed from home screen
  React.useEffect(() => {
    setSelectedBrand(initialBrand);
  }, [initialBrand]);

  // Inquiry form states inside Details modal
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [formSuccessMsg, setFormSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Unique brands list
  const brands = ['All', ...Array.from(new Set(WATCHES.map(w => w.brand)))];

  // Filtered list
  const filteredWatches = WATCHES.filter(watch => {
    const matchesSearch = 
      watch.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      watch.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      watch.reference.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBrand = selectedBrand === 'All' || watch.brand === selectedBrand;
    
    return matchesSearch && matchesBrand;
  });

  const handleModalSubmit = async (e: React.FormEvent, watch: Watch) => {
    e.preventDefault();
    if (!inquiryName || !inquiryPhone) {
      alert(lang === 'en' ? 'Please fill out Name and Phone fields.' : lang === 'ky' ? 'Сураныч, Атыңызды жана Телефон номериңизди толтуруңуз.' : 'Пожалуйста, заполните Имя и Телефон для связи.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'watch',
          targetId: watch.id,
          targetName: `${watch.brand} ${watch.model}`,
          clientName: inquiryName,
          clientPhone: inquiryPhone,
          clientEmail: inquiryEmail,
          message: inquiryMessage || `Запрос на частный показ часов ${watch.brand} ${watch.model} (${watch.reference})`
        })
      });

      const data = await response.json();
      if (data.success) {
        // Localize success message if desired or use backend response
        setFormSuccessMsg(lang === 'en' ? 'Our VIP manager will contact you within 10 minutes.' : lang === 'ky' ? 'Биздин VIP-менеджер сиз менен 10 мүнөттүн ичинде байланышат.' : 'Наш VIP-менеджер свяжется с вами в течение 10 минут.');
        setInquiryName('');
        setInquiryPhone('');
        setInquiryEmail('');
        setInquiryMessage('');
        // Trigger parent state update if dashboard is watching
        window.dispatchEvent(new Event('inquiry-submitted'));
      }
    } catch (err) {
      console.error(err);
      alert(lang === 'en' ? 'Error submitting inquiry.' : lang === 'ky' ? 'Суроо-талапты жөнөтүүдө ката кетти.' : 'Произошла ошибка при отправке заявки.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-alabaster py-16 text-zinc-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-zinc-100 border border-zinc-200 px-4 py-1.5 rounded-sm text-zinc-800 text-xs tracking-[0.2em] uppercase font-sans mb-4">
            <span>{t.watches.badge}</span>
          </div>
          <h2 className="text-3.5xl sm:text-5xl font-serif tracking-tight font-light text-zinc-900 leading-tight">
            {t.watches.title} <br />
            <span className="italic text-champagne-dark">{t.watches.titleAccent}</span>
          </h2>
          <div className="w-16 h-[1px] bg-zinc-300 mx-auto my-6" />
          <p className="text-zinc-500 text-sm sm:text-base font-sans leading-relaxed font-light">
            {t.watches.subtitle}
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col lg:flex-row gap-6 justify-between items-center bg-white p-6 rounded-sm border border-zinc-200 mb-12 shadow-sm relative">
          
          {/* Search Box */}
          <div className="relative w-full lg:max-w-sm">
            <span className="absolute inset-y-0 left-3.5 flex items-center text-zinc-400">
              <Search className="w-4 h-4 stroke-[1.5]" />
            </span>
            <input
              type="text"
              placeholder={t.watches.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 focus:border-zinc-500 rounded-sm pl-11 pr-4 py-3 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none transition-all duration-300 font-sans"
            />
          </div>

          {/* Brand Pills */}
          <div className="flex flex-wrap gap-2 justify-center w-full lg:w-auto">
            {brands.map(brand => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-4 py-2 rounded-sm text-[10px] font-sans tracking-[0.15em] uppercase transition-all duration-300 ${
                  selectedBrand === brand
                    ? 'bg-zinc-900 text-white font-medium shadow-sm'
                    : 'bg-zinc-50 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200'
                }`}
              >
                {brand === 'All' ? t.watches.allBrands : brand}
              </button>
            ))}
          </div>

        </div>

        {/* Catalog Grid */}
        {filteredWatches.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-sm border border-zinc-200">
            <SlidersHorizontal className="w-12 h-12 text-zinc-300 mx-auto mb-4 stroke-[1]" />
            <p className="text-zinc-500 text-base font-light">{t.watches.noResults}</p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedBrand('All'); }}
              className="text-champagne-dark hover:underline mt-2 text-sm font-medium font-sans"
            >
              {lang === 'en' ? 'Reset filters' : lang === 'ky' ? 'Фильтрлерди баштапкы абалга келтирүү' : 'Сбросить фильтры'}
            </button>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredWatches.map((watch, idx) => {
              const isWishlisted = wishlist.includes(watch.id);
              const localizedDesc = getLocalizedDescription(watch.id, watch.description, lang);
              const localizedSpecs = getLocalizedWatchSpecs(watch.specs, lang);

              return (
                <motion.div 
                  key={watch.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
                  className="group bg-white border border-zinc-200 hover:border-zinc-400 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 flex flex-col justify-between"
                >
                  {/* Image Holder */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-50 border-b border-zinc-100">
                    <img 
                      src={watch.image} 
                      alt={`${watch.brand} ${watch.model}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 opacity-95 group-hover:opacity-100"
                    />
                    
                    {/* Brand Badge overlay */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-zinc-200 px-3 py-1 rounded-sm">
                      <span className="text-[9px] font-sans tracking-widest text-zinc-800 uppercase font-semibold">
                        {watch.brand}
                      </span>
                    </div>

                    {/* Wishlist Button Overlay */}
                    <button
                      onClick={() => onToggleWishlist(watch.id)}
                      className="absolute top-4 right-4 p-2.5 rounded-sm bg-white/90 hover:bg-zinc-950 text-zinc-700 hover:text-white border border-zinc-200 transition-colors"
                      title={isWishlisted ? (lang === 'en' ? 'Remove from wishlist' : lang === 'ky' ? 'Тандалгандан өчүрүү' : 'Удалить из избранного') : (lang === 'en' ? 'Add to wishlist' : lang === 'ky' ? 'Тандалганга кошуу' : 'Добавить в избранное')}
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500 stroke-rose-500' : ''}`} />
                    </button>
                  </div>

                  {/* Body Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-xl font-serif font-light tracking-wide text-zinc-900 leading-snug">
                          {watch.model}
                        </h3>
                      </div>
                      <p className="text-zinc-400 text-xs font-mono mt-1">
                        {lang === 'en' ? 'Ref:' : lang === 'ky' ? 'Реф:' : 'Реф:'} {watch.reference}
                      </p>
                      
                      <p className="text-zinc-650 text-xs mt-3.5 line-clamp-3 leading-relaxed font-sans font-light">
                        {localizedDesc}
                      </p>
                    </div>

                    {/* Technical short highlights */}
                    <div className="bg-zinc-50 p-4 rounded-sm border border-zinc-100 space-y-2">
                      <div className="flex justify-between text-[10px] font-mono">
                        <span className="text-zinc-400 uppercase tracking-wider">{t.watches.specMovement}:</span>
                        <span className="text-zinc-800 font-semibold truncate max-w-[180px] text-right">
                          {localizedSpecs.movement?.value || watch.specs.movement}
                        </span>
                      </div>
                      <div className="flex justify-between text-[10px] font-mono">
                        <span className="text-zinc-400 uppercase tracking-wider">
                          {lang === 'en' ? 'Specs:' : lang === 'ky' ? 'Өлчөмү / Корпусу:' : 'Диаметр / Материал:'}
                        </span>
                        <span className="text-zinc-800 font-semibold">
                          {watch.specs.diameter} • {localizedSpecs.caseMaterial?.value || watch.specs.caseMaterial}
                        </span>
                      </div>
                    </div>

                    {/* Pricing and Action row */}
                    <div className="pt-2 flex items-center justify-between">
                      <div>
                        <span className="block text-[8px] font-mono text-zinc-400 uppercase">{t.watches.priceLabel}</span>
                        <span className="text-base font-bold text-zinc-900 font-mono">
                          {formatPrice(watch.price, 'CHF', currency)}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedWatchForDetails(watch)}
                          className="p-2.5 rounded-sm bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-600 transition-all duration-300"
                          title={t.watches.btnDetails}
                        >
                          <Info className="w-4 h-4 stroke-[1.5]" />
                        </button>
                        
                        <button
                          onClick={() => onInquire(watch)}
                          className="bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2.5 text-[10px] font-medium uppercase tracking-widest rounded-sm transition-all duration-300 font-sans shadow-sm"
                        >
                          {t.watches.btnInquire}
                        </button>
                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Detailed Modal Overlay */}
        {selectedWatchForDetails && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="relative bg-white border border-zinc-200 rounded-sm w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl p-6 md:p-8 text-left text-zinc-900">
              
              {/* Close Button */}
              <button
                onClick={() => { setSelectedWatchForDetails(null); setFormSuccessMsg(''); }}
                className="absolute top-6 right-6 text-zinc-400 hover:text-zinc-900 font-light text-xl hover:scale-105 transition-transform"
              >
                ✕
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                
                {/* Watch imagery / specs */}
                <div>
                  <img
                    src={selectedWatchForDetails.image}
                    alt={selectedWatchForDetails.model}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover rounded-sm border border-zinc-100"
                  />
                  
                  <h3 className="text-2xl sm:text-3xl font-serif font-light mt-6 tracking-wide text-zinc-900">
                    {selectedWatchForDetails.brand} {selectedWatchForDetails.model}
                  </h3>
                  <p className="text-champagne-dark text-xs font-mono mt-1 uppercase tracking-widest font-semibold">
                    {lang === 'en' ? 'Reference Number:' : lang === 'ky' ? 'Шилтеме номери:' : 'Референтный номер:'} {selectedWatchForDetails.reference}
                  </p>

                  <p className="text-zinc-600 text-sm mt-4 leading-relaxed font-sans font-light">
                    {getLocalizedDescription(selectedWatchForDetails.id, selectedWatchForDetails.description, lang)}
                  </p>

                  {/* Spec Sheet Table */}
                  <div className="mt-6 border-t border-zinc-100 pt-4 space-y-3">
                    <h4 className="text-zinc-400 font-sans text-[10px] uppercase tracking-widest font-semibold">
                      {lang === 'en' ? 'Manufacture Specifications:' : lang === 'ky' ? 'Мануфактуранын мүнөздөмөсү:' : 'Спецификация мануфактуры:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono border border-zinc-150 bg-zinc-50 p-4 rounded-sm">
                      {Object.values(getLocalizedWatchSpecs(selectedWatchForDetails.specs, lang)).map((specItem: any, idx) => (
                        <React.Fragment key={idx}>
                          <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{specItem.label}:</span>
                          <span className="text-zinc-800 text-right font-medium">{specItem.value}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {selectedWatchForDetails.gems && (
                    <div className="mt-4 p-3 rounded-sm bg-zinc-50 border border-zinc-150 text-zinc-700 text-xs font-light">
                      💎 <strong className="font-medium">{t.watches.specGems}:</strong> {
                        // Dynamically translate or fall back
                        lang === 'en' 
                          ? 'Optional: bezel set with Belgian baguette diamonds'
                          : lang === 'ky'
                            ? 'Кошумча: бельгиялык багет бриллианттары менен кооздолгон безель'
                            : selectedWatchForDetails.gems
                      }
                    </div>
                  )}
                </div>

                {/* Showroom Viewing Form */}
                <div className="bg-zinc-50/60 p-6 rounded-sm border border-zinc-200">
                  <h4 className="text-xl font-serif font-light tracking-wide text-zinc-900">{t.watches.vipFormTitle}</h4>
                  <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed font-light">
                    {t.watches.vipFormSubtitle}
                  </p>

                  {formSuccessMsg ? (
                    <div className="mt-6 bg-emerald-50 border border-emerald-200 p-6 rounded-sm text-center space-y-3">
                      <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto stroke-[1.5]" />
                      <h5 className="text-emerald-800 font-semibold text-base">{t.watches.successTitle}</h5>
                      <p className="text-zinc-600 text-xs leading-relaxed font-light">{formSuccessMsg}</p>
                      <button
                        onClick={() => { setSelectedWatchForDetails(null); setFormSuccessMsg(''); }}
                        className="mt-4 text-xs bg-zinc-900 hover:bg-zinc-800 text-white font-sans tracking-widest uppercase px-4 py-2 rounded-sm"
                      >
                        {lang === 'en' ? 'Return to Catalog' : lang === 'ky' ? 'Каталогко кайтуу' : 'Вернуться к каталогу'}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={(e) => handleModalSubmit(e, selectedWatchForDetails)} className="mt-6 space-y-4">
                      
                      <div className="border border-zinc-200 bg-white p-3 rounded-sm flex justify-between items-center shadow-xs">
                        <span className="text-xs text-zinc-500 font-light">
                          {lang === 'en' ? 'Selected Model:' : lang === 'ky' ? 'Тандалган модель:' : 'Интересующая модель:'}
                        </span>
                        <span className="text-xs font-semibold text-zinc-900 font-mono">
                          {selectedWatchForDetails.brand} {selectedWatchForDetails.model}
                        </span>
                      </div>

                      <div className="border border-zinc-200 bg-white p-3 rounded-sm flex justify-between items-center shadow-xs">
                        <span className="text-xs text-zinc-500 font-light">
                          {lang === 'en' ? 'Estimated Value:' : lang === 'ky' ? 'Болжолдуу баасы:' : 'Стоимость в выбранной валюте:'}
                        </span>
                        <span className="text-sm font-bold text-zinc-900 font-mono">
                          {formatPrice(selectedWatchForDetails.price, 'CHF', currency)}
                        </span>
                      </div>

                      <div>
                        <label className="block text-[10px] font-sans tracking-widest text-zinc-400 uppercase mb-1 font-semibold">{t.watches.fieldName} *</label>
                        <input
                          type="text"
                          required
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          placeholder={lang === 'en' ? 'Mr. / Ms...' : lang === 'ky' ? 'Мырза / Айым...' : 'Господин / Госпожа...'}
                          className="w-full bg-white border border-zinc-250 rounded-sm px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-zinc-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-sans tracking-widest text-zinc-400 uppercase mb-1 font-semibold">{t.watches.fieldPhone} *</label>
                        <input
                          type="tel"
                          required
                          value={inquiryPhone}
                          onChange={(e) => setInquiryPhone(e.target.value)}
                          placeholder={lang === 'en' ? '+1 (555) 000-0000 or WhatsApp...' : lang === 'ky' ? '+996 (555) 00-00-00 же Telegram...' : '+7 (999) 000-00-00 или Telegram...'}
                          className="w-full bg-white border border-zinc-250 rounded-sm px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-zinc-500 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-sans tracking-widest text-zinc-400 uppercase mb-1 font-semibold">{t.watches.fieldEmail}</label>
                        <input
                          type="email"
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                          placeholder="client@luxury.com"
                          className="w-full bg-white border border-zinc-250 rounded-sm px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-zinc-500 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-sans tracking-widest text-zinc-400 uppercase mb-1 font-semibold">{t.watches.fieldMessage}</label>
                        <textarea
                          rows={3}
                          value={inquiryMessage}
                          onChange={(e) => setInquiryMessage(e.target.value)}
                          placeholder={lang === 'en' ? 'E.g., preferred viewing date, or custom bezel diamonds...' : lang === 'ky' ? 'Мисалы: безелди бриллиант менен кооздоо каалоосу же чалуу убактысы...' : 'Например: желаю также подобрать бриллиант для инкрустации безеля, или удобное время для звонка...'}
                          className="w-full bg-white border border-zinc-250 rounded-sm px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-zinc-500"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-3 rounded-sm font-medium tracking-widest uppercase text-xs transition-colors flex items-center justify-center space-x-2"
                      >
                        <span>{isSubmitting ? t.watches.btnSubmitting : t.watches.btnSubmitInquiry}</span>
                        <Send className="w-3.5 h-3.5 stroke-[1.5]" />
                      </button>

                    </form>
                  )}

                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
