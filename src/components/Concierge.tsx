import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { MessageSquare, Send, Sparkles, User, UserCheck, Compass, HelpCircle, ShieldCheck } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface ConciergeProps {
  onBackToCatalog?: () => void;
  lang: Language;
}

export default function Concierge({ onBackToCatalog, lang }: ConciergeProps) {
  const t = TRANSLATIONS[lang];

  const getWelcomeText = (l: Language) => {
    switch (l) {
      case 'en':
        return 'Hello, Valued Client. I am your personal VIP concierge, a certified timepiece and precious gems expert at the House of "Swiss Watch BBS".\n\nLet me guide you through our collection of rare Swiss chronometers like Rolex, Patek Philippe, Omega, and Cartier, or assist you in selecting the perfect investment-grade Belgian diamond (GIA / IGI Triple Excellent D-F, VVS).\n\nWhat fine masterpiece would you like to discuss today?';
      case 'ky':
        return 'Саламатсызбы, урматтуу кардар. Мен сиздин жеке VIP-консьержиңизмин, «Swiss Watch BBS» үйүнүн саат жана баалуу таштар боюнча тастыкталган экспертимин.\n\nСизге Rolex, Patek Philippe, Omega, Cartier сыяктуу сейрек швейцариялык сааттардын коллекциясы менен таанышууга же инвестициялык класстагы бельгиялык бриллиантты (GIA / IGI Triple Excellent D-F, VVS) тандоого жардам берейин.\n\nБүгүн кайсы сейрек кездешүүчү шедеврди талкуулагыңыз келет?';
      default:
        return 'Приветствую Вас, Уважаемый Клиент. Я — Ваш персональный VIP-консьерж, сертифицированный эксперт по часовому искусству и драгоценным камням Дома «Swiss Watch BBS».\n\nПозвольте мне помочь Вам сориентироваться в нашей коллекции редких швейцарских хронометров марок Rolex, Patek Philippe, Omega, Cartier, или подобрать совершенный бельгийский бриллиант инвестиционного класса GIA / IGI Triple Excellent D-F, VVS.\n\nКакое изысканное творение Вы желаете обсудить сегодня?';
    }
  };

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: getWelcomeText(lang),
      timestamp: new Date().toLocaleTimeString(lang === 'en' ? 'en-US' : lang === 'ky' ? 'ky-KG' : 'ru-RU', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Sync welcome message on language change if it is the only message
  useEffect(() => {
    if (messages.length === 1 && messages[0].id === 'welcome') {
      setMessages([
        {
          id: 'welcome',
          sender: 'assistant',
          text: getWelcomeText(lang),
          timestamp: new Date().toLocaleTimeString(lang === 'en' ? 'en-US' : lang === 'ky' ? 'ky-KG' : 'ru-RU', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [lang]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested questions in 3 languages
  const SUGGESTIONS: Record<Language, string[]> = {
    ru: [
      'Расскажи про платиновый Rolex Daytona',
      'Что означает бриллиант Triple Excellent?',
      'Помоги подобрать женские часы с бриллиантами',
      'Как заказать доставку бриллианта GIA?'
    ],
    en: [
      'Tell me about Platinum Rolex Daytona',
      'What does Triple Excellent diamond mean?',
      'Help me choose ladies watch with diamonds',
      'How to order GIA diamond delivery?'
    ],
    ky: [
      'Платиналык Rolex Daytona жөнүндө айтып бериңиз',
      'Triple Excellent бриллианты эмнени билдирет?',
      'Бриллианттары бар аялдардын саатын тандоого жардам бериңиз',
      'GIA бриллиантын кантип заказ кылса болот?'
    ]
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString(lang === 'en' ? 'en-US' : lang === 'ky' ? 'ky-KG' : 'ru-RU', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const chatHistory = [...messages, userMsg].map(m => ({
        sender: m.sender,
        text: m.text
      }));

      // Server-side call translates based on context and language
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatHistory, lang })
      });

      if (!response.ok) {
        throw new Error('API server unreachable');
      }

      const data = await response.json();
      
      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}-bot`,
        sender: 'assistant',
        text: data.text || (lang === 'en' ? 'Apologies, I encountered a temporary connection issue. Please try again.' : lang === 'ky' ? 'Кечиресиз, убактылуу байланыш катасы кетти. Кайра аракет кылып көрүңүз.' : 'Извините, возникли временные трудности со связью. Пожалуйста, попробуйте еще раз.'),
        timestamp: new Date().toLocaleTimeString(lang === 'en' ? 'en-US' : lang === 'ky' ? 'ky-KG' : 'ru-RU', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);

    } catch (err) {
      console.error(err);
      
      // Fallback response with simulated luxury advice
      let fallbackText = '';
      if (lang === 'en') {
        fallbackText = `Thank you for your elegant inquiry regarding "${textToSend}".\n\nOur "Swiss Watch BBS" salon confirms that all watches in our curated collection, including limited platinum editions like Rolex Daytona (Ice Blue) and iconic sports watches like Patek Philippe Nautilus, are certified under high manufacture Swiss standards.\n\nRegarding loose diamonds: Belgian Triple Excellent (D-F, VVS) diamonds represent the pinnacle of light play, crafted under meticulous Antwerp proportions.\n\nWe highly recommend leaving your contact details via the VIP viewing form on our catalog tabs so our master gemologist can reach you personally.`;
      } else if (lang === 'ky') {
        fallbackText = `"${textToSend}" тууралуу кызыккан сурооңузга чоң рахмат.\n\nБиздин «Swiss Watch BBS» салонубуз сизге сунушталган бардык сааттардын, анын ичинде чектелген платиналык Rolex Daytona жана мануфактуралык Patek Philippe Nautilus сааттарынын оригиналдуулугун жана сапатын COSC стандарттарына шайкеш тастыктайт.\n\nБиз сизге VIP-салонго жазылууну сунуштайбыз. Ал үчүн кардарларды колдоо формасын толтурсаңыз, биздин башкы адис сиз менен жеке байланышат.`;
      } else {
        fallbackText = `Благодарю Вас за изысканный вопрос касательно «${textToSend}».\n\nНаш салон «Swiss Watch BBS» подтверждает, что все представленные у нас часы, включая лимитированные платиновые серии Rolex Daytona (Ice Blue) и культовые спортивные Patek Philippe Nautilus, сертифицированы по высочайшим мануфактурным стандартам COSC.\n\nОтносительно драгоценных камней: бельгийские бриллианты Triple Excellent (D-F, VVS) имеют безупречное преломление света за счет идеальных пропорций огранки, полировки и симметрии Антверпенских мастеров.\n\nМы настоятельно рекомендуем оставить ваши контакты в форме заказа VIP-показа на нашем сайте, и наш ведущий геммолог свяжется с Вами лично для организации закрытой презентации.`;
      }

      const botMsgFallback: ChatMessage = {
        id: `msg-${Date.now()}-bot`,
        sender: 'assistant',
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString(lang === 'en' ? 'en-US' : lang === 'ky' ? 'ky-KG' : 'ru-RU', { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, botMsgFallback]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="bg-black py-16 text-white min-h-[90vh] flex flex-col justify-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col">
        
        {/* Concierge Card Frame */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col h-[700px] overflow-hidden">
          
          {/* Card Top Title bar */}
          <div className="bg-zinc-900 px-6 py-4 border-b border-zinc-850 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                <UserCheck className="w-5 h-5 text-black" />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-black animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-wide text-zinc-100">
                  {lang === 'en' ? 'VIP Concierge Expert' : lang === 'ky' ? 'VIP Консьерж-Эксперт' : 'VIP Консьерж-Эксперт'}
                </h3>
                <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">Swiss Watch BBS • ONLINE</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span className="text-[10px] font-mono uppercase tracking-wider hidden sm:inline">
                {lang === 'en' ? 'Secure Line' : lang === 'ky' ? 'Коопсуз байланыш' : 'Безопасная линия'}
              </span>
            </div>
          </div>

          {/* Messages Log area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-zinc-950/80 scrollbar-thin scrollbar-thumb-zinc-800">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-2.5 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  
                  {/* Icon */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                    msg.sender === 'user' 
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-300' 
                      : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                  }`}>
                    {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-amber-500" />}
                  </div>

                  {/* Bubble body */}
                  <div className={`p-4 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-amber-500 text-black font-sans text-sm rounded-tr-none shadow-lg shadow-amber-500/5'
                      : 'bg-zinc-900 border border-zinc-850 text-zinc-200 text-sm rounded-tl-none leading-relaxed font-sans'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span className={`block text-[8px] font-mono mt-2 text-right ${
                      msg.sender === 'user' ? 'text-black/60' : 'text-zinc-500'
                    }`}>
                      {msg.timestamp}
                    </span>
                  </div>

                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-500/15 border border-amber-500/20 flex items-center justify-center text-amber-400">
                    <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
                  </div>
                  <div className="bg-zinc-900 border border-zinc-850 p-4 rounded-2xl rounded-tl-none">
                    <div className="flex space-x-1.5 items-center justify-center py-1">
                      <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Panel */}
          {messages.length === 1 && (
            <div className="px-6 py-3 bg-zinc-900/50 border-t border-zinc-850/60">
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-2">
                {lang === 'en' ? 'Ask a popular question:' : lang === 'ky' ? 'Көп берилүүчү суроо тандаңыз:' : 'Задайте популярный вопрос:'}
              </span>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS[lang].map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(s)}
                    className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/40 text-xs text-zinc-300 hover:text-white px-3.5 py-1.5 rounded-lg font-sans transition-all text-left"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Box Footer */}
          <div className="p-4 bg-zinc-900 border-t border-zinc-850 flex items-center space-x-3">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(inputText); }}
              placeholder={lang === 'en' ? 'Type your luxury inquiry...' : lang === 'ky' ? 'Саат же бриллиант жөнүндө суроо жазыңыз...' : 'Напишите интересующий вас вопрос о часах или бриллиантах...'}
              className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500"
            />
            <button
              onClick={() => handleSendMessage(inputText)}
              className="p-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-lg shadow-amber-500/10 hover:shadow-amber-400/20 active:scale-95 transition-all"
              title={lang === 'en' ? 'Send Message' : lang === 'ky' ? 'Билдирүү жөнөтүү' : 'Отправить сообщение'}
            >
              <Send className="w-4 h-4 stroke-[2]" />
            </button>
          </div>

        </div>

        {/* Private Note advice block */}
        <div className="mt-4 flex items-center space-x-2 text-[11px] font-mono text-zinc-500 justify-center">
          <Compass className="w-4 h-4 text-amber-500" />
          <span>
            {lang === 'en' 
              ? 'All inquiries are securely encrypted and sent directly to our gemologist in Geneva.'
              : lang === 'ky'
                ? 'Бардык суроолор толугу менен шифрленип, түз Женевадагы биздин геммологго жөнөтүлөт.'
                : 'Все запросы шифруются сквозным протоколом и отправляются напрямую нашему геммологу в Женеве.'}
          </span>
        </div>

      </div>
    </div>
  );
}
