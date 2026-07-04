import React, { useState, useEffect } from 'react';
import { Inquiry } from '../types';
import { ShieldAlert, RefreshCw, CheckCircle2, Phone, Clock, FileText, User } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface InquiriesDashboardProps {
  lang: Language;
}

export default function InquiriesDashboard({ lang }: InquiriesDashboardProps) {
  const t = TRANSLATIONS[lang];

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchInquiries = async () => {
    try {
      const response = await fetch('/api/inquiries');
      if (response.ok) {
        const data = await response.json();
        // Sort newest first
        const sorted = data.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setInquiries(sorted);
      }
    } catch (err) {
      console.error('Error fetching inquiries:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchInquiries();

    // Listen to custom event for real-time updates inside the app
    const handleInquiryUpdate = () => {
      fetchInquiries();
    };

    window.addEventListener('inquiry-submitted', handleInquiryUpdate);
    return () => {
      window.removeEventListener('inquiry-submitted', handleInquiryUpdate);
    };
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchInquiries();
  };

  return (
    <div className="bg-black py-12 text-white border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Title block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase block mb-1">
              {lang === 'en' ? 'Order Monitoring Service' : lang === 'ky' ? 'Заказ көзөмөлдөө кызматы' : 'Служба Контроля Заказов'}
            </span>
            <h3 className="text-2xl font-sans tracking-wide font-medium">{lang === 'en' ? 'Your Secure Applications' : lang === 'ky' ? 'Сиздин коопсуз суроо-талаптарыңыз' : 'Ваши Конфиденциальные Заявки'}</h3>
            <p className="text-zinc-500 text-xs font-sans mt-0.5">
              {lang === 'en' 
                ? 'Displays confidential viewing or atelier requests submitted on the server in real-time.' 
                : lang === 'ky' 
                  ? 'Учурдагы сессияда серверге жөнөтүлгөн бардык жашыруун көрсөтүүлөр жана буйрутмалар реалдуу убакытта көрсөтүлөт.' 
                  : 'В режиме реального времени отображаются запросы, поданные в текущей сессии на сервере.'}
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center space-x-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-xs font-mono uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors text-zinc-300 hover:text-white"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-amber-500' : ''}`} />
            <span>{refreshing ? (lang === 'en' ? 'Refreshing...' : lang === 'ky' ? 'Жаңыланууда...' : 'Обновление...') : (lang === 'en' ? 'Refresh' : lang === 'ky' ? 'Жаңылоо' : 'Обновить')}</span>
          </button>
        </div>

        {/* List representation */}
        {loading ? (
          <div className="text-center py-12">
            <div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-zinc-500 text-xs font-mono">{lang === 'en' ? 'Loading secure channel...' : lang === 'ky' ? 'Коопсуз канал жүктөлүүдө...' : 'Загрузка защищенного канала...'}</p>
          </div>
        ) : inquiries.length === 0 ? (
          <div className="bg-zinc-950/40 border border-zinc-900/80 p-8 rounded-2xl text-center max-w-xl mx-auto">
            <ShieldAlert className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
            <h4 className="text-zinc-400 font-medium text-sm">{lang === 'en' ? 'No Active Requests' : lang === 'ky' ? 'Активдүү суроо-талап табылган жок' : 'Активных заявок не обнаружено'}</h4>
            <p className="text-zinc-500 text-xs mt-2 leading-relaxed">
              {lang === 'en'
                ? "You haven't submitted any inquiries in this session yet. Leave an application for a private timepiece viewing, reserve a Belgian diamond, or design a custom layout in our Atelier, and they will display here immediately."
                : lang === 'ky'
                  ? 'Сиз бул сессияда азырынча эч кандай суроо-талап жөнөтө элексиз. Каалаган саатты көрүүгө жазылыңыз, бриллиант брондоңуз же Ательеде жаңы макет түзүңүз, алар дароо бул жерде көрсөтүлөт.'
                  : 'Вы еще не отправляли запросов в этом сеансе. Оставьте заявку на частный показ часов, забронируйте бельгийский бриллиант или соберите 3D-макет в Atelier, и они мгновенно отобразятся здесь.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inquiries.map((inq) => (
              <div 
                key={inq.id}
                className="bg-zinc-950 border border-zinc-900 rounded-xl p-5 shadow-lg flex flex-col justify-between space-y-4 hover:border-amber-500/20 transition-colors"
              >
                {/* Header status */}
                <div className="flex justify-between items-start pb-3 border-b border-zinc-900">
                  <div>
                    <span className={`inline-block px-2 py-0.5 rounded text-[8px] font-mono tracking-wider font-semibold uppercase ${
                      inq.type === 'watch' 
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                        : inq.type === 'diamond'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : inq.type === 'custom'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-zinc-800 text-zinc-300'
                    }`}>
                      {inq.type === 'watch' ? (lang === 'en' ? 'WATCH' : lang === 'ky' ? 'СААТ' : 'ЧАСЫ') : inq.type === 'diamond' ? (lang === 'en' ? 'DIAMOND' : lang === 'ky' ? 'БРИЛЛИАНТ' : 'БРИЛЛИАНТ') : inq.type === 'custom' ? (lang === 'en' ? 'ATELIER' : lang === 'ky' ? 'АТЕЛЬЕ' : 'АТЕЛЬЕ') : (lang === 'en' ? 'GENERAL' : lang === 'ky' ? 'ЖАЛПЫ' : 'ОБЩЕЕ')}
                    </span>
                    <p className="text-[9px] font-mono text-zinc-500 mt-1">{new Date(inq.timestamp).toLocaleTimeString(lang === 'en' ? 'en-US' : 'ru-RU')} • ID: {inq.id.toUpperCase()}</p>
                  </div>

                  <span className="flex items-center space-x-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono uppercase px-2 py-0.5 rounded font-semibold">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                    <span>{lang === 'en' ? 'Received' : lang === 'ky' ? 'Кабыл алынды' : 'Принято'}</span>
                  </span>
                </div>

                {/* Main body info */}
                <div className="space-y-3 flex-1">
                  
                  {/* Name, Phone */}
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center space-x-1.5 text-zinc-300">
                      <User className="w-3.5 h-3.5 text-zinc-500" />
                      <span className="font-semibold">{inq.clientName}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-zinc-400 font-mono text-[11px]">
                      <Phone className="w-3.5 h-3.5 text-zinc-500" />
                      <span>{inq.clientPhone}</span>
                    </div>
                  </div>

                  {/* Target item */}
                  <div className="bg-zinc-900/60 p-3 rounded-lg border border-zinc-850 space-y-1">
                    <p className="text-[9px] font-mono text-zinc-500 uppercase">{lang === 'en' ? 'REQUESTED ITEM:' : lang === 'ky' ? 'СУРАЛГАН БУЮМ:' : 'ПРЕДМЕТ ЗАПРОСА:'}</p>
                    <p className="text-xs font-semibold text-white truncate">{inq.targetName}</p>
                  </div>

                  {/* Custom Atelier breakdown if present */}
                  {inq.customDetails && (
                    <div className="p-3 bg-amber-500/5 rounded-lg border border-amber-500/10 space-y-1 text-[10px] font-mono text-amber-300">
                      <p className="text-[8px] text-zinc-500 uppercase">{lang === 'en' ? 'ATELIER SPECIFICATION:' : lang === 'ky' ? 'АТЕЛЬЕ МҮНӨЗДӨМӨСҮ:' : 'СПЕЦИФИКАЦИЯ АТЕЛЬЕ:'}</p>
                      {inq.customDetails.metalType && <p>• {lang === 'en' ? 'Metal' : lang === 'ky' ? 'Металл' : 'Металл'}: <span className="text-white uppercase">{inq.customDetails.metalType}</span></p>}
                      {inq.customDetails.engraving && <p>• {lang === 'en' ? 'Engraving' : lang === 'ky' ? 'Гравировка' : 'Гравировка'}: <span className="text-white">"{inq.customDetails.engraving}"</span></p>}
                      {inq.customDetails.estimatedPrice && <p>• {lang === 'en' ? 'Estimate' : lang === 'ky' ? 'Смета' : 'Смета'}: <span className="text-emerald-400">${Math.round(inq.customDetails.estimatedPrice).toLocaleString('en-US')}</span></p>}
                    </div>
                  )}

                  {/* Client's message */}
                  {inq.message && (
                    <div className="space-y-1">
                      <p className="text-[9px] font-mono text-zinc-500 uppercase">{lang === 'en' ? 'CLIENT COMMENT:' : lang === 'ky' ? 'КАРДАРДЫН СУНУШУ:' : 'КОММЕНТАРИЙ КЛИЕНТА:'}</p>
                      <p className="text-xs text-zinc-400 italic font-sans leading-relaxed">
                        "{inq.message}"
                      </p>
                    </div>
                  )}

                </div>

                {/* Footer Assurance advice */}
                <div className="pt-3 border-t border-zinc-900 flex items-center space-x-2 text-[10px] font-mono text-zinc-500">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span>{lang === 'en' ? 'VIP Call within 15 mins' : lang === 'ky' ? '15 мүнөттүн ичинде VIP-чалуу' : 'VIP-звонок в течение 15 минут'}</span>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
