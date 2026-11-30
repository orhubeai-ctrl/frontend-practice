# Задание 4. Асинхронный JavaScript и создание React-приложений

Страница выбора даты и времени для записи в барбершоп на React. Дата и свободные слоты загружаются через fetch с имитационного сервера Vite.

## Запуск

1. Установите Node.js.
2. Откройте папку frontend-4-practice в VS Code.
3. В терминале выполните:

```bash
npm install
npm run dev
```

4. Откройте адрес http://localhost:3000.

## Проверка API

- Сегодня: http://localhost:3000/api/booking/today
- Слоты: http://localhost:3000/api/slots?day=17&month=9&year=2026
- Проверка ошибки сервера: http://localhost:3000/api/slots?day=17&month=9&year=2026&error=1

При загрузке даты и слотов отображаются отдельные сообщения. Ошибки запросов показываются на странице.