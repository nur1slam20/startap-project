# StudyMind Backend Server

Express.js backend API для StudyMind платформы.

## 🚀 Быстрый старт

### 1. Установка

```bash
npm install
```

### 2. Настройка

Создайте `.env` файл:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/studymind
JWT_SECRET=your-secret-key-here
OPENAI_API_KEY=your-openai-key
FRONTEND_URL=http://localhost:3000
```

### 3. Запуск

```bash
# Development
npm run dev

# Production
npm start
```

## 📡 API Endpoints

См. `BACKEND_SETUP.md` для полной документации.

## 🗄️ Database

Используется MongoDB с Mongoose ODM.

### Модели

- `User` - Пользователи
- `Report` - Отчеты
- `Insight` - AI инсайты  
- `Sprint` - Спринты

## 🔒 Аутентификация

JWT-based authentication. Токен передается в заголовке:

```
Authorization: Bearer <token>
```

## 📁 Структура

```
/server
  /models          - MongoDB модели
  /routes          - API routes
  /middleware      - Middleware (auth, etc.)
  /config          - Конфигурация (multer, etc.)
  /uploads         - Загруженные файлы
  server.js        - Главный файл
```

## 🚢 Деплой

### Railway

1. Подключите GitHub репозиторий
2. Установите переменные окружения
3. Build command: `npm install`
4. Start command: `npm start`

### Render

1. Создайте Web Service
2. Подключите репозиторий
3. Установите переменные окружения
4. Build: `npm install`
5. Start: `npm start`

---

**Готово к production!** ✅



