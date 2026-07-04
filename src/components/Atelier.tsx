import React, { useState } from 'react';
import { WATCHES, DIAMONDS, formatPrice } from '../data';
import { Sparkles, HelpCircle, Check, Hammer, Send, CheckCircle2 } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface AtelierProps {
  currency: 'CHF' | 'USD' | 'EUR' | 'RUB';
  lang: Language;
}

export default function Atelier({ currency, lang }: AtelierProps) {
  const t = TRANSLATIONS[lang];

  const [selectedWatchId, setSelectedWatchId] = useState<string>('');
  const [selectedDiamondId, setSelectedDiamondId] = useState<string>('');
  const [selectedMetal, setSelectedMetal] = useState<string>('platinum');
  const [engravingText, setEngravingText] = useState<string>('');
  
  // Client Inquiry form states
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const selectedWatch = WATCHES.find(w => w.id === selectedWatchId);
  const selectedDiamond = DIAMONDS.find(d => d.id === selectedDiamondId);

  // Price calculations
  const watchBasePriceUSD = selectedWatch ? selectedWatch.price * 1.14 : 0;
  const diamondBasePriceUSD = selectedDiamond ? selectedDiamond.price : 0;
  
  let metalSurchargeUSD = 0;
  if (selectedMetal === 'platinum') metalSurchargeUSD = 4500;
  if (selectedMetal === 'rose-gold') metalSurchargeUSD = 3200;
  if (selectedMetal === 'white-gold') metalSurchargeUSD = 3000;

  const totalEstimatedUSD = watchBasePriceUSD + diamondBasePriceUSD + metalSurchargeUSD + (engravingText ? 250 : 0);

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) {
      alert(lang === 'en' ? 'Please fill out your contact details.' : lang === 'ky' ? 'Сураныч, байланышуу маалыматтарыңызды жазыңыз.' : 'Пожалуйста, укажите ваши контакты для связи с ювелиром.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'custom',
          clientName,
          clientPhone,
          clientEmail,
          targetName: `Индивидуальный заказ в Ателье`,
          customDetails: {
            watchId: selectedWatchId || undefined,
            watchName: selectedWatch ? `${selectedWatch.brand} ${selectedWatch.model}` : undefined,
            diamondId: selectedDiamondId || undefined,
            diamondName: selectedDiamond ? `Бриллиант ${selectedDiamond.shape} ${selectedDiamond.carat} Ct` : undefined,
            metalType: selectedMetal,
            engraving: engravingText || undefined,
            estimatedPrice: totalEstimatedUSD
          },
          message: `Запрос на кастомизацию часов / создание индивидуального украшения. Металл: ${selectedMetal}. Гравировка: "${engravingText}". Оценка стоимости: $${Math.round(totalEstimatedUSD).toLocaleString('en-US')}.`
        })
      });

      const data = await response.json();
      if (data.success) {
        setSuccessMsg(t.atelier.formSuccessText);
        // Clear inputs
        setClientName('');
        setClientPhone('');
        setClientEmail('');
        setEngravingText('');
        window.dispatchEvent(new Event('inquiry-submitted'));
      }
    } catch (err) {
      console.error(err);
      alert(lang === 'en' ? 'Error submitting application.' : lang === 'ky' ? 'Заявка берүүдө ката кетти.' : 'Ошибка при оформлении заявки.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-alabaster py-16 text-zinc-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-zinc-100 border border-zinc-200 px-4 py-1.5 rounded-sm text-zinc-800 text-xs tracking-[0.2em] uppercase font-sans mb-4">
            <Hammer className="w-3.5 h-3.5 stroke-[1.5] text-zinc-800" />
            <span>{t.atelier.badge}</span>
          </div>
          <h2 className="text-3.5xl sm:text-5xl font-serif tracking-tight font-light text-zinc-900 leading-tight">
            {t.atelier.title} <br />
            <span className="italic text-champagne-dark">{t.atelier.titleAccent}</span>
          </h2>
          <div className="w-16 h-[1px] bg-zinc-300 mx-auto my-6" />
          <p className="text-zinc-500 text-sm sm:text-base font-sans font-light leading-relaxed">
            {t.atelier.subtitle}
          </p>
        </div>

        {/* Configuration Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Configurator Left Panel - 7 Cols */}
          <div className="lg:col-span-7 space-y-8 bg-white p-6 sm:p-8 rounded-sm border border-zinc-200 shadow-sm">
            
            {/* Step 1: Base Watch Selection */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-sans text-zinc-400 uppercase tracking-widest font-semibold">{t.atelier.step1}</span>
                <span className="text-xs text-zinc-400 font-light font-sans">
                  {lang === 'en' ? 'Base Watch Selection' : lang === 'ky' ? 'Базалык саатты тандоо' : 'Выбор базовой модели часов'}
                </span>
              </div>
              <h4 className="text-sm font-medium tracking-widest text-zinc-800 uppercase font-sans">{t.atelier.step1Title}</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedWatchId('')}
                  className={`p-4 rounded-sm text-left border transition-all ${
                    selectedWatchId === ''
                      ? 'bg-zinc-900 border-zinc-900 text-white shadow-xs'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider">{t.atelier.step1NoWatch}</p>
                  <p className={`text-[10px] font-mono mt-1 ${selectedWatchId === '' ? 'text-zinc-300' : 'text-zinc-400'}`}>
                    {t.atelier.step1NoWatchSub}
                  </p>
                </button>

                {WATCHES.map(watch => (
                  <button
                    key={watch.id}
                    type="button"
                    onClick={() => setSelectedWatchId(watch.id)}
                    className={`p-4 rounded-sm text-left border transition-all flex justify-between items-center ${
                      selectedWatchId === watch.id
                        ? 'bg-zinc-900 border-zinc-900 text-white shadow-xs'
                        : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    <div className="pr-2">
                      <p className={`text-xs font-bold uppercase tracking-wider ${selectedWatchId === watch.id ? 'text-white' : 'text-zinc-900'}`}>{watch.brand}</p>
                      <p className={`text-[10px] font-mono mt-0.5 ${selectedWatchId === watch.id ? 'text-zinc-300' : 'text-zinc-500'}`}>{watch.model}</p>
                      <p className={`text-[11px] mt-2 font-mono ${selectedWatchId === watch.id ? 'text-champagne' : 'text-zinc-900 font-semibold'}`}>
                        +{formatPrice(watch.price, 'CHF', currency)}
                      </p>
                    </div>
                    <img 
                      src={watch.image} 
                      alt="" 
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 object-cover rounded-sm border border-zinc-150 shrink-0" 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Diamond Setting */}
            <div className="space-y-4 pt-6 border-t border-zinc-200">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-sans text-zinc-400 uppercase tracking-widest font-semibold">{t.atelier.step2}</span>
                <span className="text-xs text-zinc-400 font-light font-sans">
                  {lang === 'en' ? 'Diamond Selection' : lang === 'ky' ? 'Бриллиантты тандоо' : 'Выбор бриллианта'}
                </span>
              </div>
              <h4 className="text-sm font-medium tracking-widest text-zinc-800 uppercase font-sans">{t.atelier.step2Title}</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedDiamondId('')}
                  className={`p-4 rounded-sm text-left border transition-all ${
                    selectedDiamondId === ''
                      ? 'bg-zinc-900 border-zinc-900 text-white shadow-xs'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider">{t.atelier.step2NoDiamond}</p>
                  <p className={`text-[10px] font-mono mt-1 ${selectedDiamondId === '' ? 'text-zinc-300' : 'text-zinc-400'}`}>
                    {t.atelier.step2NoDiamondSub}
                  </p>
                </button>

                {DIAMONDS.map(diamond => (
                  <button
                    key={diamond.id}
                    type="button"
                    onClick={() => setSelectedDiamondId(diamond.id)}
                    className={`p-4 rounded-sm text-left border transition-all flex justify-between items-center ${
                      selectedDiamondId === diamond.id
                        ? 'bg-zinc-900 border-zinc-900 text-white shadow-xs'
                        : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    <div className="pr-2">
                      <p className={`text-xs font-bold uppercase tracking-wider ${selectedDiamondId === diamond.id ? 'text-white' : 'text-zinc-900'}`}>{diamond.shape} Cut</p>
                      <p className={`text-[10px] font-mono mt-0.5 ${selectedDiamondId === diamond.id ? 'text-zinc-300' : 'text-zinc-500'}`}>{diamond.carat} Ct • {diamond.color}-{diamond.clarity}</p>
                      <p className={`text-[11px] mt-2 font-mono ${selectedDiamondId === diamond.id ? 'text-champagne' : 'text-zinc-900 font-semibold'}`}>
                        +{formatPrice(diamond.price, 'USD', currency)}
                      </p>
                    </div>
                    <img 
                      src={diamond.image} 
                      alt="" 
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 object-cover rounded-sm border border-zinc-150 shrink-0" 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Metal Casing & Custom details */}
            <div className="space-y-4 pt-6 border-t border-zinc-200">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-sans text-zinc-400 uppercase tracking-widest font-semibold">{t.atelier.step3}</span>
                <span className="text-xs text-zinc-400 font-light font-sans">
                  {lang === 'en' ? 'Frame and Inscription' : lang === 'ky' ? 'Алкактын материалы жана гравировка' : 'Металл оправы и гравировка'}
                </span>
              </div>
              <h4 className="text-sm font-medium tracking-widest text-zinc-800 uppercase font-sans">{t.atelier.step3Title}</h4>

              {/* Metal radio grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: 'platinum', name: t.atelier.step3MetalPlat, details: t.atelier.step3MetalPlatDesc, price: 4500 },
                  { id: 'rose-gold', name: t.atelier.step3MetalRose, details: t.atelier.step3MetalRoseDesc, price: 3200 },
                  { id: 'white-gold', name: t.atelier.step3MetalWhite, details: t.atelier.step3MetalWhiteDesc, price: 3000 }
                ].map(metal => (
                  <button
                    key={metal.id}
                    type="button"
                    onClick={() => setSelectedMetal(metal.id)}
                    className={`p-4 rounded-sm text-left border transition-all flex flex-col justify-between ${
                      selectedMetal === metal.id
                        ? 'bg-zinc-900 border-zinc-900 text-white shadow-xs'
                        : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400'
                    }`}
                  >
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-wider ${selectedMetal === metal.id ? 'text-white' : 'text-zinc-900'}`}>{metal.name}</p>
                      <p className={`text-[9px] mt-1 leading-relaxed ${selectedMetal === metal.id ? 'text-zinc-300' : 'text-zinc-400'}`}>{metal.details}</p>
                    </div>
                    <p className={`text-[11px] mt-4 font-mono ${selectedMetal === metal.id ? 'text-champagne' : 'text-zinc-900 font-semibold'}`}>
                      +{formatPrice(metal.price, 'USD', currency)}
                    </p>
                  </button>
                ))}
              </div>

              {/* Engraving Text */}
              <div className="pt-2">
                <label className="block text-[10px] font-sans tracking-widest text-zinc-400 uppercase mb-2 font-semibold">{t.atelier.step3Engraving}</label>
                <input
                  type="text"
                  maxLength={40}
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  placeholder={t.atelier.step3EngravingPlaceholder}
                  className="w-full bg-white border border-zinc-250 rounded-sm px-4 py-3 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-zinc-500 font-mono"
                />
              </div>
            </div>

          </div>

          {/* Configurator Right Panel - Live Estimate & Inquiry Form - 5 Cols */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Live Pricing Summary Box */}
            <div className="bg-white border border-zinc-200 rounded-sm p-6 shadow-sm relative">
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-zinc-200" />
              
              <h3 className="text-xs font-sans uppercase tracking-[0.15em] text-zinc-800 font-bold border-b border-zinc-100 pb-3 flex items-center space-x-2">
                <span className="text-zinc-900">✦</span>
                <span>{t.atelier.summaryTitle}</span>
              </h3>

              <div className="mt-6 space-y-4 text-xs font-mono">
                
                {/* Base Watch estimate */}
                <div className="flex justify-between items-center py-1 border-b border-zinc-100">
                  <span className="text-zinc-400 font-sans uppercase text-[10px] tracking-wider">
                    {lang === 'en' ? 'Base Watch:' : lang === 'ky' ? 'Базалык саат:' : 'Базовые часы:'}
                  </span>
                  <span className="text-zinc-800 font-semibold text-right">
                    {selectedWatch ? `${selectedWatch.brand} ${selectedWatch.model}` : (lang === 'en' ? 'Not Selected' : lang === 'ky' ? 'Тандалган жок' : 'Не выбраны')}
                  </span>
                </div>

                {/* Base Watch price */}
                {selectedWatch && (
                  <div className="flex justify-between items-center text-[10px] text-zinc-400 pl-4 font-sans uppercase tracking-wider">
                    <span>{lang === 'en' ? 'Base Cost:' : lang === 'ky' ? 'Баштапкы баасы:' : 'Базовая стоимость:'}</span>
                    <span className="font-mono font-semibold text-zinc-700">{formatPrice(selectedWatch.price, 'CHF', currency)}</span>
                  </div>
                )}

                {/* Selected Diamond estimate */}
                <div className="flex justify-between items-center py-1 border-b border-zinc-100">
                  <span className="text-zinc-400 font-sans uppercase text-[10px] tracking-wider">
                    {lang === 'en' ? 'Setting Diamond:' : lang === 'ky' ? 'Инкрустациялык бриллиант:' : 'Бриллиант инкрустации:'}
                  </span>
                  <span className="text-zinc-800 font-semibold text-right">
                    {selectedDiamond ? `${selectedDiamond.shape} ${selectedDiamond.carat} Ct (D-${selectedDiamond.clarity})` : (lang === 'en' ? 'No Large Inlay' : lang === 'ky' ? 'Чоң бриллиантсыз' : 'Без крупной инкрустации')}
                  </span>
                </div>

                {/* Diamond price */}
                {selectedDiamond && (
                  <div className="flex justify-between items-center text-[10px] text-zinc-400 pl-4 font-sans uppercase tracking-wider">
                    <span>{lang === 'en' ? 'Gem Estimate:' : lang === 'ky' ? 'Таштын баасы:' : 'Оценка камня:'}</span>
                    <span className="font-mono font-semibold text-zinc-700">{formatPrice(selectedDiamond.price, 'USD', currency)}</span>
                  </div>
                )}

                {/* Metal Selection */}
                <div className="flex justify-between items-center py-1 border-b border-zinc-100">
                  <span className="text-zinc-400 font-sans uppercase text-[10px] tracking-wider">
                    {lang === 'en' ? 'Casing Metal:' : lang === 'ky' ? 'Алкактын материалы:' : 'Металл ювелирной оправы:'}
                  </span>
                  <span className="text-zinc-800 font-semibold uppercase">
                    {selectedMetal === 'platinum' ? t.atelier.step3MetalPlat : selectedMetal === 'rose-gold' ? t.atelier.step3MetalRose : t.atelier.step3MetalWhite}
                  </span>
                </div>

                {/* Metal surcharge */}
                <div className="flex justify-between items-center text-[10px] text-zinc-400 pl-4 font-sans uppercase tracking-wider">
                  <span>{lang === 'en' ? 'Setting Frame:' : lang === 'ky' ? 'Оправасы:' : 'Оправа:'}</span>
                  <span className="font-mono font-semibold text-zinc-700">{formatPrice(metalSurchargeUSD, 'USD', currency)}</span>
                </div>

                {/* Engraving */}
                {engravingText && (
                  <div className="flex justify-between items-center py-1 border-b border-zinc-100">
                    <span className="text-zinc-400 font-sans uppercase text-[10px] tracking-wider">{lang === 'en' ? 'Engraving:' : lang === 'ky' ? 'Жеке гравировка:' : 'Персональная гравировка:'}</span>
                    <span className="text-zinc-800 font-semibold truncate">"{engravingText}"</span>
                  </div>
                )}

                {/* Total estimation */}
                <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-sm mt-6">
                  <p className="text-[10px] text-zinc-400 uppercase tracking-[0.15em] font-sans font-bold">{t.atelier.summaryTotal}</p>
                  <p className="text-2xl sm:text-3xl font-light text-zinc-900 mt-1 font-mono">
                    {formatPrice(totalEstimatedUSD, 'USD', currency)}
                  </p>
                  <p className="text-[10px] text-zinc-500 leading-relaxed mt-2 font-sans font-light">
                    {t.atelier.summaryFootnote}
                  </p>
                </div>

              </div>
            </div>

            {/* Atelier Consultation Inquiry Form */}
            <div className="bg-white border border-zinc-200 rounded-sm p-6 shadow-sm relative">
              <h3 className="text-xs font-sans uppercase tracking-[0.15em] text-zinc-800 font-bold mb-4">{t.atelier.formTitle}</h3>
              
              {successMsg ? (
                <div className="bg-zinc-50 border border-zinc-200 p-6 rounded-sm text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-zinc-800 mx-auto stroke-[1.5]" />
                  <h4 className="text-zinc-900 font-bold uppercase tracking-wider text-xs">{t.atelier.formSuccess}</h4>
                  <p className="text-zinc-600 text-xs leading-relaxed">{successMsg}</p>
                  <button
                    onClick={() => setSuccessMsg('')}
                    className="mt-4 text-[10px] bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 rounded-sm tracking-widest uppercase font-sans transition-colors"
                  >
                    {lang === 'en' ? 'Create new custom layout' : lang === 'ky' ? 'Жаңы макетти түзүү' : 'Создать новую комплектацию'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCustomSubmit} className="space-y-4">
                  
                  <div>
                    <label className="block text-[10px] font-sans tracking-widest text-zinc-400 uppercase mb-1 font-semibold">{t.watches.fieldName} *</label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={lang === 'en' ? 'Mr. / Ms...' : lang === 'ky' ? 'Мырза / Айым...' : 'Господин / Госпожа...'}
                      className="w-full bg-white border border-zinc-250 rounded-sm px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-zinc-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-sans tracking-widest text-zinc-400 uppercase mb-1 font-semibold">
                      {lang === 'en' ? 'Contact Phone (or Telegram) *' : lang === 'ky' ? 'Телефон номери же Telegram *' : 'Номер телефона для связи (или Telegram) *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder={lang === 'en' ? '+1 (555) 000-0000' : lang === 'ky' ? '+996 (555) 00-00-00' : '+7 (999) 000-00-00'}
                      className="w-full bg-white border border-zinc-250 rounded-sm px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-zinc-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-sans tracking-widest text-zinc-400 uppercase mb-1 font-semibold">{t.watches.fieldEmail}</label>
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="client@luxury.com"
                      className="w-full bg-white border border-zinc-250 rounded-sm px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-zinc-500 font-mono"
                    />
                  </div>

                  <p className="text-[10px] text-zinc-400 leading-relaxed font-sans font-light">
                    {lang === 'en' 
                      ? 'By clicking, you agree to secure encrypted communications with Swiss Watch BBS atelier jewelry experts. We ensure complete confidentiality.'
                      : lang === 'ky'
                        ? 'Бул баскычты басуу менен, сиз «Swiss Watch BBS» зергер эксперттери менен конфиденциалдуу байланышуу шарттарына макулдугуңузду бересиз. Биз толук купуялуулукту камсыз кылабыз.'
                        : 'Нажимая кнопку, вы соглашаетесь на конфиденциальную связь с экспертами ателье Swiss Watch BBS. Мы гарантируем абсолютную приватность.'
                    }
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-3 rounded-sm font-semibold tracking-widest uppercase text-xs transition-all flex items-center justify-center space-x-2 shadow-xs"
                  >
                    <span>{isSubmitting ? t.atelier.formSubmitting : t.atelier.formSubmit}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
