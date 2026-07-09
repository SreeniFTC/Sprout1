(function () {
  const style = document.createElement("style");
  style.textContent = `
    :root {
      color-scheme: dark;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      min-height: 100vh;
      font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      background: radial-gradient(circle at top, #ffb2d9 0%, #7c5cff 35%, #1f2450 100%);
      color: #fff6ff;
      display: grid;
      place-items: center;
      overflow: hidden;
    }

    .scene {
      width: min(92vw, 560px);
      height: min(92vh, 740px);
      border-radius: 32px;
      display: grid;
      place-items: center;
      position: relative;
      background: linear-gradient(145deg, rgba(255,255,255,0.2), rgba(255,255,255,0.02));
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.35), 0 24px 70px rgba(16, 10, 40, 0.35);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      overflow: hidden;
    }

    .scene::before,
    .scene::after {
      content: "";
      position: absolute;
      border-radius: 50%;
      filter: blur(8px);
      opacity: 0.6;
      animation: drift 7s ease-in-out infinite alternate;
    }

    .scene::before {
      width: 180px;
      height: 180px;
      background: rgba(255, 138, 195, 0.45);
      top: 12%;
      left: 10%;
    }

    .scene::after {
      width: 220px;
      height: 220px;
      background: rgba(100, 147, 255, 0.42);
      bottom: 8%;
      right: 10%;
      animation-duration: 9s;
    }

    .bubble {
      width: 140px;
      height: 140px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      text-align: center;
      padding: 1rem;
      font-size: 1.2rem;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: white;
      cursor: pointer;
      user-select: none;
      touch-action: none;
      background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(255,181,223,0.9) 22%, rgba(174,102,255,0.9) 50%, rgba(74,139,255,0.92) 100%);
      box-shadow: 0 20px 50px rgba(46, 24, 103, 0.32), inset 0 3px 12px rgba(255,255,255,0.65);
      transition: width 2.4s cubic-bezier(0.16, 1, 0.3, 1), height 2.4s cubic-bezier(0.16, 1, 0.3, 1), transform 2.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 2.4s ease;
      transform: scale(1);
      position: relative;
      z-index: 2;
    }

    .bubble::before {
      content: "";
      position: absolute;
      inset: -10px;
      border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.4);
      opacity: 0.7;
      transform: scale(0.94);
      transition: transform 2.4s ease, opacity 2.4s ease;
    }

    .bubble.active {
      width: 260px;
      height: 260px;
      box-shadow: 0 32px 90px rgba(37, 20, 78, 0.42), inset 0 3px 18px rgba(255,255,255,0.8);
    }

    .bubble.active::before {
      transform: scale(1.06);
      opacity: 1;
    }

    .bubble:active {
      transform: scale(0.98);
    }

    .float-bubbles {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 0;
    }

    .float-bubble {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(255,184,214,0.8) 40%, rgba(125,118,255,0.45) 100%);
      box-shadow: inset 0 1px 3px rgba(255,255,255,0.7), 0 10px 20px rgba(30, 9, 67, 0.18);
      animation: floatAround 8s ease-in-out infinite;
      opacity: 0.8;
    }

    .float-bubble:nth-child(1) { width: 16px; height: 16px; left: 18%; top: 25%; animation-duration: 7s; animation-delay: -1s; }
    .float-bubble:nth-child(2) { width: 12px; height: 12px; left: 72%; top: 20%; animation-duration: 6.5s; animation-delay: -2.5s; }
    .float-bubble:nth-child(3) { width: 20px; height: 20px; left: 24%; top: 70%; animation-duration: 8.5s; animation-delay: -4s; }
    .float-bubble:nth-child(4) { width: 10px; height: 10px; left: 64%; top: 66%; animation-duration: 5.8s; animation-delay: -1.5s; }
    .float-bubble:nth-child(5) { width: 14px; height: 14px; left: 80%; top: 74%; animation-duration: 7.8s; animation-delay: -3s; }
    .float-bubble:nth-child(6) { width: 9px; height: 9px; left: 12%; top: 60%; animation-duration: 6.2s; animation-delay: -0.5s; }

    .hint {
      position: absolute;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 0.95rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      opacity: 0.9;
    }

    @keyframes drift {
      from { transform: translate3d(0, 0, 0) scale(1); }
      to { transform: translate3d(12px, -20px, 0) scale(1.08); }
    }

    @keyframes floatAround {
      0%, 100% { transform: translate3d(0, 0, 0) scale(1); opacity: 0.7; }
      50% { transform: translate3d(18px, -18px, 0) scale(1.18); opacity: 0.95; }
    }

    @media (max-width: 600px) {
      .bubble {
        width: 130px;
        height: 130px;
        font-size: 1rem;
      }

      .bubble.active {
        width: 220px;
        height: 220px;
      }
    }
  `;

  document.head.appendChild(style);

  document.body.innerHTML = `
    <main class="scene">
      <div class="float-bubbles" aria-hidden="true">
        <span class="float-bubble"></span>
        <span class="float-bubble"></span>
        <span class="float-bubble"></span>
        <span class="float-bubble"></span>
        <span class="float-bubble"></span>
        <span class="float-bubble"></span>
      </div>
      <div class="bubble" id="bubble">Breathe</div>
      <p class="hint">Press and hold</p>
    </main>
  `;

  const bubble = document.getElementById("bubble");
  let isActive = false;

  const setState = (label, expanded) => {
    bubble.textContent = label;
    bubble.classList.toggle("active", expanded);
    isActive = expanded;
  };

  const startBreath = () => {
    if (isActive) return;
    setState("Inhale", true);
  };

  const endBreath = () => {
    if (!isActive) return;
    setState("Exhale", false);
  };

  bubble.addEventListener("pointerdown", startBreath);
  bubble.addEventListener("pointerup", endBreath);
  bubble.addEventListener("pointerleave", endBreath);
  bubble.addEventListener("pointercancel", endBreath);
  document.addEventListener("pointerup", endBreath);
})();
