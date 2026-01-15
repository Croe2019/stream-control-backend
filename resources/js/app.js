import './bootstrap';
import './echo';
import Alpine from 'alpinejs';

window.Alpine = Alpine;
Alpine.start();

/** ===== Helpers ===== */
function getCsrfToken() {
  const el = document.querySelector('meta[name="csrf-token"]');
  return el?.content;
}

async function fireCue(showId, type, payload) {
  const res = await fetch(`/shows/${showId}/cue`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
      'X-CSRF-TOKEN': getCsrfToken(),
    },
    body: JSON.stringify({ type, payload }),
  });

  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = { raw: text }; }

  console.log('[CUE FIRE RESULT]', res.status, data);
  return { status: res.status, data };
}

/** ===== UI: Subtitle ===== */
let subtitleTimer = null;

function showSubtitle(text, durationMs = 3000) {
  const bar = document.getElementById('subtitle-bar');
  const el = document.getElementById('subtitle-text');
  if (!bar || !el) return;

  el.textContent = text ?? '';
  bar.classList.remove('hidden');

  if (subtitleTimer) clearTimeout(subtitleTimer);
  subtitleTimer = setTimeout(() => {
    bar.classList.add('hidden');
    el.textContent = '';
  }, Number(durationMs) || 3000);
}

/** ===== Audio: SE ===== */
let seAudio = null;

function playSe(seName, volume = 1.0) {
  // 例: public/se/applause.mp3 を鳴らす
  const url = `/se/${seName}`;

  // 連打対応：前の音を止める（好みで変更可）
  try { seAudio?.pause(); } catch {}
  seAudio = new Audio(url);
  seAudio.volume = Math.max(0, Math.min(1, Number(volume) || 1));
  seAudio.play().catch((err) => {
    console.error('SE play failed:', err, 'url=', url);
  });
}

/** ===== Receive: cue.fired ===== */
if (window.Echo) {
  window.Echo.channel('show.1')
    .listen('.cue.fired', (e) => {
      console.log('CUE RECEIVED', e);

      const type = e?.type;
      const payload = e?.payload ?? {};

      if (type === 'subtitle') {
        showSubtitle(payload.text, payload.durationMs);
      } else if (type === 'se') {
        playSe(payload.se, payload.volume);
      } else {
        console.warn('Unknown cue type:', type, e);
      }
    });
}

/** ===== Send: buttons (data-*) ===== */
document.addEventListener('click', (ev) => {
  const btn = ev.target.closest('[data-cue-type][data-cue-payload]');
  if (!btn) return;

  const showId = Number(btn.getAttribute('data-show-id') ?? 1);
  const type = btn.getAttribute('data-cue-type');

  let payload = {};
  try {
    payload = JSON.parse(btn.getAttribute('data-cue-payload'));
  } catch (err) {
    console.error('Invalid data-cue-payload JSON', err);
    return;
  }

  fireCue(showId, type, payload);
});
