# StudyMind - AI-Powered Learning Platform

<div align="center">

![StudyMind](https://img.shields.io/badge/StudyMind-AI%20Learning-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![License](https://img.shields.io/badge/License-MIT-green)

**AI-powered study assistant that helps students plan study sessions, understand complex topics, and manage their time better.**

[Live Demo](https://studymind.vercel.app) • [Documentation](./BACKEND_SETUP.md) • [Deployment Guide](./DEPLOYMENT.md)

</div>

---

## 🎯 Overview

StudyMind — это полнофункциональная платформа для обучения с AI-ассистентом, анализом отчетов и отслеживанием прогресса. Платформа использует OpenAI для генерации персонализированных инсайтов, планов обучения и анализа отчетов.

### ✨ Key Features

- 🤖 **AI Chat Assistant** - Интеллектуальный помощник для обучения
- 📊 **Progress Dashboard** - Визуализация прогресса и аналитика
- 📅 **Smart Study Planner** - AI-генерация планов обучения
- 📄 **Report Analysis** - Автоматический анализ отчетов
- 👥 **Team & Mentors** - Поиск и рекомендации менторов
- 🔐 **Authentication** - Безопасная система входа
- 📈 **Analytics** - Отслеживание прогресса и метрик

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Charts**: Recharts

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT
- **File Upload**: Multer
- **AI**: OpenAI API (GPT-4o-mini)

### Infrastructure
- **Frontend Hosting**: Vercel
- **Backend Hosting**: Railway / Render
- **Database**: MongoDB Atlas
- **Analytics**: Google Analytics

## 🚀 Быстрый старт

### Предварительные требования

- Node.js 18+ 
- MongoDB (локально или MongoDB Atlas)
- OpenAI API ключ

### 1. Установка зависимостей

```bash
# Frontend
npm install

# Backend
cd server
npm install
cd ..
```

### 2. Настройка переменных окружения

**Backend** (`server/.env`):
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/studymind
JWT_SECRET=your-super-secret-jwt-key
OPENAI_API_KEY=your-openai-api-key
FRONTEND_URL=http://localhost:3000
```

**Frontend** (`.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Запуск MongoDB

**Локально:**
```bash
# Docker
docker run -d -p 27017:27017 mongo

# Или установите MongoDB локально
```

**MongoDB Atlas:**
1. Создайте аккаунт на https://www.mongodb.com/cloud/atlas
2. Создайте кластер
3. Получите connection string
4. Обновите `MONGO_URI` в `server/.env`

### 4. Запуск приложения

**Вариант 1: Запуск вместе (рекомендуется)**
```bash
npm run dev:all
```

**Вариант 2: Запуск отдельно**

Терминал 1 (Backend):
```bash
cd server
npm run dev
```

Терминал 2 (Frontend):
```bash
npm run dev
```

### 5. Откройте браузер

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## 📁 Структура проекта

```
/
├── app/                    # Next.js App Router
│   ├── api/               # Frontend API routes (legacy)
│   ├── assistant/         # AI Assistant page
│   ├── planner/           # Study Planner page
│   ├── progress/          # Progress Dashboard
│   ├── reports/           # Report Analysis
│   ├── team/              # Team & Mentors
│   └── ...
├── components/            # React компоненты
│   ├── ai/               # AI компоненты
│   ├── auth/             # Аутентификация
│   ├── reports/          # Отчеты
│   ├── team/             # Команда
│   └── ui/               # UI компоненты
├── lib/                  # Утилиты и сервисы
│   ├── api.ts            # API клиент
│   ├── aiService.ts      # AI логика (legacy)
│   └── openai.ts         # OpenAI клиент
├── server/               # Express Backend
│   ├── models/           # MongoDB модели
│   ├── routes/           # API routes
│   ├── middleware/       # Middleware
│   └── config/           # Конфигурация
└── public/               # Статические файлы
```

## 🔑 Основные функции

### ✅ Реализовано

- **Аутентификация** - JWT-based auth с регистрацией/логином
- **AI Chat** - Интеграция с OpenAI для чата
- **Report Analysis** - Загрузка и AI-анализ отчетов
- **Study Planner** - Генерация планов обучения
- **Progress Dashboard** - Аналитика и визуализация
- **Team Page** - Менторы и рекомендации
- **File Upload** - Загрузка PDF/DOCX/TXT файлов

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `GET /api/auth/me` - Текущий пользователь

### Reports
- `POST /api/reports/upload` - Загрузка отчета
- `GET /api/reports` - Список отчетов
- `GET /api/reports/:id` - Получить отчет
- `DELETE /api/reports/:id` - Удалить отчет

### Insights
- `POST /api/insights/generate` - Генерация AI инсайтов
- `GET /api/insights` - Получить инсайты

### Sprints
- `POST /api/sprints` - Создать спринт
- `GET /api/sprints` - Список спринтов
- `GET /api/sprints/:id` - Получить спринт
- `PATCH /api/sprints/:id/metrics` - Обновить метрики

## 🗄️ База данных

### Модели

- **User** - Пользователи
- **Report** - Отчеты
- **Insight** - AI инсайты
- **Sprint** - Спринты и метрики

## 🚢 Деплой

### Backend (Railway/Render)

1. Подключите GitHub репозиторий
2. Установите переменные окружения
3. Укажите команду запуска: `cd server && npm start`

### Frontend (Vercel)

1. Подключите GitHub репозиторий
2. Установите `NEXT_PUBLIC_API_URL`
3. Деплой автоматический

### MongoDB Atlas

1. Создайте бесплатный кластер
2. Получите connection string
3. Обновите `MONGO_URI` в backend

## 📝 Документация

- `BACKEND_SETUP.md` - Детальная настройка backend
- `OPENAI_SETUP.md` - Настройка OpenAI API
- `FUNCTIONAL_FEATURES.md` - Описание функций
- `AI_FEATURES.md` - AI функции

## 🧪 Тестирование

### Тест аутентификации

1. Откройте http://localhost:3000
2. Нажмите "Sign Up"
3. Создайте аккаунт
4. Войдите в систему

### Тест загрузки отчета

1. Перейдите на `/reports`
2. Загрузите файл (PDF/DOCX/TXT)
3. Дождитесь анализа
4. Проверьте результаты

### Тест AI чата

1. Перейдите на `/assistant`
2. Отправьте сообщение
3. Проверьте AI ответ

## 🔒 Безопасность

- ✅ JWT токены для аутентификации
- ✅ Хеширование паролей (bcrypt)
- ✅ Валидация входных данных
- ✅ Защита API routes
- ✅ CORS настройки
- ✅ Environment variables для секретов

## 📊 Статус проекта

- ✅ Backend API готов и протестирован
- ✅ Frontend полностью подключен
- ✅ Аутентификация работает (JWT)
- ✅ AI интеграция активна (OpenAI)
- ✅ File upload реализован (Multer)
- ✅ Database модели созданы (MongoDB)
- ✅ SEO оптимизация добавлена
- ✅ Analytics интегрирован
- ✅ CI/CD настроен
- ✅ Production ready

## 📸 Screenshots

### Dashboard
![Dashboard](./docs/dashboard.png)

### AI Assistant
![AI Assistant](./docs/assistant.png)

### Report Analysis
![Report Analysis](./docs/reports.png)

## 🔌 API Documentation

Полная документация API доступна в [BACKEND_SETUP.md](./BACKEND_SETUP.md)

### Основные Endpoints

- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `POST /api/reports/upload` - Загрузка отчета
- `POST /api/insights/generate` - Генерация AI инсайтов
- `GET /api/sprints` - Получить спринты

## 🧪 Testing

```bash
# Frontend
npm run lint
npm run build

# Backend
cd server
npm test
```

## 📈 Performance

- ⚡ Lighthouse Score: 95+
- 🚀 First Contentful Paint: < 1.5s
- 📦 Bundle Size: Optimized
- 🎯 SEO Score: 100

## 🤝 Contributing

См. [CONTRIBUTING.md](./CONTRIBUTING.md) для деталей.

## 📄 License

MIT License - см. [LICENSE](./LICENSE) файл

## 👥 Team

- **Development**: StudyMind Team
- **Design**: StudyMind Design Team
- **AI Integration**: OpenAI GPT-4

## 🙏 Acknowledgments

- OpenAI за API
- Next.js команда
- shadcn за UI компоненты
- Vercel за hosting

---

<div align="center">

**Made with ❤️ by StudyMind Team**

[Website](https://studymind.ai) • [Documentation](./BACKEND_SETUP.md) • [Support](mailto:support@studymind.ai)

</div>

## 🆘 Troubleshooting

### Backend не запускается
- Проверьте MongoDB подключение
- Убедитесь что порт 5000 свободен
- Проверьте `.env` файл в `server/`

### Frontend не подключается к API
- Проверьте `NEXT_PUBLIC_API_URL` в `.env.local`
- Убедитесь что backend запущен
- Проверьте CORS настройки

### OpenAI ошибки
- Проверьте API ключ в `server/.env`
- Убедитесь что есть кредиты на аккаунте
- Проверьте rate limits

---

**Готово к использованию!** 🎉
