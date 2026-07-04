import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import BrandGrid from './components/BrandGrid';
import WatchCatalog from './components/WatchCatalog';
import DiamondCatalog from './components/DiamondCatalog';
import Atelier from './components/Atelier';
import Concierge from './components/Concierge';
import Wishlist from './components/Wishlist';
import InquiriesDashboard from './components/InquiriesDashboard';
import { Watch, Diamond } from './types';
import { Language, TRANSLATIONS } from './translations';
import { Send, CheckCircle2, Phone, ShieldCheck, Mail, MapPin, Clock } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('ru');
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [currency, setCurrency] = useState<'CHF' | 'USD' | 'EUR' | 'RUB'>('CHF');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [showWishlistModal, setShowWishlistModal] = useState<boolean>(false);
  
  // Brand selection filter passed to WatchCatalog
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string>('All');

  // General global inquiry modal state (triggered from simple clicks)
  const [globalInquiryItem, setGlobalInquiryItem] = useState<{ id: string; name: string; type: 'watch' | 'diamond' } | null>(null);
  const [globalInquiryName, setGlobalInquiryName] = useState('');
  const [globalInquiryPhone, setGlobalInquiryPhone] = useState('');
  const [globalInquirySuccess, setGlobalInquirySuccess] = useState('');
  const [globalIsSubmitting, setGlobalIsSubmitting] = useState(false);

  const t = TRANSLATIONS[lang];

  const handleToggleWishlist = (id: string) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSelectBrandFromGrid = (brandName: string) => {
    setSelectedBrandFilter(brandName);
    setCurrentTab('watches');
  };

  const handleOpenGlobalInquiry = (item: Watch | Diamond, type: 'watch' | 'diamond') => {
    const itemName = type === 'watch' 
      ? `${(item as Watch).brand} ${(item as Watch).model}`
      : `${lang === 'en' ? 'Diamond' : 'Бриллиант'} ${(item as Diamond).shape} ${(item as Diamond).carat} Ct`;

    setGlobalInquiryItem({
      id: item.id,
      name: itemName,
      type
    });
    setGlobalInquirySuccess('');
  };

  const handleGlobalInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalInquiryItem || !globalInquiryName || !globalInquiryPhone) return;

    setGlobalIsSubmitting(true);
    try {
      const response = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: globalInquiryItem.type,
          targetId: globalInquiryItem.id,
          targetName: globalInquiryItem.name,
          clientName: globalInquiryName,
          clientPhone: globalInquiryPhone,
          message: `Запрос на VIP-показ предмета: ${globalInquiryItem.name}`
        })
      });

      const data = await response.json();
      if (data.success) {
        setGlobalInquirySuccess(t.watches.successText);
        setGlobalInquiryName('');
        setGlobalInquiryPhone('');
        // Notify dashboard to update
        window.dispatchEvent(new Event('inquiry-submitted'));
      }
    } catch (err) {
      console.error(err);
      alert(lang === 'en' ? 'Error submitting request.' : lang === 'ky' ? 'Суроо-талапты жөнөтүүдө ката кетти.' : 'Произошла ошибка при отправке запроса.');
    } finally {
      setGlobalIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col justify-between selection:bg-amber-500 selection:text-black">
      
      {/* Top Header Bar */}
      <Header
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          // If returning to home or leaving watches, clear brand filters
          if (tab !== 'watches') setSelectedBrandFilter('All');
        }}
        currency={currency}
        setCurrency={setCurrency}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setShowWishlistModal(true)}
        lang={lang}
        setLang={setLang}
      />

      {/* Main Content Sections */}
      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {currentTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-0"
            >
              {/* Hero Stage */}
              <Hero
                onExploreWatches={() => setCurrentTab('watches')}
                onExploreDiamonds={() => setCurrentTab('diamonds')}
                onOpenConcierge={() => setCurrentTab('concierge')}
                lang={lang}
              />
              
              {/* Grid Layout of Prestigious Brands */}
              <BrandGrid
                currency={currency}
                onSelectBrand={handleSelectBrandFromGrid}
                lang={lang}
              />

              {/* Quick Information / Interactive Showroom Promotion Banner */}
              <div className="bg-zinc-900/40 border-t border-b border-zinc-900 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase block mb-2">{t.promo.badge}</span>
                      <h3 className="text-3xl font-sans font-medium tracking-tight text-white">
                        {t.promo.title}
                      </h3>
                      <p className="text-zinc-400 text-sm mt-4 leading-relaxed font-sans">
                        {t.promo.text}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-4 text-xs font-mono">
                        <div className="flex items-center space-x-2 text-emerald-400">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                          <span>{t.promo.certText}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-emerald-400">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                          <span>{t.promo.insuranceText}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Visual Promo Grid card */}
                    <div className="bg-zinc-950 p-8 rounded-2xl border border-zinc-800/60 shadow-2xl relative">
                      <div className="absolute top-4 right-4 text-xl">🇨🇭</div>
                      <h4 className="text-lg font-sans font-medium mb-3 text-amber-400">{t.promo.scheduleTitle}</h4>
                      <p className="text-zinc-400 text-xs mb-6 leading-relaxed font-sans">
                        {t.promo.scheduleText}
                      </p>
                      
                      <div className="space-y-3 text-xs font-mono">
                        <div className="flex justify-between py-1 border-b border-zinc-900">
                          <span className="text-zinc-500">{t.promo.daysWeek}</span>
                          <span className="text-zinc-300">10:00 — 20:00 (CET)</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-zinc-900">
                          <span className="text-zinc-500">{t.promo.sunday}</span>
                          <span className="text-amber-500">{t.promo.sundaySpec}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-zinc-500">{t.promo.consultant}</span>
                          <span className="text-zinc-300">{t.promo.consultantTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inquiries Dashboard Preview on Home tab */}
              <InquiriesDashboard lang={lang} />
            </motion.div>
          )}

          {currentTab === 'watches' && (
            <motion.div
              key="watches"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <WatchCatalog
                currency={currency}
                onInquire={(watch) => handleOpenGlobalInquiry(watch, 'watch')}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                initialBrand={selectedBrandFilter}
                lang={lang}
              />
            </motion.div>
          )}

          {currentTab === 'diamonds' && (
            <motion.div
              key="diamonds"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <DiamondCatalog
                currency={currency}
                onInquire={(diamond) => handleOpenGlobalInquiry(diamond, 'diamond')}
                lang={lang}
              />
            </motion.div>
          )}

          {currentTab === 'configurator' && (
            <motion.div
              key="configurator"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <Atelier
                currency={currency}
                lang={lang}
              />
            </motion.div>
          )}

          {currentTab === 'concierge' && (
            <motion.div
              key="concierge"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <Concierge lang={lang} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Brand Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-12 text-zinc-500 text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            
            <div className="space-y-4">
              <h5 className="text-zinc-300 font-bold uppercase tracking-wider text-sm">Swiss Watch BBS</h5>
              <p className="text-zinc-400 text-xs leading-relaxed">
                {t.footer.description}
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="text-zinc-300 font-bold uppercase tracking-wider text-sm">
                {lang === 'en' ? 'Salon Navigation' : lang === 'ky' ? 'Салондо навигация' : 'Навигация по салону'}
              </h5>
              <ul className="space-y-1.5 text-zinc-400">
                <li><button onClick={() => setCurrentTab('home')} className="hover:text-amber-400">{t.header.home}</button></li>
                <li><button onClick={() => setCurrentTab('watches')} className="hover:text-amber-400">{t.header.watches}</button></li>
                <li><button onClick={() => setCurrentTab('diamonds')} className="hover:text-amber-400">{t.header.diamonds}</button></li>
                <li><button onClick={() => setCurrentTab('configurator')} className="hover:text-amber-400">{t.header.atelier}</button></li>
                <li><button onClick={() => setCurrentTab('concierge')} className="hover:text-amber-400">{t.header.concierge}</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-zinc-300 font-bold uppercase tracking-wider text-sm">
                {lang === 'en' ? 'Guarantee & Privacy' : lang === 'ky' ? 'Кепилдик жана Жашыруундуулук' : 'Гарантия & Конфиденциальность'}
              </h5>
              <ul className="space-y-1.5 text-zinc-400">
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{lang === 'en' ? '100% Manufacture Authentic' : lang === 'ky' ? '100% Түп нуска буюмдар' : '100% Оригиналы мануфактур'}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{lang === 'en' ? 'GIA & IGI Certified' : lang === 'ky' ? 'GIA & IGI Сертификаттары' : 'Сертификаты GIA & IGI'}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{lang === 'en' ? 'Fully Insured Valuables' : lang === 'ky' ? 'Толук камсыздандыруу' : 'Полное страхование ценностей'}</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-zinc-300 font-bold uppercase tracking-wider text-sm">{lang === 'en' ? 'Showroom Contacts' : lang === 'ky' ? 'Шоурум байланыштары' : 'Контакты Шоурума'}</h5>
              <div className="space-y-2 text-zinc-400 font-mono text-[11px]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{lang === 'en' ? 'Rue du Rhône 42, 1204 Geneva, Switzerland' : lang === 'ky' ? ' бул. Эркиндик 21, Бишкек, Кыргызстан' : 'Rue du Rhône 42, 1204 Женева, Швейцария'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>concierge@swisswatchbbs.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{lang === 'en' ? 'Hours: 10:00 — 20:00 CET' : lang === 'ky' ? 'Иш убактысы: 10:00 — 20:00 CET' : 'Часы работы: 10:00 — 20:00 CET'}</span>
                </div>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-zinc-900/80 text-center flex flex-col sm:flex-row sm:justify-between items-center text-[11px] font-mono gap-4">
            <p>&copy; {new Date().getFullYear()} Swiss Watch BBS. {lang === 'en' ? 'All rights reserved. Styled under Haute Horlogerie standards.' : lang === 'ky' ? 'Бардык укуктар корголгон. Haute Horlogerie стандарттары.' : 'Все права защищены. Разработано по стандартам Haute Horlogerie.'}</p>
            <div className="flex space-x-4">
              <span>GIA Member ID: 4019283</span>
              <span>IGI Registry ID: 5920148</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Wishlist Panel Modal */}
      {showWishlistModal && (
        <Wishlist
          wishlistIds={wishlist}
          onToggleWishlist={handleToggleWishlist}
          currency={currency}
          onClose={() => setShowWishlistModal(false)}
        />
      )}

      {/* Global Inquire Modal */}
      {globalInquiryItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-lg shadow-2xl p-6 text-left text-white">
            
            <button
              onClick={() => { setGlobalInquiryItem(null); setGlobalInquirySuccess(''); }}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white font-semibold text-lg hover:scale-110 transition-transform"
            >
              ✕
            </button>

            <h4 className="text-lg font-sans font-medium tracking-wide">
              {lang === 'en' ? 'Reservation & VIP Showing' : lang === 'ky' ? 'Брондоо жана VIP-көрсөтүү' : 'Бронирование и VIP-показ'}
            </h4>
            <p className="text-zinc-500 text-xs mt-1">
              {lang === 'en' 
                ? 'Leave your contact details and our regional consultant will contact you for reservation.' 
                : lang === 'ky' 
                  ? 'Контакт маалыматыңызды калтырыңыз, биздин адис сиз менен байланышат.' 
                  : 'Оставьте ваши контактные данные, и наш региональный консультант свяжется с вами для резервирования.'}
            </p>

            {globalInquirySuccess ? (
              <div className="mt-6 bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-lg text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h5 className="text-emerald-400 font-semibold">{lang === 'en' ? 'Request Approved' : lang === 'ky' ? 'Кабыл алынды' : 'Заявка принята'}</h5>
                <p className="text-zinc-300 text-xs leading-relaxed">{globalInquirySuccess}</p>
                <button
                  onClick={() => { setGlobalInquiryItem(null); setGlobalInquirySuccess(''); }}
                  className="mt-4 text-xs bg-zinc-800 text-white px-4 py-2 rounded font-mono"
                >
                  {lang === 'en' ? 'Close Window' : lang === 'ky' ? 'Жабуу' : 'Закрыть окно'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleGlobalInquirySubmit} className="mt-6 space-y-4">
                
                <div className="bg-zinc-900/60 border border-zinc-850 p-3.5 rounded-lg text-xs font-mono flex justify-between items-center">
                  <span className="text-zinc-500">{lang === 'en' ? 'Selected masterpiece:' : lang === 'ky' ? 'Тандалган шедевр:' : 'Выбранный шедевр:'}</span>
                  <span className="font-semibold text-amber-400">{globalInquiryItem.name}</span>
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 uppercase mb-1">{t.watches.fieldName} *</label>
                  <input
                    type="text"
                    required
                    value={globalInquiryName}
                    onChange={(e) => setGlobalInquiryName(e.target.value)}
                    placeholder={lang === 'en' ? 'Mr. / Ms...' : lang === 'ky' ? 'Мырза / Айым...' : 'Имя отчество...'}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 uppercase mb-1">{t.watches.fieldPhone} *</label>
                  <input
                    type="tel"
                    required
                    value={globalInquiryPhone}
                    onChange={(e) => setGlobalInquiryPhone(e.target.value)}
                    placeholder={lang === 'en' ? '+1 (555) 000-0000' : lang === 'ky' ? '+996 (555) 00-00-00' : '+7 (999) 000-00-00'}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="text-[10px] text-zinc-500 leading-relaxed font-mono">
                  {lang === 'en' 
                    ? 'We guarantee complete absence of spam and 100% privacy of your inquiry.' 
                    : lang === 'ky' 
                      ? 'Сиздин кайрылууңуздун 100% купуялуулугуна толук кепилдик беребиз.' 
                      : 'Мы гарантируем полное отсутствие рассылок и 100% приватность вашего обращения.'}
                </div>

                <button
                  type="submit"
                  disabled={globalIsSubmitting}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black py-3 rounded-lg font-semibold tracking-wider uppercase text-xs transition-colors flex items-center justify-center space-x-2"
                >
                  <span>{globalIsSubmitting ? t.watches.btnSubmitting : (lang === 'en' ? 'Submit VIP Inquiry' : lang === 'ky' ? 'VIP-суроо жөнөтүү' : 'Отправить VIP-запрос')}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
