# StudyMind - Setup Instructions

## 🚀 Быстрый старт

1. **Установите зависимости:**
```bash
npm install
```

2. **Запустите dev сервер:**
```bash
npm run dev
```

3. **Откройте браузер:**
```
http://localhost:3000
```

## 📁 Структура проекта

```
/app
  /about          - Страница "О нас"
  /features       - Страница функций
  /planner        - Планировщик занятий
  /assistant      - AI-ассистент (чат)
  /progress       - Дашборд прогресса
  /contact        - Контакты
  layout.tsx      - Главный layout с Header и Footer
  page.tsx        - Главная страница

/components
  /ui             - UI компоненты (shadcn/ui)
  header.tsx      - Шапка сайта с навигацией
  footer.tsx      - Подвал сайта
  navigation.tsx - Компонент навигации
  theme-toggle.tsx - Переключатель темы
  mobile-menu.tsx - Мобильное меню
  animated-section.tsx - Компонент для анимаций

/sections
  how-it-works.tsx - Секция "Как это работает"
  learning-dashboard.tsx - Секция с результатами

/lib
  utils.ts        - Утилиты (cn функция)
```

## 🎨 Цветовая палитра

- **Primary**: `#2563eb` (синий)
- **Accent**: `#22c55e` (зеленый)
- **Neutral Light**: `#f8fafc`
- **Neutral Dark**: `#1e293b`

Цвета настроены в `app/globals.css` через CSS переменные.

## 🧩 Навигация

Все ссылки навигации определены в `components/navigation.tsx`:

```typescript
const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Features", href: "/features" },
  { name: "Planner", href: "/planner" },
  { name: "Assistant", href: "/assistant" },
  { name: "Progress", href: "/progress" },
  { name: "Contact", href: "/contact" },
];
```

## ✨ Анимации

- **Fade-in для секций**: Используется `motion.div` с `whileInView`
- **Hover scale для кнопок**: Добавлено через Tailwind классы `hover:scale-105`

## 📱 Адаптивность

- Mobile-first подход
- Breakpoints: `sm:`, `md:`, `lg:`
- Мобильное меню автоматически показывается на экранах < `lg`

## 🌓 Темная тема

Переключатель темы находится в Header. Тема сохраняется в `localStorage`.

## 🔧 TODO для следующего спринта

- [ ] Интеграция OpenAI API в `/app/assistant`
- [ ] Backend для данных прогресса
- [ ] Аутентификация пользователей
- [ ] Синхронизация календаря
- [ ] Генератор объяснений

## 📝 Команды

```bash
npm run dev      # Запуск dev сервера
npm run build    # Сборка для production
npm run start    # Запуск production сервера
npm run lint     # Проверка кода
```



