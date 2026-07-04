import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { WATCHES, DIAMONDS } from './src/data.js';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory inquiries store for current session demonstration
const inquiries: any[] = [];

// Lazy initializer for Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY environment variable is required. Please set it in Settings > Secrets.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// ------------------- API ROUTES -------------------

// 1. Get entire catalog
app.get('/api/catalog', (req, res) => {
  res.json({
    watches: WATCHES,
    diamonds: DIAMONDS
  });
});

// 2. Submit booking / customization inquiry
app.post('/api/inquire', (req, res) => {
  const { type, clientName, clientPhone, clientEmail, message, customDetails, targetName, targetId } = req.body;
  
  if (!clientName || !clientPhone) {
    return res.status(400).json({ error: 'Пожалуйста, укажите имя и номер телефона.' });
  }

  const newInquiry = {
    id: `inq-${Date.now()}`,
    type,
    targetId,
    targetName,
    clientName,
    clientPhone,
    clientEmail,
    message,
    customDetails,
    timestamp: new Date().toISOString(),
    status: 'pending'
  };

  inquiries.push(newInquiry);
  console.log('Новая заявка получена:', newInquiry);

  res.json({
    success: true,
    message: 'Ваша заявка успешно принята! Наш VIP-консультант свяжется с вами в течение 15 минут.',
    inquiry: newInquiry
  });
});

// 3. Get inquiries list (for client display / dashboard preview)
app.get('/api/inquiries', (req, res) => {
  res.json(inquiries);
});

// 4. Gemini Chat Luxury Concierge
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Неверный формат сообщений.' });
    }

    const ai = getGeminiClient();

    // Map client messages format to Gemini format
    const contents = messages.map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const systemInstruction = `Вы — изысканный VIP-консультант, часовой эксперт и сертифицированный геммолог премиального бутика "Swiss Watch BBS".
Ваша цель — консультировать статусных клиентов по выбору швейцарских часов (Rolex, Patek Philippe, Omega, Cartier, Balmain, Ebel) и бельгийских бриллиантов высшего качества Triple Excellent (D-F, VVS/FL, сертификаты GIA и IGI).

Правила общения:
1. Говорите исключительно на вежливом, уважительном русском языке. Используйте обращения "Вы", "Уважаемый клиент", "Господин/Госпожа".
2. Демонстрируйте глубокие профессиональные знания:
   - Объясняйте разницу между механизмами (например, коаксиальный спуск Omega Master Chronometer, высокоточный мануфактурный калибр 4131 у Rolex Daytona).
   - Объясняйте параметры бриллиантов: Triple Excellent означает превосходную огранку (Cut), полировку (Polish) и симметрию (Symmetry). Расскажите, что цвет D-F — это бесцветные коллекционные камни, а VVS — высочайшая чистота.
   - Подчеркивайте происхождение наших бриллиантов из Антверпена (Бельгия).
3. Будьте лаконичны, но выразительны. Избегайте слишком длинных текстов, разбивайте ответы на удобные абзацы.
4. Вы можете рекомендовать конкретные модели из нашего каталога:
   - Rolex Cosmograph Daytona (платина, циферблат ледяной голубой)
   - Patek Philippe Nautilus 5711/1A (сталь, сине-черный градиент)
   - Omega Speedmaster "Silver Snoopy Award" (коаксиальный механизм, Снупи)
   - Cartier Santos de Cartier Skeleton (розовое золото, скелетон)
   - Balmain de Balmain II (женские часы, узор арабески с бриллиантами)
   - Ebel Wave Lady (перламутр, бриллиантовые метки, стальной/золотой браслет)
5. Предлагайте услуги по созданию индивидуальных ювелирных изделий: например, установку бельгийских бриллиантов на безель Rolex, или создание кольца-солитера по меркам клиента.
6. В конце консультации ненавязчиво предлагайте клиенту записаться на закрытый частный показ в нашем охраняемом шоуруме или оставить заявку на консультацию (у нас на сайте для этого есть удобные формы).

Каталог часов для справки:
${JSON.stringify(WATCHES, null, 2)}

Каталог бриллиантов для справки:
${JSON.stringify(DIAMONDS, null, 2)}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || 'Извините, я не смог обработать ваш запрос. Пожалуйста, попробуйте еще раз.';
    res.json({ text: replyText });

  } catch (error: any) {
    console.error('Ошибка в чате VIP-консьержа:', error);
    res.status(500).json({
      error: 'Произошла ошибка при обращении к VIP-консьержу.',
      details: error.message || 'Unknown error'
    });
  }
});

// ------------------- VITE & STATIC SERVING -------------------

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Swiss Watch BBS] Сервер запущен на порту ${PORT}`);
  });
}

startServer();
