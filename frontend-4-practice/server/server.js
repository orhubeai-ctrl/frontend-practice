import { today, getSlotsForDate } from './database.js';

const DELAY_MS = 700;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

export function mockApiPlugin() {
  return {
    name: 'mock-api-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url || '/', 'http://localhost');

        if (!url.pathname.startsWith('/api/')) {
          next();
          return;
        }

        if (req.method !== 'GET') {
          sendJson(res, 405, { error: 'Метод не поддерживается' });
          return;
        }

        await wait(DELAY_MS);

        if (url.pathname === '/api/booking/today') {
          sendJson(res, 200, today);
          return;
        }

        if (url.pathname === '/api/slots') {
          if (url.searchParams.get('error') === '1') {
            sendJson(res, 500, { error: 'Не удалось загрузить слоты. Попробуйте ещё раз.' });
            return;
          }

          const date = {
            day: Number(url.searchParams.get('day')),
            month: Number(url.searchParams.get('month')),
            year: Number(url.searchParams.get('year'))
          };

          const validDate =
            Number.isInteger(date.day) &&
            date.day >= 1 &&
            date.day <= 31 &&
            Number.isInteger(date.month) &&
            date.month >= 0 &&
            date.month <= 11 &&
            Number.isInteger(date.year) &&
            date.year >= 1;

          if (!validDate) {
            sendJson(res, 400, { error: 'Передана некорректная дата' });
            return;
          }

          sendJson(res, 200, {
            date,
            slots: getSlotsForDate(date)
          });
          return;
        }

        sendJson(res, 404, { error: 'Адрес API не найден' });
      });
    }
  };
}