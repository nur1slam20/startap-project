# 🚀 Быстрый запуск StudyMind

## Пошаговая инструкция для локального запуска

### Шаг 1: Проверьте предварительные требования

Убедитесь, что у вас установлено:
- **Node.js 18+** (проверьте: `node --version`)
- **npm** (проверьте: `npm --version`)
- **MongoDB** (локально или MongoDB Atlas)

### Шаг 2: Установите зависимости

```bash
# Установите зависимости для фронтенда
npm install

# Установите зависимости для бэкенда
cd server
npm install
cd ..
```

### Шаг 3: Настройте переменные окружения

#### Backend (`server/.env`):

Создайте файл `server/.env` со следующим содержимым:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/studymind
JWT_SECRET=your-super-secret-jwt-key-change-this
OPENAI_API_KEY=sk-your-openai-api-key-here
FRONTEND_URL=http://localhost:3000
```

**Важно:**
- Замените `OPENAI_API_KEY` на ваш реальный ключ от OpenAI (получите на https://platform.openai.com/api-keys)
- Если используете MongoDB Atlas, замените `MONGO_URI` на ваш connection string
- `JWT_SECRET` - любая случайная строка (для production используйте более сложный)

#### Frontend (`.env.local`):

Создайте файл `.env.local` в корне проекта:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Шаг 4: Запустите MongoDB

**Вариант A: Локальный MongoDB (Docker)**

```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

**Вариант B: MongoDB Atlas (облако)**

1. Создайте аккаунт на https://www.mongodb.com/cloud/atlas
2. Создайте бесплатный кластер
3. Получите connection string
4. Обновите `MONGO_URI` в `server/.env`

**Вариант C: Локальная установка MongoDB**

Установите MongoDB локально согласно официальной документации.

### Шаг 5: Запустите приложение

**Вариант 1: Запуск вместе (рекомендуется)**

```bash
npm run dev:all
```

Это запустит и фронтенд (порт 3000), и бэкенд (порт 5000) одновременно.

**Вариант 2: Запуск по отдельности**

В первом терминале (бэкенд):
```bash
cd server
npm run dev
```

Во втором терминале (фронтенд):
```bash
npm run dev
```

### Шаг 6: Откройте браузер

После успешного запуска откройте:

🌐 **Frontend**: http://localhost:3000
🔧 **Backend API**: http://localhost:5000

### Проверка работы

1. **Frontend**: Откройте http://localhost:3000 - должна загрузиться главная страница
2. **Backend**: Откройте http://localhost:5000 - должно быть сообщение "StudyMind Backend API is running!"
3. **Регистрация**: Попробуйте зарегистрировать нового пользователя
4. **AI Chat**: Протестируйте AI ассистента

## Возможные проблемы

### Порт уже занят

Если порт 3000 или 5000 занят, измените:
- Frontend: `npm run dev -- -p 3001`
- Backend: измените `PORT` в `server/.env`

### MongoDB не подключается

- Проверьте, что MongoDB запущен: `docker ps` (для Docker)
- Проверьте connection string в `server/.env`
- Убедитесь, что MongoDB доступен на порту 27017

### OpenAI API ошибки

- Проверьте, что `OPENAI_API_KEY` правильный
- Убедитесь, что у вас есть кредиты на OpenAI аккаунте
- Проверьте лимиты API

### CORS ошибки

- Убедитесь, что `FRONTEND_URL` в `server/.env` совпадает с URL фронтенда
- Проверьте настройки CORS в `server/server.js`

## Что дальше?

После успешного запуска:
- 📖 Прочитайте [README.md](./README.md) для полной документации
- 🚀 Следуйте [DEPLOYMENT.md](./DEPLOYMENT.md) для деплоя в production
- 🤝 Ознакомьтесь с [CONTRIBUTING.md](./CONTRIBUTING.md) для участия в разработке

## Нужна помощь?

Если возникли проблемы:
1. Проверьте логи в терминале
2. Убедитесь, что все переменные окружения установлены
3. Проверьте версии Node.js и npm
4. Откройте issue в репозитории
