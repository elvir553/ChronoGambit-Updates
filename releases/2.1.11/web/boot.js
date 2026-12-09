(function () {
  var status = document.getElementById('startup');
  var message = document.getElementById('startup-message');
  var retry = document.getElementById('startup-retry');
  if (!status || !message || !retry) return;
  var hadFresh = true;
  try {
    var url = new URL(location.href);
    hadFresh = url.searchParams.has('fresh');
    url.searchParams.set('fresh', '1');
    retry.href = url.pathname + url.search;
  } catch (error) {
    retry.href = '/?fresh=1';
  }
  function showHelp() {
    if (status.hidden) return;
    message.textContent = 'Игра ещё не загрузилась.';
    document.getElementById('startup-help').hidden = false;
  }
  window.addEventListener('error', function (event) {
    if (event.target === document.getElementById('chrono-client') && !hadFresh && navigator.onLine !== false) {
      hadFresh = true;
      window.setTimeout(function () { if (!status.hidden) location.replace(retry.href); }, 800);
    }
    if (event.target === document.getElementById('chrono-client') || event.target === window) showHelp();
  }, true);
  window.setTimeout(showHelp, 4200);
})();
