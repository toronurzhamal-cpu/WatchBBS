import React, { useState } from 'react';
import { WATCHES, DIAMONDS, formatPrice } from '../data';
import { Heart, Trash2, Calendar, CheckCircle2, Send } from 'lucide-react';

interface WishlistProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  currency: 'CHF' | 'USD' | 'EUR' | 'RUB';
  onClose: () => void;
}

export default function Wishlist({ wishlistIds, onToggleWishlist, currency, onClose }: WishlistProps) {
  // Find matching items from watches and diamonds
  const wishlistWatches = WATCHES.filter(w => wishlistIds.includes(w.id));
  const wishlistDiamonds = DIAMONDS.filter(d => wishlistIds.includes(d.id));

  // Inquiry form inside wishlist
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBulkInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (wishlistIds.length === 0) {
      alert('Ваш список избранного пуст.');
      return;
    }
    if (!inquiryName || !inquiryPhone) {
      alert('Пожалуйста, укажите ваши имя и телефон.');
      return;
    }

    setIsSubmitting(true);
    try {
      const itemsList = [
        ...wishlistWatches.map(w => `${w.brand} ${w.model} (Реф: ${w.reference})`),
        ...wishlistDiamonds.map(d => `Бриллиант ${d.shape} ${d.carat} Ct (${d.certificate})`)
      ].join(', ');

      const response = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'general',
          clientName: inquiryName,
          clientPhone: inquiryPhone,
          targetName: 'Групповой показ избранного',
          message: `Запрос на показ коллекции из ${wishlistIds.length} избранных предметов: ${itemsList}`
        })
      });

      const data = await response.json();
      if (data.success) {
        setSuccessMsg(data.message);
        setInquiryName('');
        setInquiryPhone('');
        window.dispatchEvent(new Event('inquiry-submitted'));
      }
    } catch (err) {
      console.error(err);
      alert('Ошибка при отправке групповой заявки.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-8 text-left text-white">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-400 hover:text-white font-semibold text-lg hover:scale-110 transition-transform"
        >
          ✕
        </button>

        <h3 className="text-2xl font-sans tracking-wide font-medium flex items-center space-x-2">
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
          <span>Ваша Персональная Коллекция (Избранное)</span>
        </h3>
        <p className="text-zinc-500 text-xs mt-1">Отобранные вами шедевры часового искусства и бельгийские бриллианты для дальнейшего бронирования.</p>

        {wishlistIds.length === 0 ? (
          <div className="text-center py-16 bg-zinc-900/20 border border-zinc-900 rounded-xl mt-8">
            <Heart className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
            <p className="text-zinc-400">Список избранного пока пуст.</p>
            <p className="text-zinc-500 text-xs mt-1">Отмечайте понравившиеся часы и бриллианты кнопкой в каталогах.</p>
            <button
              onClick={onClose}
              className="mt-4 bg-amber-500 text-black px-6 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider font-sans"
            >
              Вернуться в бутик
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            
            {/* List items - 7 Cols */}
            <div className="lg:col-span-7 space-y-4 max-h-[50vh] overflow-y-auto pr-2">
              
              {/* Watches */}
              {wishlistWatches.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500">Швейцарские Часы</h4>
                  {wishlistWatches.map(watch => (
                    <div key={watch.id} className="flex items-center justify-between bg-zinc-900/60 p-3 rounded-xl border border-zinc-850 gap-4">
                      <div className="flex items-center space-x-3 min-w-0">
                        <img 
                          src={watch.image} 
                          alt="" 
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 object-cover rounded-lg border border-zinc-800" 
                        />
                        <div className="min-w-0">
                          <h5 className="text-xs font-bold truncate">{watch.brand} {watch.model}</h5>
                          <p className="text-[10px] font-mono text-zinc-500 truncate">Реф: {watch.reference}</p>
                          <p className="text-xs text-amber-400 font-mono mt-0.5">{formatPrice(watch.price, 'CHF', currency)}</p>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => onToggleWishlist(watch.id)}
                        className="p-2 text-zinc-500 hover:text-rose-500 hover:bg-zinc-900 rounded-lg transition-colors shrink-0"
                        title="Удалить"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Diamonds */}
              {wishlistDiamonds.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-zinc-900">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500">Бельгийские Бриллианты</h4>
                  {wishlistDiamonds.map(diamond => (
                    <div key={diamond.id} className="flex items-center justify-between bg-zinc-900/60 p-3 rounded-xl border border-zinc-850 gap-4">
                      <div className="flex items-center space-x-3 min-w-0">
                        <img 
                          src={diamond.image} 
                          alt="" 
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 object-cover rounded-lg border border-zinc-800" 
                        />
                        <div className="min-w-0">
                          <h5 className="text-xs font-bold truncate">{diamond.shape} Cut Diamond</h5>
                          <p className="text-[10px] font-mono text-zinc-400 truncate">
                            {diamond.carat} Ct • {diamond.color}-{diamond.clarity} ({diamond.certificate})
                          </p>
                          <p className="text-xs text-amber-400 font-mono mt-0.5">{formatPrice(diamond.price, 'USD', currency)}</p>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => onToggleWishlist(diamond.id)}
                        className="p-2 text-zinc-500 hover:text-rose-500 hover:bg-zinc-900 rounded-lg transition-colors shrink-0"
                        title="Удалить"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Inquire about whole Wishlist - 5 Cols */}
            <div className="lg:col-span-5 bg-zinc-900/60 p-6 rounded-2xl border border-zinc-900 flex flex-col justify-between">
              <div>
                <h4 className="text-base font-semibold tracking-wide flex items-center gap-1.5">
                  <Calendar className="w-4.5 h-4.5 text-amber-500" />
                  <span>Записаться на совместный показ</span>
                </h4>
                <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed">
                  Мы доставим все выбранные вами предметы в наш шоурум, подготовим соответствующие геммологические сертификаты и встретим вас по закрытому протоколу.
                </p>

                {successMsg ? (
                  <div className="mt-6 bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-lg text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                    <h5 className="text-emerald-400 font-semibold text-sm">Показ забронирован</h5>
                    <p className="text-zinc-300 text-xs leading-relaxed">{successMsg}</p>
                    <button
                      onClick={() => setSuccessMsg('')}
                      className="mt-4 text-xs bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-1.5 rounded font-mono"
                    >
                      Оформить еще одну бронь
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBulkInquiry} className="mt-6 space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase mb-1">Ваше имя *</label>
                      <input
                        type="text"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="Господин / Госпожа..."
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-zinc-400 uppercase mb-1">Телефон / Мессенджер *</label>
                      <input
                        type="tel"
                        required
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        placeholder="+7 (999) 000-00-00"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black py-3 rounded-lg font-semibold tracking-wider uppercase text-xs transition-colors flex items-center justify-center space-x-2 shadow-lg"
                    >
                      <span>{isSubmitting ? 'Бронирование...' : 'Забронировать всю коллекцию'}</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-4 text-[10px] text-zinc-500 font-mono text-center">
                Услуга закрытой презентации абсолютно бесплатна.
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
