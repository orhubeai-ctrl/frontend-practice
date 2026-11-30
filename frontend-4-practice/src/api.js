async function request(url) {
  let response;

  try {
    response = await fetch(url);
  } catch {
    throw new Error('Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Ошибка сервера. Попробуйте ещё раз.');
  }

  return data;
}

export function fetchToday() {
  return request('/api/booking/today');
}

export function fetchSlots(date) {
  const params = new URLSearchParams({
    day: String(date.day),
    month: String(date.month),
    year: String(date.year)
  });

  return request('/api/slots?' + params.toString());
}