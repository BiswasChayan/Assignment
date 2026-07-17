const toast = document.querySelector('#toast');
let toastTimer;

function notify(message, isError = false) {
  toast.textContent = message;
  toast.className = `toast show${isError ? ' error' : ''}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.className = 'toast'; }, 4200);
}

async function request(url, options) {
  const response = await fetch(url, options);
  const body = await response.json().catch(() => ({}));
  if (!response.ok || !body.success) throw new Error(body.message || 'Something went wrong.');
  return body.data;
}

function bindForm(id, url, mapBody, success) {
  document.querySelector(id).addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button');
    button.disabled = true;
    try {
      const data = await request(url(form), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(mapBody(new FormData(form))) });
      notify(success(data));
      form.reset();
    } catch (error) { notify(error.message, true); }
    finally { button.disabled = false; }
  });
}

bindForm('#player-form', () => '/players', (f) => Object.fromEntries(f), (p) => `Player created — ${p.name} (ID ${p.id})`);
bindForm('#tournament-form', () => '/tournaments', (f) => ({ name: f.get('name'), maxPlayers: Number(f.get('maxPlayers')) }), (t) => `Tournament created — ${t.name} (ID ${t.id})`);
bindForm('#register-form', (form) => `/tournaments/${form.tournamentId.value}/register`, (f) => ({ playerId: Number(f.get('playerId')) }), (r) => `Player ${r.playerId} is registered.`);
bindForm('#score-form', (form) => `/tournaments/${form.tournamentId.value}/score`, (f) => ({ playerId: Number(f.get('playerId')), score: Number(f.get('score')) }), (s) => `Score saved — ${s.score} points.`);

document.querySelector('#leaderboard-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const id = event.currentTarget.tournamentId.value;
  try {
    const entries = await request(`/tournaments/${id}/leaderboard`);
    const rows = document.querySelector('#leaderboard-rows');
    rows.replaceChildren(...entries.map((entry) => {
      const row = document.createElement('div');
      row.className = 'board-row';
      row.innerHTML = `<span class="rank">#${entry.rank}</span><span class="name"></span><span></span><span class="score"></span>`;
      row.children[1].textContent = entry.name;
      row.children[2].textContent = entry.country;
      row.children[3].textContent = entry.score;
      return row;
    }));
    document.querySelector('#empty-board').hidden = entries.length > 0;
    document.querySelector('#empty-board').textContent = entries.length ? '' : 'No players have registered for this tournament yet.';
    document.querySelector('#leaderboard').hidden = entries.length === 0;
  } catch (error) { notify(error.message, true); }
});
