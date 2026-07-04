import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Diamond } from '../types';
import { DIAMONDS, formatPrice } from '../data';
import { Search, Gem, ShieldCheck, CheckCircle, Info, Send, Sparkles, Filter } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface DiamondCatalogProps {
  currency: 'CHF' | 'USD' | 'EUR' | 'RUB';
  onInquire: (diamond: Diamond) => void;
  lang: Language;
}

export default function DiamondCatalog({ currency, onInquire, lang }: DiamondCatalogProps) {
  const t = TRANSLATIONS[lang];

  // Filters state
  const [selectedShape, setSelectedShape] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [selectedClarity, setSelectedClarity] = useState<string>('All');
  const [selectedCert, setSelectedCert] = useState<string>('All');
  
  // Detail views state
  const [selectedDiamondForDetails, setSelectedDiamondForDetails] = useState<Diamond | null>(null);
  
  // Inquiry form states
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [formSuccessMsg, setFormSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter lists with dynamic translations
  const shapes = ['All', 'Round', 'Princess', 'Emerald', 'Oval', 'Cushion'];
  const colors = ['All', 'D', 'E', 'F'];
  const clarities = ['All', 'FL', 'IF', 'VVS1', 'VVS2'];
  const certs = ['All', 'GIA', 'IGI'];

  const getLocalizedShape = (shape: string) => {
    const map: Record<string, Record<Language, string>> = {
      All: { ru: 'Все формы огранки', en: 'All Cut Shapes', ky: 'Огранканын бардык формалары' },
      Round: { ru: 'Круглая (Round)', en: 'Round Cut', ky: 'Тегерек (Round)' },
      Princess: { ru: 'Принцесса (Princess)', en: 'Princess Cut', ky: 'Принцесса (Princess)' },
      Emerald: { ru: 'Изумруд (Emerald)', en: 'Emerald Cut', ky: 'Изумруд (Emerald)' },
      Oval: { ru: 'Овал (Oval)', en: 'Oval Cut', ky: 'Овал (Oval)' },
      Cushion: { ru: 'Кушон (Cushion)', en: 'Cushion Cut', ky: 'Кушон (Cushion)' }
    };
    return map[shape]?.[lang] || `${shape} Cut`;
  };

  const getLocalizedColor = (color: string) => {
    if (color === 'All') {
      return lang === 'en' ? 'All Top Colors (D-F)' : lang === 'ky' ? 'Бардык жогорку түстөр (D-F)' : 'Все высшие цвета (D-F)';
    }
    return lang === 'en' ? `Color Grade ${color} (Colorless)` : lang === 'ky' ? `${color} Түс тобу (Түссүз)` : `Группа цвета ${color} (Бесцветный)`;
  };

  const getLocalizedClarity = (clarity: string) => {
    if (clarity === 'All') {
      return lang === 'en' ? 'All Clarity Levels' : lang === 'ky' ? 'Бардык тазалык деңгээлдери' : 'Все уровни чистоты';
    }
    return lang === 'en' ? `Clarity ${clarity}` : lang === 'ky' ? `Тазалыгы ${clarity}` : `Чистота ${clarity}`;
  };

  const getLocalizedCert = (cert: string) => {
    if (cert === 'All') {
      return lang === 'en' ? 'All Lab Certificates' : lang === 'ky' ? 'Бардык тастыктамалар (GIA & IGI)' : 'Все институты (GIA & IGI)';
    }
    return lang === 'en' ? `${cert} Certificate` : lang === 'ky' ? `${cert} Тастыктамасы` : `Паспорт ${cert}`;
  };

  const filteredDiamonds = DIAMONDS.filter(diamond => {
    const matchesShape = selectedShape === 'All' || diamond.shape === selectedShape;
    const matchesColor = selectedColor === 'All' || diamond.color === selectedColor;
    const matchesClarity = selectedClarity === 'All' || diamond.clarity === selectedClarity;
    const matchesCert = selectedCert === 'All' || diamond.certificate === selectedCert;
    return matchesShape && matchesColor && matchesClarity && matchesCert;
  });

  const handleInquirySubmit = async (e: React.FormEvent, diamond: Diamond) => {
    e.preventDefault();
    if (!inquiryName || !inquiryPhone) {
      alert(lang === 'en' ? 'Please fill out Name and Phone fields.' : lang === 'ky' ? 'Сураныч, Атыңызды жана Телефон номериңизди толтуруңуз.' : 'Пожалуйста, укажите имя и телефон для связи.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'diamond',
          targetId: diamond.id,
          targetName: `Бриллиант ${diamond.shape} ${diamond.carat} ct (${diamond.certificate})`,
          clientName: inquiryName,
          clientPhone: inquiryPhone,
          clientEmail: inquiryEmail,
          message: inquiryMessage || `Интересует бельгийский сертифицированный бриллиант ${diamond.shape} ${diamond.carat} карат, Цвет ${diamond.color}, Чистота ${diamond.clarity}. Номер сертификата ${diamond.certificate} #${diamond.certNumber}`
        })
      });

      const data = await response.json();
      if (data.success) {
        setFormSuccessMsg(t.diamonds.successText);
        setInquiryName('');
        setInquiryPhone('');
        setInquiryEmail('');
        setInquiryMessage('');
        window.dispatchEvent(new Event('inquiry-submitted'));
      }
    } catch (err) {
      console.error(err);
      alert(lang === 'en' ? 'Error submitting booking.' : lang === 'ky' ? 'Суроо-талапты жөнөтүүдө ката кетти.' : 'Произошла ошибка при отправке заявки.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-alabaster py-16 text-zinc-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Diamond Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-zinc-100 border border-zinc-200 px-4 py-1.5 rounded-sm text-zinc-800 text-xs tracking-[0.2em] uppercase font-sans mb-4">
            <Sparkles className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>{t.diamonds.badge}</span>
          </div>
          <h2 className="text-3.5xl sm:text-5xl font-serif tracking-tight font-light text-zinc-900 leading-tight">
            {t.diamonds.title} <br />
            <span className="italic text-champagne-dark">{t.diamonds.titleAccent}</span>
          </h2>
          <div className="w-16 h-[1px] bg-zinc-300 mx-auto my-6" />
          <p className="text-zinc-500 text-sm sm:text-base font-sans leading-relaxed font-light">
            {t.diamonds.subtitle}
          </p>
        </div>

        {/* Filters Panel */}
        <div className="bg-white p-6 sm:p-8 rounded-sm border border-zinc-200 mb-12 shadow-sm relative">
          
          <div className="flex items-center space-x-2.5 mb-6 pb-4 border-b border-zinc-155">
            <Filter className="w-4 h-4 text-zinc-800 stroke-[1.5]" />
            <h4 className="text-xs font-sans uppercase tracking-[0.15em] text-zinc-800 font-semibold">{t.diamonds.filterTitle}</h4>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Shape */}
            <div className="space-y-2">
              <label className="block text-[10px] font-sans text-zinc-400 uppercase tracking-widest font-semibold">{t.diamonds.filterShape}</label>
              <select
                value={selectedShape}
                onChange={(e) => setSelectedShape(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 hover:border-zinc-300 focus:border-zinc-500 rounded-sm px-4 py-3 text-xs text-zinc-700 focus:outline-none transition-all duration-300 font-sans cursor-pointer"
              >
                {shapes.map(s => <option key={s} value={s}>{getLocalizedShape(s)}</option>)}
              </select>
            </div>

            {/* Color */}
            <div className="space-y-2">
              <label className="block text-[10px] font-sans text-zinc-400 uppercase tracking-widest font-semibold">{t.diamonds.filterColor}</label>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 hover:border-zinc-300 focus:border-zinc-500 rounded-sm px-4 py-3 text-xs text-zinc-700 focus:outline-none transition-all duration-300 font-sans cursor-pointer"
              >
                {colors.map(c => <option key={c} value={c}>{getLocalizedColor(c)}</option>)}
              </select>
            </div>

            {/* Clarity */}
            <div className="space-y-2">
              <label className="block text-[10px] font-sans text-zinc-400 uppercase tracking-widest font-semibold">{t.diamonds.filterClarity}</label>
              <select
                value={selectedClarity}
                onChange={(e) => setSelectedClarity(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 hover:border-zinc-300 focus:border-zinc-500 rounded-sm px-4 py-3 text-xs text-zinc-700 focus:outline-none transition-all duration-300 font-sans cursor-pointer"
              >
                {clarities.map(cl => <option key={cl} value={cl}>{getLocalizedClarity(cl)}</option>)}
              </select>
            </div>

            {/* Certificate */}
            <div className="space-y-2">
              <label className="block text-[10px] font-sans text-zinc-400 uppercase tracking-widest font-semibold">{t.diamonds.filterCert}</label>
              <select
                value={selectedCert}
                onChange={(e) => setSelectedCert(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 hover:border-zinc-300 focus:border-zinc-500 rounded-sm px-4 py-3 text-xs text-zinc-700 focus:outline-none transition-all duration-300 font-sans cursor-pointer"
              >
                {certs.map(cr => <option key={cr} value={cr}>{getLocalizedCert(cr)}</option>)}
              </select>
            </div>

          </div>
        </div>

        {/* Diamond Catalog Grid */}
        {filteredDiamonds.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-sm border border-zinc-200">
            <Gem className="w-12 h-12 text-zinc-300 mx-auto mb-4 stroke-[1]" />
            <p className="text-zinc-500 font-light">{t.diamonds.noResults}</p>
            <p className="text-zinc-400 text-xs mt-1 font-light">{t.diamonds.noResultsSub}</p>
            <button 
              onClick={() => { setSelectedShape('All'); setSelectedColor('All'); setSelectedClarity('All'); setSelectedCert('All'); }}
              className="text-champagne-dark hover:underline mt-4 text-xs font-sans tracking-widest uppercase font-semibold"
            >
              {lang === 'en' ? 'Reset all options' : lang === 'ky' ? 'Баардык параметрлерди өчүрүү' : 'Сбросить все параметры'}
            </button>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredDiamonds.map((diamond, idx) => (
              <motion.div 
                key={diamond.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
                className="bg-white border border-zinc-200 hover:border-zinc-400 rounded-sm p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-500 relative group"
              >
                {/* Visual Image / Diamond Render Placeholder */}
                <div className="relative aspect-[4/3] rounded-sm overflow-hidden bg-zinc-50 flex items-center justify-center p-4 border border-zinc-100 mb-6">
                  <img
                    src={diamond.image}
                    alt={`${diamond.shape} Diamond`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-sm opacity-95 group-hover:scale-102 transition-all duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-zinc-900/90 border border-zinc-700 px-2 py-0.5 rounded-sm text-[8px] font-sans tracking-[0.1em] text-white">
                    TRIPLE EXCELLENT
                  </div>
                  <div className="absolute top-4 right-4 bg-white border border-zinc-200 px-2.5 py-0.5 rounded-sm text-[8px] font-sans tracking-[0.1em] text-zinc-800 font-semibold uppercase">
                    {diamond.certificate}
                  </div>
                </div>

                {/* Specs Copy */}
                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xl font-serif font-light tracking-wide text-zinc-900">
                      {diamond.shape} <span className="text-xs font-mono text-zinc-400 italic block sm:inline sm:ml-1">
                        {lang === 'en' ? 'Cut Diamond' : lang === 'ky' ? 'Огранкалуу бриллиант' : 'Огранка'}
                      </span>
                    </h3>
                    <span className="text-xl font-bold font-mono text-zinc-950">
                      {diamond.carat.toFixed(2)} Ct
                    </span>
                  </div>
                  
                  <p className="text-zinc-600 text-xs mt-3.5 font-sans line-clamp-3 leading-relaxed font-light">
                    {lang === 'en' 
                      ? `Exemplary investment diamond with perfect light output and maximum color transparency. GIA/IGI certified.`
                      : lang === 'ky'
                        ? `Эң сонун жарык чагылуусу жана максималдуу түстүн тазалыгы бар инвестициялык класс бриллиант. GIA/IGI тастыкталган.`
                        : diamond.description
                    }
                  </p>

                  {/* Certified Specs Table */}
                  <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-y border-zinc-100 py-4 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Color:' : lang === 'ky' ? 'Түсү (Color):' : 'Цвет (Color):'}</span>
                      <span className="text-zinc-800 font-semibold">{diamond.color} ({lang === 'en' ? 'Top' : lang === 'ky' ? 'Эң жогорку' : 'Высший'})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Clarity:' : lang === 'ky' ? 'Тазалыгы (Clarity):' : 'Чистота (Clarity):'}</span>
                      <span className="text-emerald-600 font-semibold">{diamond.clarity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Symmetry:' : lang === 'ky' ? 'Симметрия:' : 'Симметрия:'}</span>
                      <span className="text-zinc-700">{diamond.symmetry}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Polish:' : lang === 'ky' ? 'Полировка:' : 'Полировка:'}</span>
                      <span className="text-zinc-700">{diamond.polish}</span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                    <span>{lang === 'en' ? 'Certificate:' : lang === 'ky' ? 'Тастыктама:' : 'Сертификат:'} #{diamond.certNumber}</span>
                    <span className="text-zinc-800 flex items-center gap-1 font-sans text-[9px] uppercase tracking-wider font-semibold">
                      <ShieldCheck className="w-3 h-3 text-zinc-800" /> {lang === 'en' ? 'Belgian Cut' : lang === 'ky' ? 'Бельгиялык кесүү' : 'Бельгийская огранка'}
                    </span>
                  </div>
                </div>

                {/* Buy / Showroom Inquiry button */}
                <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[8px] font-mono text-zinc-400 uppercase">{t.diamonds.priceLabel}</span>
                    <span className="text-base font-bold text-zinc-900 font-mono">
                      {formatPrice(diamond.price, 'USD', currency)}
                    </span>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedDiamondForDetails(diamond)}
                      className="p-2.5 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-300 text-zinc-600 rounded-sm transition-all duration-300"
                      title={t.diamonds.btnDetails}
                    >
                      <Info className="w-4 h-4 stroke-[1.5]" />
                    </button>
                    <button
                      onClick={() => onInquire(diamond)}
                      className="bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2.5 text-[10px] font-medium uppercase tracking-widest rounded-sm transition-all duration-300 font-sans shadow-sm"
                    >
                      {t.diamonds.btnBooking}
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Detailed Diamond Certificate & Inquiry modal */}
        {selectedDiamondForDetails && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="relative bg-white border border-zinc-200 rounded-sm w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl p-6 md:p-8 text-left text-zinc-900">
              
              <button
                onClick={() => { setSelectedDiamondForDetails(null); setFormSuccessMsg(''); }}
                className="absolute top-6 right-6 text-zinc-400 hover:text-zinc-900 font-light text-xl hover:scale-105 transition-transform"
              >
                ✕
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                
                {/* Diamond Info Column */}
                <div>
                  <div className="aspect-square bg-zinc-50 rounded-sm border border-zinc-100 flex items-center justify-center p-6">
                    <img
                      src={selectedDiamondForDetails.image}
                      alt="Belgian Diamond"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-sm"
                    />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-light mt-6 tracking-wide text-zinc-900">
                    {lang === 'en' ? 'Diamond' : lang === 'ky' ? 'Бриллиант' : 'Бриллиант'} {selectedDiamondForDetails.shape} {selectedDiamondForDetails.carat} Ct
                  </h3>
                  <p className="text-champagne-dark text-xs font-mono mt-1 uppercase tracking-widest font-semibold">
                    {lang === 'en' ? 'Certificate' : lang === 'ky' ? 'Тастыктама' : 'Сертификат'} {selectedDiamondForDetails.certificate} №{selectedDiamondForDetails.certNumber}
                  </p>

                  <p className="text-zinc-600 text-sm mt-4 leading-relaxed font-sans font-light">
                    {lang === 'en' 
                      ? `Exemplary investment diamond with perfect light output and maximum color transparency. GIA/IGI certified.`
                      : lang === 'ky'
                        ? `Эң сонун жарык чагылуусу жана максималдуу түстүн тазалыгы бар инвестициялык класс бриллиант. GIA/IGI тастыкталган.`
                        : selectedDiamondForDetails.description
                    }
                  </p>

                  {/* Certified Diamond Graded parameters */}
                  <div className="mt-6 border-t border-zinc-100 pt-4 space-y-3">
                    <h4 className="text-zinc-400 font-sans text-[10px] uppercase tracking-widest font-semibold">
                      {lang === 'en' ? 'Gemological Parameters:' : lang === 'ky' ? 'Геммологиялык баалоо параметрлери:' : 'Параметры геммологической оценки:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono border border-zinc-150 bg-zinc-50 p-4 rounded-sm">
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Cut Shape:' : lang === 'ky' ? 'Формасы (Shape):' : 'Форма огранки (Shape):'}</span>
                      <span className="text-zinc-800 text-right font-medium">{selectedDiamondForDetails.shape}</span>
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Weight (Carats):' : lang === 'ky' ? 'Салмагы (Карат):' : 'Вес в каратах (Weight):'}</span>
                      <span className="text-zinc-800 text-right font-bold">{selectedDiamondForDetails.carat} ct</span>
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Color Grade:' : lang === 'ky' ? 'Түс категориясы (Color):' : 'Категория цвета (Color):'}</span>
                      <span className="text-emerald-600 text-right font-medium">{selectedDiamondForDetails.color} ({lang === 'en' ? 'Completely Colorless' : lang === 'ky' ? 'Түссүз' : 'Совершенно бесцветный'})</span>
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Clarity Grade:' : lang === 'ky' ? 'Тазалык деңгээли (Clarity):' : 'Категория чистоты (Clarity):'}</span>
                      <span className="text-emerald-600 text-right font-medium">{selectedDiamondForDetails.clarity} ({lang === 'en' ? 'No Inclusions' : lang === 'ky' ? 'Кемчилиги жок' : 'Включения отсутствуют'})</span>
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Cut Grade:' : lang === 'ky' ? 'Кесүү сапаты (Cut Grade):' : 'Качество огранки (Cut Grade):'}</span>
                      <span className="text-zinc-800 text-right font-medium">{selectedDiamondForDetails.cut}</span>
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Polish:' : lang === 'ky' ? 'Полировка:' : 'Полировка (Polish):'}</span>
                      <span className="text-zinc-800 text-right font-medium">{selectedDiamondForDetails.polish}</span>
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Symmetry:' : lang === 'ky' ? 'Симметрия:' : 'Симметрия (Symmetry):'}</span>
                      <span className="text-zinc-800 text-right font-medium">{selectedDiamondForDetails.symmetry}</span>
                      <span className="text-zinc-400 uppercase text-[9px] tracking-wider">{lang === 'en' ? 'Fluorescence:' : lang === 'ky' ? 'Флуоресценция:' : 'Флуоресценция:'}</span>
                      <span className="text-zinc-800 text-right font-medium">{selectedDiamondForDetails.fluorescence}</span>
                    </div>
                  </div>
                </div>

                {/* Inquiry Column */}
                <div className="bg-zinc-50/60 p-6 rounded-sm border border-zinc-200">
                  <h4 className="text-xl font-serif font-light tracking-wide text-zinc-900">
                    {lang === 'en' ? 'Request Certificate Originals & Book' : lang === 'ky' ? 'Түпнуска тастыктаманы суроо жана брондоо' : 'Запросить оригиналы сертификатов и забронировать'}
                  </h4>
                  <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed font-light">
                    {lang === 'en' 
                      ? 'This diamond is insured and stored in Antwerp. Upon request, we will arrange delivery to showroom or setting.'
                      : lang === 'ky'
                        ? 'Бул бриллиант камсыздандырылган жана банк ячейкасында сакталат. Сиздин сурооңуз боюнча жеткирүүнү же инкрустациялоону уюштурабыз.'
                        : 'Данный камень застрахован и хранится в специализированной банковской ячейке в Антверпене. По вашему запросу мы организуем его бронирование, доставку в шоурум или инкрустацию на выбранные часы.'}
                  </p>

                  {formSuccessMsg ? (
                    <div className="mt-6 bg-emerald-55 border border-emerald-200 p-6 rounded-sm text-center space-y-3">
                      <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto stroke-[1.5]" />
                      <h5 className="text-emerald-800 font-semibold text-base">{t.diamonds.successTitle}</h5>
                      <p className="text-zinc-650 text-xs leading-relaxed font-light">{formSuccessMsg}</p>
                      <button
                        onClick={() => { setSelectedDiamondForDetails(null); setFormSuccessMsg(''); }}
                        className="mt-4 text-xs bg-zinc-900 hover:bg-zinc-800 text-white font-sans tracking-widest uppercase px-4 py-2 rounded-sm"
                      >
                        {lang === 'en' ? 'Return to Catalog' : lang === 'ky' ? 'Каталогко кайтуу' : 'Вернуться к каталогу'}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={(e) => handleInquirySubmit(e, selectedDiamondForDetails)} className="mt-6 space-y-4">
                      
                      <div className="border border-zinc-200 bg-white p-3 rounded-sm flex justify-between items-center text-xs shadow-xs">
                        <span className="text-zinc-500 font-light">{lang === 'en' ? 'Diamond:' : lang === 'ky' ? 'Таш:' : 'Камень:'}</span>
                        <span className="font-semibold text-zinc-900 font-mono">
                          {selectedDiamondForDetails.shape} {selectedDiamondForDetails.carat} Ct D-{selectedDiamondForDetails.clarity}
                        </span>
                      </div>

                      <div className="border border-zinc-200 bg-white p-3 rounded-sm flex justify-between items-center text-xs shadow-xs">
                        <span className="text-zinc-500 font-light">{lang === 'en' ? 'Value:' : lang === 'ky' ? 'Баасы:' : 'Стоимость:'}</span>
                        <span className="font-bold text-zinc-900 font-mono">
                          {formatPrice(selectedDiamondForDetails.price, 'USD', currency)}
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
                          placeholder={lang === 'en' ? 'E.g., custom ring order or verify cert online...' : lang === 'ky' ? 'Мисалы: шакек жасоону каалайм же расмий сайттан текшерүүнү каалайм...' : 'Желаю заказать изготовление кольца с этим камнем или проверить сертификат на официальном сайте GIA...'}
                          className="w-full bg-white border border-zinc-250 rounded-sm px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-zinc-500"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-3 rounded-sm font-medium tracking-widest uppercase text-xs transition-colors flex items-center justify-center space-x-2"
                      >
                        <span>{isSubmitting ? t.watches.btnSubmitting : t.diamonds.btnBooking}</span>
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
