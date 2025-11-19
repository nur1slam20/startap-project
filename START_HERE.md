# 🎯 Как увидеть результат - Пошаговая инструкция

## ⚡ Быстрый старт (5 минут)

### 1️⃣ Установите зависимости

Откройте терминал в папке проекта и выполните:

```bash
# Установка зависимостей фронтенда
npm install

# Установка зависимостей бэкенда
cd server
npm install
cd ..
```

### 2️⃣ Настройте переменные окружения

#### Создайте файл `server/.env`:

```bash
cd server
cat > .env << 'EOF'
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/studymind
JWT_SECRET=my-super-secret-jwt-key-12345
OPENAI_API_KEY=sk-your-openai-api-key-here
FRONTEND_URL=http://localhost:3000
EOF
cd ..
```

**⚠️ ВАЖНО:** Замените `sk-your-openai-api-key-here` на ваш реальный OpenAI API ключ!

#### Создайте файл `.env.local` в корне проекта:

```bash
cat > .env.local << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:5000/api
EOF
```

### 3️⃣ Запустите MongoDB

**Вариант A: Docker (рекомендуется)**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

**Вариант B: MongoDB Atlas (облако)**
1. Зарегистрируйтесь на https://www.mongodb.com/cloud/atlas
2. Создайте бесплатный кластер
3. Получите connection string
4. Замените `MONGO_URI` в `server/.env`

### 4️⃣ Запустите приложение

**Один командой (рекомендуется):**
```bash
npm run dev:all
```

Или по отдельности:

**Терминал 1 (Бэкенд):**
```bash
cd server
npm run dev
```

**Терминал 2 (Фронтенд):**
```bash
npm run dev
```

### 5️⃣ Откройте в браузере

🌐 **Frontend**: http://localhost:3000
🔧 **Backend API**: http://localhost:5000

---

## 📋 Что вы увидите:

1. **Главная страница** - Красивый лендинг с описанием проекта
2. **AI Assistant** - Чат с AI помощником
3. **Study Planner** - Генератор планов обучения
4. **Progress Dashboard** - Дашборд с аналитикой
5. **Reports** - Загрузка и анализ отчетов
6. **Team** - Страница команды и менторов

---

## ❓ Частые проблемы:

### "Порт занят"
Измените порт в `.env` файлах или остановите другие приложения

### "MongoDB не подключается"
- Проверьте, что MongoDB запущен: `docker ps`
- Или используйте MongoDB Atlas (облако)

### "OpenAI API ошибка"
- Проверьте, что API ключ правильный
- Убедитесь, что есть кредиты на аккаунте

---

## 📚 Подробная документация:

- [QUICK_START.md](./QUICK_START.md) - Детальная инструкция
- [README.md](./README.md) - Полная документация
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Деплой в production



