# TWA Catalog

Telegram WebApp для каталога товаров.  
Стек: **React + Vite + TypeScript + Ant Design + React Query + i18n + OpenAPI (axios) + MSW**.

## 🚀 Старт проекта

### 1. Установка зависимостей
```bash
npm install
```

### 2. Генерация API-клиента
API-клиент генерируется из openapi.yaml (лежит в корне проекта).

```bash
npm run openapi:gen
```

### 3. Запуск проекта в dev-режиме
```bash
npm run dev
```

### 4. Сборка production-версии
```bash
npm run build
```

### 5. Локальный предпросмотр билда
```bash
npm run preview
```

### 📂 Структура проекта
```md
src/
  app/                # Корневые роуты, провайдеры
  entities/           # UI-элементы и сущности (ProductCard и т.д.)
  features/           # Фичи (авторизация, фильтры и т.п.)
  mocks/              # MSW-обработчики и мок-данные
  pages/              # Страницы приложения
  shared/             # Общие модули (api, i18n, utils)
  generated/          # Автогенерация API из openapi.yaml
```

### 🛠️ Основные команды
```md
*Команда*	                   *Описание*
npm run dev	           Запуск в режиме разработки
npm run build	           Сборка production-билда
npm run preview	           Локальный предпросмотр билда
npm run openapi:gen	   Генерация API-клиента из openapi.yaml
npm run lint	           Линтинг кода
npm run format	           Форматирование кода Prettier
```

### 🔌 Технологии
```md
Vite — сборка
React 19 + TypeScript
Ant Design — UI-компоненты
React Query — работа с API
i18next — интернационализация
MSW — моки для API
OpenAPI Generator — генерация axios-клиента
```

### Разработчик: Евгений Анисимов
Контакт разработчика указан в описании [канала](https://t.me/+X2kqXWuUn39jNmIy)

