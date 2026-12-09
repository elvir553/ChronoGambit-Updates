(() => {
  const panel = document.querySelector('[data-update-center]');
  if (!panel) return;
  const button = panel.querySelector('button');
  const message = panel.querySelector('[data-update-message]');
  const version = panel.querySelector('[data-update-version]');
  let busy = false;
  const check = async () => {
    if (busy) return;
    busy = true; button.disabled = true; panel.setAttribute('aria-busy','true');
    message.textContent = 'Проверяем подписанный канал обновлений…';
    try {
      const response = await fetch('/api/desktop-update-status', {cache:'no-store',signal:AbortSignal.timeout(10000)});
      if (response.status === 404) { message.textContent = 'Автообновления доступны в приложении Windows.'; return; }
      if (!response.ok) throw new Error('HTTP '+response.status);
      const data = await response.json();
      if (/^\d+\.\d+\.\d+$/.test(data.installed)) version.textContent = data.installed;
      switch (data.state) {
        case 'available': message.textContent = 'Доступна версия '+data.latest+'. Закрой игру и запусти её снова для установки.'; break;
        case 'current': message.textContent = 'Установлена актуальная версия. Подпись релиза проверена.'; break;
        case 'not-configured': message.textContent = 'Канал обновлений не настроен.'; break;
        case 'invalid-config': message.textContent = 'Не удалось прочитать конфигурацию обновлений.'; break;
        case 'rejected': message.textContent = 'Подпись или структура релиза не прошла проверку. Текущая игра сохранена.'; break;
        default: message.textContent = 'Сервер обновлений недоступен. Можно продолжить игру.';
      }
    } catch { message.textContent = 'Не удалось проверить обновления. Можно продолжить игру.'; }
    finally { busy = false; button.disabled = false; panel.setAttribute('aria-busy','false'); }
  };
  button.addEventListener('click',check);
})();
