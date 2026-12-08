'use strict';

const params = new URLSearchParams(location.search);
history.replaceState(null, '', location.pathname);
const code = params.get('code');
const state = params.get('state');

if (code && state && code.length <= 2048 && state.length <= 256) {
    const response = new URLSearchParams({code, state});
    location.replace('https://194.58.92.113/google-shared-pilot/oauth/google/return#' + response);
} else {
    document.querySelector('#status').textContent =
        'Вход не завершён. Вернитесь на страницу подключения MCP и попробуйте снова.';
}
