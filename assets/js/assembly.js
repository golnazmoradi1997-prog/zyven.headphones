/* ==========================================================================
   ZYVEN — Pure Canvas 3D-Projected Exploded Headphone Assembly (Zero CDN!)
   Drag to orbit, scrub explosion slider, or click any component card.
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const canvas = document.getElementById('assembly-canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');

    const slider = document.getElementById('assembly-slider');
    const toggleBtn = document.getElementById('toggle-explode-btn');
    const toggleLabel = document.getElementById('toggle-explode-label');
    const statusText = document.getElementById('assembly-status-text');
    const activePartEl = document.getElementById('assembly-active-part');
    const partCards = document.querySelectorAll('[data-part-focus]');

    const labels = {
      driver: '۰۱ · درایور تیتانیومی ۴۰ میلی‌متری',
      cup: '۰۲ · بدنه آلومینیومی CNC',
      pcb: '۰۳ · پردازنده سیلیکونی ZYVEN S2',
      cushion: '۰۴ · بالشتک مغناطیسی مموری فوم',
    };

    let targetProgress = 0.25; // 0 = exploded, 1 = assembled
    let currentProgress = 0.25;
    let activePart = null;

    let rotY = -0.45;
    let rotX = 0.16;
    let targetRotY = -0.45;
    let targetRotX = 0.16;
    let dragging = false;
    let prevX = 0;
    let prevY = 0;

    let width = 0;
    let height = 0;

    function resize() {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, parent.clientWidth);
      height = Math.max(300, parent.clientHeight);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    function toFa(n) {
      const d = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
      return String(n).replace(/\d/g, function (c) { return d[Number(c)]; });
    }

    function updateStatus() {
      const pct = Math.round(targetProgress * 100);
      if (statusText) statusText.textContent = 'مونتاژ: ' + toFa(pct) + '٪';
      if (slider && Number(slider.value) !== pct) slider.value = String(pct);
      if (toggleLabel) {
        toggleLabel.textContent = pct >= 90 ? 'باز کردن لایه‌ها' : 'مونتاژ کامل هدفون';
      }
    }

    if (slider) {
      slider.addEventListener('input', function () {
        targetProgress = Number(slider.value) / 100;
        updateStatus();
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        targetProgress = targetProgress >= 0.9 ? 0 : 1;
        updateStatus();
      });
    }

    partCards.forEach(function (card) {
      card.addEventListener('click', function () {
        const key = card.getAttribute('data-part-focus');
        activePart = activePart === key ? null : key;
        partCards.forEach(function (c) {
          c.classList.toggle('is-active', c.getAttribute('data-part-focus') === activePart);
        });
        if (activePartEl) {
          activePartEl.textContent = activePart ? labels[activePart] : 'همه لایه‌ها · برای چرخش بکشید';
        }
        if (activePart && targetProgress > 0.55) {
          targetProgress = 0.2;
          updateStatus();
        }
      });
    });

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-0.7, Math.min(0.7, targetRotX + dy * 0.006));
    });
    function stopDrag(e) {
      dragging = false;
      if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    }
    canvas.addEventListener('pointerup', stopDrag);
    canvas.addEventListener('pointercancel', stopDrag);

    function project(x, y, z) {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const fov = Math.min(width, height) * 1.15;
      const dist = 5.4;
      const scale = fov / (dist + z2);
      return {
        x: width / 2 + x1 * scale,
        y: height / 2 - y2 * scale,
        scale: scale,
        z: z2,
      };
    }

    function drawRing3D(cx, cy, cz, radius, segments, stroke, lineWidth, fill) {
      ctx.beginPath();
      for (let i = 0; i <= segments; i += 1) {
        const a = (i / segments) * Math.PI * 2;
        const p = project(cx, cy + Math.sin(a) * radius, cz + Math.cos(a) * radius);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }

    function drawAxisLine(spread) {
      const l = project(-(1.6 + spread * 1.25), -0.32, 0);
      const r = project(1.6 + spread * 1.25, -0.32, 0);
      ctx.save();
      ctx.setLineDash([5, 6]);
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.3)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(l.x, l.y);
      ctx.lineTo(r.x, r.y);
      ctx.stroke();
      ctx.restore();
    }

    function drawHeadband(spread) {
      const archY = 0.25 + spread * 0.38;
      ctx.beginPath();
      for (let i = 0; i <= 40; i += 1) {
        const a = Math.PI * (i / 40);
        const p = project(Math.cos(a) * 1.38, archY + Math.sin(a) * 1.15, 0);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.9)';
      ctx.lineWidth = 15;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    function renderLayers() {
      const spread = 1 - currentProgress;
      const drawables = [];

      [-1, 1].forEach(function (side) {
        const layers = [
          { key: 'cushion', x: side * (1.02 - spread * 0.22), r: 0.62, stroke: '#94a3b8', lw: 16, fill: 'rgba(17,19,24,0.65)' },
          { key: 'driver', x: side * (1.16 + spread * 0.14), r: 0.46, stroke: '#cbd5e1', lw: 4, fill: 'rgba(30,41,59,0.7)' },
          { key: 'pcb', x: side * (1.3 + spread * 0.56), r: 0.5, stroke: '#60a5fa', lw: 2.4, fill: 'rgba(15,23,42,0.82)' },
          { key: 'cup', x: side * (1.46 + spread * 1.02), r: 0.66, stroke: '#60a5fa', lw: 3.5, fill: 'rgba(30,34,45,0.88)' },
        ];
        layers.forEach(function (ly) {
          const center = project(ly.x, -0.32, 0);
          drawables.push({
            z: center.z,
            draw: function () {
              const isMatch = activePart === ly.key;
              const isDim = activePart && !isMatch;
              ctx.save();
              if (isDim) ctx.globalAlpha = 0.28;
              if (isMatch) {
                ctx.shadowColor = '#38bdf8';
                ctx.shadowBlur = 24;
              }
              drawRing3D(
                ly.x,
                -0.32,
                0,
                ly.r,
                40,
                isMatch ? '#38bdf8' : ly.stroke,
                ly.lw,
                isMatch ? 'rgba(56, 189, 248, 0.24)' : ly.fill,
              );
              if (ly.key === 'driver') {
                drawRing3D(ly.x + side * 0.04, -0.32, 0, 0.23, 28, '#d97706', 5, 'rgba(217, 119, 6, 0.18)');
              }
              if (ly.key === 'pcb') {
                const c = project(ly.x, -0.32, 0);
                ctx.fillStyle = '#38bdf8';
                ctx.fillRect(c.x - 10, c.y - 10, 20, 20);
              }
              if (ly.key === 'cup') {
                drawRing3D(ly.x + side * 0.05, -0.32, 0, 0.56, 36, 'rgba(96, 165, 250, 0.85)', 2.2, null);
              }
              ctx.restore();
            },
          });
        });
      });

      drawables.sort(function (a, b) { return b.z - a.z; });
      drawables.forEach(function (d) { d.draw(); });
    }

    function tick() {
      currentProgress += (targetProgress - currentProgress) * 0.1;
      if (!dragging) {
        targetRotY += 0.0028;
      }
      rotY += (targetRotY - rotY) * 0.08;
      rotX += (targetRotX - rotX) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Subtle electric studio glow behind assembly
      const g = ctx.createRadialGradient(width / 2, height / 2, 20, width / 2, height / 2, Math.min(width, height) * 0.55);
      g.addColorStop(0, 'rgba(96, 165, 250, 0.16)');
      g.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      const spread = 1 - currentProgress;
      drawAxisLine(spread);
      drawHeadband(spread);
      renderLayers();

      requestAnimationFrame(tick);
    }

    updateStatus();
    tick();
  });
})();
