import React from 'react';
import { createRoot } from 'react-dom/client';
import Lanyard from './Lanyard.jsx';

const mountedRoots = new WeakMap();

function createCardFace({ label = 'STAR', shortLabel = 'STAR', metric = 'Reach Beyond', accent = '#d7ad72' }) {
  const designWidth = 900;
  const designHeight = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = 540;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return null;
  }
  ctx.scale(canvas.width / designWidth, canvas.height / designHeight);

  ctx.fillStyle = '#f4f1ec';
  ctx.fillRect(0, 0, designWidth, designHeight);

  const gradient = ctx.createLinearGradient(0, 0, designWidth, designHeight);
  gradient.addColorStop(0, `${accent}55`);
  gradient.addColorStop(0.42, 'rgba(255,255,255,0)');
  gradient.addColorStop(1, `${accent}33`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, designWidth, designHeight);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 16;
  ctx.strokeRect(58, 58, designWidth - 116, designHeight - 116);

  ctx.fillStyle = '#17120d';
  ctx.font = '900 130px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('STAR', designWidth / 2, 405);

  ctx.font = '900 62px Arial, sans-serif';
  ctx.fillStyle = accent;
  ctx.fillText(shortLabel, designWidth / 2, 545);

  ctx.strokeStyle = '#17120d';
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(designWidth / 2, 665);
  ctx.lineTo(designWidth / 2 + 92, 845);
  ctx.lineTo(designWidth / 2 - 112, 735);
  ctx.lineTo(designWidth / 2 + 112, 735);
  ctx.lineTo(designWidth / 2 - 92, 845);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = '#17120d';
  ctx.font = '700 42px Arial, sans-serif';
  ctx.fillText(label, designWidth / 2, 995);
  ctx.font = '500 34px Arial, sans-serif';
  ctx.fillText(metric, designWidth / 2, 1060);

  return canvas.toDataURL('image/png');
}

function openPromoOverlay(src) {
  if (!src || document.querySelector('.detail-tail-promo')) {
    return;
  }

  fetch(src, { method: 'HEAD' })
    .then(response => {
      if (!response.ok) return;

      window.dispatchEvent(new CustomEvent('star:promo-open'));

      const overlay = document.createElement('div');
      overlay.className = 'detail-tail-promo';
      overlay.innerHTML = `
        <button class="detail-tail-promo-close" type="button" aria-label="Close promotional video">×</button>
        <video class="detail-tail-promo-video" src="${src}" controls autoplay playsinline></video>
      `;
      document.body.append(overlay);

      const video = overlay.querySelector('video');
      const close = () => {
        video.pause();
        overlay.remove();
        document.removeEventListener('keydown', onKeyDown);
      };
      const onKeyDown = event => {
        if (event.key === 'Escape') {
          close();
        }
      };

      overlay.addEventListener('click', event => {
        if (event.target === overlay || event.target.closest('.detail-tail-promo-close')) {
          close();
        }
      });
      video.addEventListener('ended', close);
      document.addEventListener('keydown', onKeyDown);
    })
    .catch(() => {
      // Promo video is optional for now.
    });
}

function mountLanyards() {
  document.querySelectorAll('[data-lanyard-root]').forEach(rootElement => {
    if (mountedRoots.has(rootElement)) {
      return;
    }

    const root = createRoot(rootElement);
    const cardFace = createCardFace({
      label: rootElement.dataset.productLabel,
      shortLabel: rootElement.dataset.productShort,
      metric: rootElement.dataset.productMetric,
      accent: rootElement.dataset.productAccent
    });
    mountedRoots.set(rootElement, root);
    root.render(
      <React.StrictMode>
        <Lanyard
          position={[0, 0, 28]}
          gravity={[0, -40, 0]}
          frontImage={cardFace}
          backImage={cardFace}
          lanyardWidth={1.28}
          bandAccent={rootElement.dataset.productAccent}
          bandText={rootElement.dataset.productShort}
          onCardClick={() => openPromoOverlay(rootElement.dataset.promoSrc)}
        />
      </React.StrictMode>
    );
  });
}

mountLanyards();

document.addEventListener('DOMContentLoaded', mountLanyards);

new MutationObserver(mountLanyards).observe(document.documentElement, {
  childList: true,
  subtree: true
});
