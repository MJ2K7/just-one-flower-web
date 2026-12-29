import { MeadowGame } from './engine/meadow';

function boot(): void {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  const hudStage = document.getElementById('hud-stage');
  const filmLayer = document.getElementById('film-layer');
  const filmVideo = document.getElementById('film-video') as HTMLVideoElement | null;
  const loading = document.getElementById('loading-screen');

  if (!canvas || !hudStage || !filmLayer || !filmVideo) return;

  try {
    new MeadowGame(canvas, hudStage, filmLayer, filmVideo);
  } catch (err) {
    console.error('Failed to start Just One Flower:', err);
    if (loading) {
      loading.innerHTML =
        '<div class="title">Just One</div><div class="accent">Flower</div><div class="sub" style="color:#ff958c;letter-spacing:0.06em;text-transform:none;max-width:480px;text-align:center;">Unable to initialize WebGL. Please open in a modern browser with hardware or WebGL support enabled.</div>';
    }
    return;
  }

  if (loading) {
    loading.style.opacity = '0';
    setTimeout(() => {
      loading.remove();
    }, 340);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 16));
} else {
  setTimeout(boot, 16);
}
