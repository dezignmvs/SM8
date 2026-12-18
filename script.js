/* =========================================================
   STRANGER SM800E SMART AUDIO ASSISTANT - CORE LOGIC & DSP
   ========================================================= */

(() => {
  'use strict';

  // ---------------- Translations (EN / ML) ----------------
  const I18N = {
    en: {
      subtitle: 'Smart Audio Mixing Assistant',
      tabConsole: 'CONSOLE',
      tabSmart: 'SMART AI',
      tabLibrary: 'LIBRARY',
      saveTitle: 'SAVE CUSTOM SETUP',
      saveSub: 'Store your current 8-channel & master configuration.',
      historyTitle: 'SETUP HISTORY',
      historySub: 'Recent presets and Smart AI snapshots.',
      modeLive: 'LIVE ANALYSIS',
      modeSmart: 'SMART SETUP',
      modeManual: 'MANUAL MODE',
      historyBtn: 'History',
      saveBtn: 'Save',
      pdfBtn: 'Export PDF',
      resetBtn: 'Reset',
      installBtn: 'Install',
      startListening: 'Start Listening',
      stopListening: 'Stop Listening',
      micIdle: 'Mic Standby',
      micActive: 'Listening Live',
      micSampling: 'Sampling (3s)...',
      micDenied: 'Mic Access Denied',
      targetChannel: 'Channel',
      audioProfile: 'Profile',
      profAuto: 'Auto Detect',
      profSpeech: 'Speech',
      profAnnouncement: 'Announcement',
      profSinging: 'Singing',
      profNasheed: 'Nasheed',
      profMusic: 'Music',
      profOutdoor: 'Outdoor Events',
      waveformLabel: 'LIVE WAVEFORM',
      spectrumLabel: 'FREQUENCY SPECTRUM',
      inputLevel: 'INPUT LEVEL',
      peakDetect: 'PEAK CLIP',
      noiseAssess: 'NOISE FLOOR',
      freqBalance: 'LOW / MID / HIGH',
      recTitle: 'SMART RECOMMENDATIONS',
      recWaiting: 'Start listening or run Smart Setup to analyse audio.',
      applyRec: 'Apply Recommendations',
      colParam: 'PARAM',
      colCurrent: 'VIRTUAL',
      colRec: 'SUGGESTED',
      colDir: 'ACTION',
      colReason: 'ANALYSIS REASON',
      presetsLabel: 'PRESETS:',
      savedLabel: 'SAVED:',
      physicalDisclaimer:
        'Note: This assistant analyses audio and visually demonstrates recommended knob & fader positions. The physical Stranger SM800E mixer must be operated manually.',
      dirUp: '↑ Increase',
      dirDown: '↓ Decrease',
      dirOk: '✓ Optimal',
      noiseQuiet: 'Quiet',
      noiseModerate: 'Moderate',
      noiseNoisy: 'Noisy',
      tooltips: {
        gain: 'GAIN: Controls input preamp sensitivity. Keep high enough for clear signal without red clipping.',
        bass: 'BASS / LOW: Adjusts low frequencies (80–250 Hz). Cut to remove mic rumble or muddiness.',
        mid: 'MID: Shapes vocal presence & clarity (400 Hz–3 kHz). Crucial for speech & singing.',
        treble: 'TREBLE / HIGH: Controls brightness & air (4–12 kHz). Boost for crispness, cut to reduce harshness.',
        pan: 'PAN: Balances channel signal between Left and Right main outputs.',
        eff: 'EFF: Controls how much channel signal is sent to the built-in Echo/Delay processor.',
        fader: 'CHANNEL FADER: Sets overall channel volume sent to the Main Mix.',
        mainL: 'MAIN MASTER L: Overall Left Main Output level.',
        mainR: 'MAIN MASTER R: Overall Right Main Output level.',
        effL: 'EFFECT MASTER L: Overall Left Effect return level.',
        effR: 'EFFECT MASTER R: Overall Right Effect return level.',
        feedback: 'FEEDBACK: Controls number of delay/echo repeats.',
        delayTime: 'DELAY TIME: Sets time gap between echo repeats.',
        headphone: 'HEADPHONE VOL: Controls monitoring volume for headphones.'
      }
    },
    ml: {
      subtitle: 'സ്മാർട്ട് ഓഡിയോ മിക്സിംഗ് അസിസ്റ്റന്റ്',
      tabConsole: 'കൺസോൾ',
      tabSmart: 'സ്മാർട്ട് AI',
      tabLibrary: 'ലൈബ്രറി',
      saveTitle: 'സെറ്റപ്പ് സേവ് ചെയ്യുക',
      saveSub: 'നിലവിലെ 8-ചാനൽ & മാസ്റ്റർ സെറ്റിംഗുകൾ സൂക്ഷിക്കുക.',
      historyTitle: 'സെറ്റപ്പ് ഹിസ്റ്ററി',
      historySub: 'മുമ്പ് ഉപയോഗിച്ച പ്രീസെറ്റുകളും നിർദ്ദേശങ്ങളും.',
      modeLive: 'ലൈവ് അനാലിസിസ്',
      modeSmart: 'സ്മാർട്ട് സെറ്റപ്പ്',
      modeManual: 'മാനുവൽ മോഡ്',
      historyBtn: 'ഹിസ്റ്ററി',
      saveBtn: 'സേവ്',
      pdfBtn: 'PDF എക്സ്പോർട്ട്',
      resetBtn: 'റീസെറ്റ്',
      installBtn: 'ഇൻസ്റ്റാൾ',
      startListening: 'ശബ്ദം കേൾക്കുക',
      stopListening: 'നിർത്തുക',
      micIdle: 'മൈക്ക് തയ്യാർ',
      micActive: 'ലൈവ് അനാലിസിസ്',
      micSampling: 'സാമ്പിൾ എടുക്കുന്നു...',
      micDenied: 'മൈക്ക് അനുമതിയില്ല',
      targetChannel: 'ചാനൽ',
      audioProfile: 'പ്രൊഫൈൽ',
      profAuto: 'ഓട്ടോ ഡിറ്റക്ട്',
      profSpeech: 'പ്രസംഗം (Speech)',
      profAnnouncement: 'അനൗൺസ്മെന്റ്',
      profSinging: 'ഗാനം (Singing)',
      profNasheed: 'നഷീദ് (Nasheed)',
      profMusic: 'സംഗീതം (Music)',
      profOutdoor: 'ഔട്ട്ഡോർ ഇവന്റ്',
      waveformLabel: 'ലൈവ് വേവ്‌ഫോം',
      spectrumLabel: 'ഫ്രീക്വൻസി സ്പെക്ട്രം',
      inputLevel: 'ഇൻപുട്ട് ലെവൽ',
      peakDetect: 'പീക്ക് ക്ലിപ്പ്',
      noiseAssess: 'നോയ്സ് ഫ്ലോർ',
      freqBalance: 'ലോ / മിഡ് / ഹൈ',
      recTitle: 'സ്മാർട്ട് നിർദ്ദേശങ്ങൾ',
      recWaiting: 'ശബ്ദം വിശകലനം ചെയ്യാൻ മൈക്ക് ഓൺ ചെയ്യുക.',
      applyRec: 'നിർദ്ദേശങ്ങൾ പ്രയോഗിക്കുക',
      colParam: 'നിയന്ത്രണം',
      colCurrent: 'നിലവിലെ',
      colRec: 'നിർദ്ദേശിച്ച',
      colDir: 'മാറ്റം',
      colReason: 'വിശകലന കാരണം',
      presetsLabel: 'പ്രീസെറ്റുകൾ:',
      savedLabel: 'സേവ് ചെയ്തവ:',
      physicalDisclaimer:
        'ശ്രദ്ധിക്കുക: ഈ അസിസ്റ്റന്റ് ശബ്ദം വിശകലനം ചെയ്ത് നോബ് പൊസിഷനുകൾ കാണിക്കുക മാത്രമാണ് ചെയ്യുന്നത്. യഥാർത്ഥ Stranger SM800E മിക്സർ കൈകൊണ്ട് പ്രവർത്തിപ്പിക്കണം.',
      dirUp: '↑ കൂട്ടുക',
      dirDown: '↓ കുറയ്ക്കുക',
      dirOk: '✓ കൃത്യം',
      noiseQuiet: 'ശാന്തം',
      noiseModerate: 'മിതം',
      noiseNoisy: 'ശബ്ദായമാനം',
      tooltips: {
        gain: 'GAIN: മൈക്ക് ഇൻപുട്ട് സെൻസിറ്റിവിറ്റി നിയന്ത്രിക്കുന്നു. ക്ലിപ്പിംഗ് ഇല്ലാതെ വ്യക്തമായ സിഗ്നൽ ഉറപ്പാക്കുക.',
        bass: 'BASS / LOW: താഴ്ന്ന ഫ്രീക്വൻസി (80–250 Hz) നിയന്ത്രിക്കുന്നു. മൈക്ക് മുഴക്കം കുറയ്ക്കാൻ ഇത് കുറയ്ക്കാം.',
        mid: 'MID: ശബ്ദത്തിന്റെ വ്യക്തതയും പ്രസൻസും നൽകുന്നു. പ്രസംഗത്തിനും പാട്ടിനും പ്രധാനമാണ്.',
        treble: 'TREBLE / HIGH: ശബ്ദത്തിന്റെ തെളിച്ചം നിയന്ത്രിക്കുന്നു.',
        pan: 'PAN: ഇടത്, വലത് സ്പീക്കറുകളിലേക്ക് ശബ്ദം ബാലൻസ് ചെയ്യുന്നു.',
        eff: 'EFF: ഈ ചാനലിൽ നിന്നുള്ള എക്കോ/ഡിലേ എഫക്റ്റ് അളവ് നിയന്ത്രിക്കുന്നു.',
        fader: 'CHANNEL FADER: മെയിൻ മിക്സിലേക്കുള്ള ചാനലിന്റെ ശബ്ദം നിയന്ത്രിക്കുന്നു.',
        mainL: 'MAIN MASTER L: ഇടത് മെയിൻ ഔട്ട്പുട്ട് ലെവൽ.',
        mainR: 'MAIN MASTER R: വലത് മെയിൻ ഔട്ട്പുട്ട് ലെവൽ.',
        effL: 'EFFECT MASTER L: ഇടത് എഫക്റ്റ് ഔട്ട്പുട്ട് ലെവൽ.',
        effR: 'EFFECT MASTER R: വലത് എഫക്റ്റ് ഔട്ട്പുട്ട് ലെവൽ.',
        feedback: 'FEEDBACK: എക്കോ എത്ര തവണ ആവർത്തിക്കണം എന്ന് നിയന്ത്രിക്കുന്നു.',
        delayTime: 'DELAY TIME: എക്കോ ആവർത്തനങ്ങൾ തമ്മിലുള്ള സമയം.',
        headphone: 'HEADPHONE VOL: ഹെഡ്‌ഫോൺ മോണിറ്ററിംഗ് ശബ്ദം.'
      }
    }
  };

  // ---------------- Default State & Presets ----------------
  const DEFAULT_CHANNEL = () => ({
    gain: 5.0,
    bass: 5.0,
    mid: 5.0,
    treble: 5.0,
    pan: 5.0, // 5.0 = Center (0..10 scale -> -5..+5)
    eff: 1.5,
    fader: 6.5
  });

  const DEFAULT_MASTER = () => ({
    mainL: 7.0,
    mainR: 7.0,
    effL: 4.5,
    effR: 4.5,
    feedback: 3.0,
    delayTime: 4.0,
    headphone: 5.5
  });

  const PRESETS = {
    speech: {
      channel: { gain: 6.5, bass: 3.5, mid: 6.5, treble: 5.8, pan: 5.0, eff: 1.0, fader: 7.5 },
      master: { effL: 2.5, effR: 2.5, feedback: 1.5, delayTime: 2.5 }
    },
    announcement: {
      channel: { gain: 7.0, bass: 3.0, mid: 7.2, treble: 6.5, pan: 5.0, eff: 1.5, fader: 8.0 },
      master: { effL: 3.0, effR: 3.0, feedback: 2.0, delayTime: 3.0 }
    },
    singing: {
      channel: { gain: 6.0, bass: 4.5, mid: 6.0, treble: 6.2, pan: 5.0, eff: 4.8, fader: 7.5 },
      master: { effL: 6.0, effR: 6.0, feedback: 4.2, delayTime: 4.8 }
    },
    nasheed: {
      channel: { gain: 6.2, bass: 4.2, mid: 6.4, treble: 6.0, pan: 5.0, eff: 6.0, fader: 7.8 },
      master: { effL: 6.8, effR: 6.8, feedback: 5.0, delayTime: 5.5 }
    },
    music: {
      channel: { gain: 5.5, bass: 6.2, mid: 5.0, treble: 6.0, pan: 5.0, eff: 2.5, fader: 7.2 },
      master: { effL: 4.0, effR: 4.0, feedback: 2.8, delayTime: 3.5 }
    },
    outdoor: {
      channel: { gain: 6.8, bass: 3.2, mid: 7.0, treble: 6.8, pan: 5.0, eff: 1.2, fader: 8.5 },
      master: { mainL: 8.2, mainR: 8.2, effL: 2.5, effR: 2.5, feedback: 1.8, delayTime: 2.8 }
    }
  };

  const state = {
    lang: 'en',
    mode: 'live', // 'live' | 'smart' | 'manual'
    profile: 'auto',
    selectedChannel: 1,
    channels: {},
    master: DEFAULT_MASTER(),
    recommendations: null,
    isListening: false,
    smartSampling: false
  };

  for (let i = 1; i <= 8; i++) {
    state.channels[i] = DEFAULT_CHANNEL();
  }

  // Control registry for programmatic animation
  const controlRegistry = {
    channels: {}, // channels[ch][param] = { setValue(val, animate) }
    master: {}    // master[param] = { setValue(val, animate) }
  };

  // ---------------- DOM References ----------------
  const tooltipEl = document.getElementById('knob-tooltip');
  const channelsContainer = document.getElementById('channels-container');
  const masterKnobsContainer = document.getElementById('master-knobs-container');
  const recTableBody = document.getElementById('rec-table-body');
  const recSummaryEl = document.getElementById('rec-summary');
  const btnApplyRec = document.getElementById('btn-apply-rec');
  const btnListen = document.getElementById('btn-listen');
  const listenLabel = document.getElementById('listen-label');
  const micStatusLed = document.getElementById('mic-status-led');
  const micStatusText = document.getElementById('mic-status-text');
  const targetChannelSelect = document.getElementById('target-channel-select');
  const profileSelect = document.getElementById('profile-select');
  const waveformCanvas = document.getElementById('waveform-canvas');
  const spectrumCanvas = document.getElementById('spectrum-canvas');
  const rmsReadout = document.getElementById('rms-readout');
  const centroidReadout = document.getElementById('centroid-readout');
  const peakReadout = document.getElementById('peak-readout');
  const inputMeterBar = document.getElementById('input-meter-bar');
  const clipIndicator = document.getElementById('clip-indicator');
  const noiseReadout = document.getElementById('noise-readout');
  const bandLowEl = document.getElementById('band-low');
  const bandMidEl = document.getElementById('band-mid');
  const bandHighEl = document.getElementById('band-high');

  // ---------------- Tooltip Helpers ----------------
  function showTooltip(target, key) {
    const text = I18N[state.lang].tooltips[key] || '';
    if (!text) return;
    tooltipEl.textContent = text;
    tooltipEl.classList.add('visible');
    const rect = target.getBoundingClientRect();
    const left = Math.min(window.innerWidth - 255, Math.max(10, rect.left + rect.width / 2 - 110));
    const top = Math.max(10, rect.top - 54);
    tooltipEl.style.left = `${left}px`;
    tooltipEl.style.top = `${top}px`;
  }

  function hideTooltip() {
    tooltipEl.classList.remove('visible');
  }

  // ---------------- Reusable 3D Rotary Knob ----------------
  function createRotaryKnob({
    label,
    color = 'red',
    min = 0,
    max = 10,
    step = 0.1,
    defaultValue = 5,
    initialValue = 5,
    isPan = false,
    tooltipKey = '',
    spanTwo = false,
    onChange
  }) {
    const unit = document.createElement('div');
    unit.className = `knob-unit${spanTwo ? ' span-two' : ''}`;
    unit.dataset.color = color;

    const lbl = document.createElement('span');
    lbl.className = 'knob-label';
    lbl.textContent = label;

    const wrapper = document.createElement('div');
    wrapper.className = 'knob-wrapper';
    wrapper.tabIndex = 0;

    // SVG Dial Markings & Active Arc
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 64 64');
    svg.classList.add('knob-svg');

    // Draw 11 tick marks from -135 deg to +135 deg
    for (let i = 0; i <= 10; i++) {
      const angleDeg = -135 + i * 27;
      const rad = ((angleDeg - 90) * Math.PI) / 180;
      const r1 = 25;
      const r2 = i % 5 === 0 ? 29.5 : 28;
      const x1 = 32 + r1 * Math.cos(rad);
      const y1 = 32 + r1 * Math.sin(rad);
      const x2 = 32 + r2 * Math.cos(rad);
      const y2 = 32 + r2 * Math.sin(rad);

      const tick = document.createElementNS(svgNS, 'line');
      tick.setAttribute('x1', x1.toFixed(2));
      tick.setAttribute('y1', y1.toFixed(2));
      tick.setAttribute('x2', x2.toFixed(2));
      tick.setAttribute('y2', y2.toFixed(2));
      tick.setAttribute('stroke', i % 5 === 0 ? '#94a3b8' : '#475569');
      tick.setAttribute('stroke-width', i % 5 === 0 ? '1.4' : '1');
      svg.appendChild(tick);
    }

    const body = document.createElement('div');
    body.className = 'knob-body';

    const cap = document.createElement('div');
    cap.className = 'knob-cap';

    const indicator = document.createElement('div');
    indicator.className = 'knob-indicator';

    cap.appendChild(indicator);
    body.appendChild(cap);
    wrapper.appendChild(svg);
    wrapper.appendChild(body);

    const minmax = document.createElement('div');
    minmax.className = 'knob-minmax';
    minmax.innerHTML = isPan ? '<span>L</span><span>R</span>' : `<span>${min}</span><span>${max}</span>`;

    const valBox = document.createElement('div');
    valBox.className = 'knob-value';

    unit.appendChild(lbl);
    unit.appendChild(wrapper);
    unit.appendChild(minmax);
    unit.appendChild(valBox);

    let currentValue = initialValue;

    function formatDisplay(v) {
      if (isPan) {
        const diff = v - 5;
        if (Math.abs(diff) < 0.25) return 'C';
        return diff < 0 ? `L${Math.abs(diff).toFixed(1)}` : `R${diff.toFixed(1)}`;
      }
      return v.toFixed(1);
    }

    function render(animate = false) {
      const ratio = (currentValue - min) / (max - min);
      const deg = -135 + ratio * 270;
      if (animate) {
        body.classList.add('animating');
      } else {
        body.classList.remove('animating');
      }
      body.style.setProperty('--knob-angle', `${deg.toFixed(1)}deg`);
      valBox.textContent = formatDisplay(currentValue);
    }

    function setValue(val, animate = false, triggerCallback = false) {
      const clamped = Math.min(max, Math.max(min, Math.round(val / step) * step));
      currentValue = Number(clamped.toFixed(2));
      render(animate);
      if (triggerCallback && onChange) onChange(currentValue);
    }

    // Drag (Mouse & Touch)
    let startY = 0;
    let startVal = 0;
    let dragging = false;

    function onStart(clientY) {
      dragging = true;
      startY = clientY;
      startVal = currentValue;
      body.classList.remove('animating');
    }

    function onMove(clientY) {
      if (!dragging) return;
      const deltaY = startY - clientY;
      const range = max - min;
      const next = startVal + (deltaY / 130) * range;
      setValue(next, false, true);
    }

    function onEnd() {
      dragging = false;
    }

    wrapper.addEventListener('mousedown', (e) => {
      e.preventDefault();
      onStart(e.clientY);
      const moveHandler = (ev) => onMove(ev.clientY);
      const upHandler = () => {
        onEnd();
        window.removeEventListener('mousemove', moveHandler);
        window.removeEventListener('mouseup', upHandler);
      };
      window.addEventListener('mousemove', moveHandler);
      window.addEventListener('mouseup', upHandler);
    });

    wrapper.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        e.preventDefault();
        onStart(e.touches[0].clientY);
      }
    }, { passive: false });

    wrapper.addEventListener('touchmove', (e) => {
      if (dragging && e.touches.length > 0) {
        e.preventDefault();
        onMove(e.touches[0].clientY);
      }
    }, { passive: false });

    wrapper.addEventListener('touchend', onEnd);

    // Mouse wheel
    wrapper.addEventListener('wheel', (e) => {
      e.preventDefault();
      const dir = e.deltaY < 0 ? 1 : -1;
      setValue(currentValue + dir * 0.3, false, true);
    }, { passive: false });

    // Double-click reset
    wrapper.addEventListener('dblclick', () => {
      setValue(defaultValue, true, true);
    });

    // Tooltip
    if (tooltipKey) {
      wrapper.addEventListener('mouseenter', () => showTooltip(wrapper, tooltipKey));
      wrapper.addEventListener('mouseleave', hideTooltip);
    }

    render(false);
    return {
      el: unit,
      setValue: (v, animate = true) => setValue(v, animate, false),
      getValue: () => currentValue
    };
  }

  // ---------------- Reusable Vertical Fader ----------------
  function createVerticalFader({
    label = 'FADER',
    min = 0,
    max = 10,
    defaultValue = 6.5,
    initialValue = 6.5,
    tooltipKey = 'fader',
    onChange
  }) {
    const unit = document.createElement('div');
    unit.className = 'fader-unit';

    const lbl = document.createElement('span');
    lbl.className = 'fader-label';
    lbl.textContent = label;

    const stage = document.createElement('div');
    stage.className = 'fader-stage';

    const scale = document.createElement('div');
    scale.className = 'fader-scale';
    scale.innerHTML = '<span>10</span><span>7</span><span>5</span><span>3</span><span>0</span>';

    const track = document.createElement('div');
    track.className = 'fader-track';

    const glow = document.createElement('div');
    glow.className = 'fader-active-glow';

    const handle = document.createElement('div');
    handle.className = 'fader-handle';

    track.appendChild(glow);
    track.appendChild(handle);
    stage.appendChild(scale);
    stage.appendChild(track);

    const valBox = document.createElement('div');
    valBox.className = 'fader-value';

    unit.appendChild(lbl);
    unit.appendChild(stage);
    unit.appendChild(valBox);

    let currentValue = initialValue;

    function render(animate = false) {
      const pct = ((currentValue - min) / (max - min)) * 100;
      if (animate) {
        handle.classList.add('animating');
        glow.classList.add('animating');
      } else {
        handle.classList.remove('animating');
        glow.classList.remove('animating');
      }
      handle.style.bottom = `${pct.toFixed(1)}%`;
      glow.style.height = `${pct.toFixed(1)}%`;
      valBox.textContent = currentValue.toFixed(1);
    }

    function setValue(val, animate = false, triggerCallback = false) {
      const clamped = Math.min(max, Math.max(min, Math.round(val * 10) / 10));
      currentValue = Number(clamped.toFixed(1));
      render(animate);
      if (triggerCallback && onChange) onChange(currentValue);
    }

    function updateFromClientY(clientY) {
      const rect = track.getBoundingClientRect();
      const rel = 1 - (clientY - rect.top) / rect.height;
      setValue(min + rel * (max - min), false, true);
    }

    let dragging = false;

    stage.addEventListener('mousedown', (e) => {
      e.preventDefault();
      dragging = true;
      updateFromClientY(e.clientY);
      const moveHandler = (ev) => {
        if (dragging) updateFromClientY(ev.clientY);
      };
      const upHandler = () => {
        dragging = false;
        window.removeEventListener('mousemove', moveHandler);
        window.removeEventListener('mouseup', upHandler);
      };
      window.addEventListener('mousemove', moveHandler);
      window.addEventListener('mouseup', upHandler);
    });

    stage.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        e.preventDefault();
        dragging = true;
        updateFromClientY(e.touches[0].clientY);
      }
    }, { passive: false });

    stage.addEventListener('touchmove', (e) => {
      if (dragging && e.touches.length > 0) {
        e.preventDefault();
        updateFromClientY(e.touches[0].clientY);
      }
    }, { passive: false });

    stage.addEventListener('touchend', () => { dragging = false; });

    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      const dir = e.deltaY < 0 ? 1 : -1;
      setValue(currentValue + dir * 0.3, false, true);
    }, { passive: false });

    stage.addEventListener('dblclick', () => {
      setValue(defaultValue, true, true);
    });

    stage.addEventListener('mouseenter', () => showTooltip(stage, tooltipKey));
    stage.addEventListener('mouseleave', hideTooltip);

    render(false);
    return {
      el: unit,
      setValue: (v, animate = true) => setValue(v, animate, false),
      getValue: () => currentValue
    };
  }

  // ---------------- Build Mixer Console ----------------
  function buildMixer() {
    channelsContainer.innerHTML = '';
    for (let ch = 1; ch <= 8; ch++) {
      const strip = document.createElement('div');
      strip.className = `channel-strip${ch === state.selectedChannel ? ' selected-channel' : ''}`;
      strip.dataset.channel = ch;

      const header = document.createElement('div');
      header.className = 'channel-header';
      header.innerHTML = `<span class="ch-num">CH ${ch}</span><span class="ch-target-dot"></span>`;
      header.addEventListener('click', () => selectChannel(ch));
      strip.appendChild(header);

      controlRegistry.channels[ch] = {};
      const chState = state.channels[ch];

      const knobSpecs = [
        { key: 'gain', label: 'GAIN', color: 'red', def: 5.0, tooltip: 'gain' },
        { key: 'bass', label: 'BASS / LOW', color: 'green', def: 5.0, tooltip: 'bass' },
        { key: 'mid', label: 'MID', color: 'green', def: 5.0, tooltip: 'mid' },
        { key: 'treble', label: 'TREBLE / HIGH', color: 'green', def: 5.0, tooltip: 'treble' },
        { key: 'pan', label: 'PAN', color: 'black', def: 5.0, isPan: true, tooltip: 'pan' },
        { key: 'eff', label: 'EFF', color: 'blue', def: 1.5, tooltip: 'eff' }
      ];

      knobSpecs.forEach((spec) => {
        const knob = createRotaryKnob({
          label: spec.label,
          color: spec.color,
          defaultValue: spec.def,
          initialValue: chState[spec.key],
          isPan: !!spec.isPan,
          tooltipKey: spec.tooltip,
          onChange: (val) => {
            state.channels[ch][spec.key] = val;
            if (ch === state.selectedChannel && state.recommendations) {
              renderRecommendationsTable();
            }
          }
        });
        controlRegistry.channels[ch][spec.key] = knob;
        strip.appendChild(knob.el);
      });

      const fader = createVerticalFader({
        label: 'FADER',
        defaultValue: 6.5,
        initialValue: chState.fader,
        tooltipKey: 'fader',
        onChange: (val) => {
          state.channels[ch].fader = val;
          if (ch === state.selectedChannel && state.recommendations) {
            renderRecommendationsTable();
          }
        }
      });
      controlRegistry.channels[ch].fader = fader;
      strip.appendChild(fader.el);

      channelsContainer.appendChild(strip);
    }

    // Build Master Knobs
    masterKnobsContainer.innerHTML = '';
    const masterSpecs = [
      { key: 'mainL', label: 'MAIN MASTER L', color: 'red', def: 7.0, tooltip: 'mainL' },
      { key: 'mainR', label: 'MAIN MASTER R', color: 'red', def: 7.0, tooltip: 'mainR' },
      { key: 'effL', label: 'EFFECT MASTER L', color: 'blue', def: 4.5, tooltip: 'effL' },
      { key: 'effR', label: 'EFFECT MASTER R', color: 'blue', def: 4.5, tooltip: 'effR' },
      { key: 'feedback', label: 'FEEDBACK', color: 'blue', def: 3.0, tooltip: 'feedback' },
      { key: 'delayTime', label: 'DELAY TIME', color: 'blue', def: 4.0, tooltip: 'delayTime' },
      { key: 'headphone', label: 'HEADPHONE VOL', color: 'yellow', def: 5.5, tooltip: 'headphone', spanTwo: true }
    ];

    masterSpecs.forEach((spec) => {
      const knob = createRotaryKnob({
        label: spec.label,
        color: spec.color,
        defaultValue: spec.def,
        initialValue: state.master[spec.key],
        tooltipKey: spec.tooltip,
        spanTwo: !!spec.spanTwo,
        onChange: (val) => {
          state.master[spec.key] = val;
        }
      });
      controlRegistry.master[spec.key] = knob;
      masterKnobsContainer.appendChild(knob.el);
    });

    // Build Master Output LEDs (10 segments per channel)
    ['vu-left', 'vu-right'].forEach((id) => {
      const col = document.getElementById(id);
      col.innerHTML = '';
      for (let i = 0; i < 10; i++) {
        const led = document.createElement('div');
        led.className = 'vu-led';
        col.appendChild(led);
      }
    });
  }

  function selectChannel(ch) {
    state.selectedChannel = Number(ch);
    targetChannelSelect.value = String(ch);
    document.querySelectorAll('.channel-strip').forEach((strip) => {
      strip.classList.toggle('selected-channel', Number(strip.dataset.channel) === state.selectedChannel);
    });
    document.querySelectorAll('.m-ch-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.jump === String(state.selectedChannel));
    });
    if (state.recommendations) {
      renderRecommendationsTable();
    }
  }

  // ---------------- Web Audio API & DSP Analysis ----------------
  let audioCtx = null;
  let analyser = null;
  let micStream = null;
  let rafId = null;
  let timeData = null;
  let freqData = null;
  let noiseFloorDb = -65;
  let lastRecUpdate = 0;
  let smartBuffer = [];

  async function startListening() {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioCtx.createMediaStreamSource(micStream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);

      timeData = new Float32Array(analyser.fftSize);
      freqData = new Uint8Array(analyser.frequencyBinCount);
      noiseFloorDb = -60;
      state.isListening = true;

      if (state.mode === 'smart') {
        state.smartSampling = true;
        smartBuffer = [];
        micStatusText.textContent = I18N[state.lang].micSampling;
        setTimeout(() => {
          if (state.isListening && state.smartSampling) {
            finalizeSmartSample();
          }
        }, 3000);
      } else {
        micStatusText.textContent = I18N[state.lang].micActive;
      }

      btnListen.classList.add('listening');
      listenLabel.textContent = I18N[state.lang].stopListening;
      const playIcon = document.getElementById('listen-play-icon');
      if (playIcon) playIcon.innerHTML = '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>';
      micStatusLed.classList.add('active');
      document.getElementById('tab-live-dot').classList.add('on');

      renderAudioLoop();
    } catch (err) {
      console.error('Microphone error:', err);
      micStatusText.textContent = I18N[state.lang].micDenied;
    }
  }

  function stopListening() {
    state.isListening = false;
    state.smartSampling = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (audioCtx) {
      audioCtx.close();
      audioCtx = null;
    }
    btnListen.classList.remove('listening');
    listenLabel.textContent = I18N[state.lang].startListening;
    const playIcon = document.getElementById('listen-play-icon');
    if (playIcon) playIcon.innerHTML = '<path d="M7 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none"/>';
    micStatusLed.classList.remove('active');
    document.getElementById('tab-live-dot').classList.remove('on');
    micStatusText.textContent = I18N[state.lang].micIdle;
    updateVuMeters(0, 0);
  }

  function renderAudioLoop() {
    if (!state.isListening || !analyser) return;

    analyser.getFloatTimeDomainData(timeData);
    analyser.getByteFrequencyData(freqData);

    // 1. Compute RMS & Peak
    let sumSq = 0;
    let peakAmp = 0;
    for (let i = 0; i < timeData.length; i++) {
      const s = timeData[i];
      sumSq += s * s;
      const abs = Math.abs(s);
      if (abs > peakAmp) peakAmp = abs;
    }
    const rms = Math.sqrt(sumSq / timeData.length);
    const rmsDb = rms > 1e-6 ? 20 * Math.log10(rms) : -96;
    const peakDb = peakAmp > 1e-6 ? 20 * Math.log10(peakAmp) : -96;

    // Noise floor estimation (slowly tracks quietest moments)
    if (rmsDb > -90) {
      if (rmsDb < noiseFloorDb) {
        noiseFloorDb = noiseFloorDb * 0.85 + rmsDb * 0.15;
      } else {
        noiseFloorDb = noiseFloorDb * 0.997 + rmsDb * 0.003;
      }
    }

    // 2. Frequency Band Energies & Spectral Centroid
    const sampleRate = audioCtx.sampleRate;
    const binHz = sampleRate / analyser.fftSize;
    let lowSum = 0, lowCount = 0;
    let midSum = 0, midCount = 0;
    let highSum = 0, highCount = 0;
    let weightedFreqSum = 0, magSum = 0;

    for (let i = 1; i < freqData.length; i++) {
      const freq = i * binHz;
      const mag = freqData[i] / 255;
      weightedFreqSum += freq * mag;
      magSum += mag;

      if (freq >= 20 && freq < 250) {
        lowSum += mag; lowCount++;
      } else if (freq >= 250 && freq < 4000) {
        midSum += mag; midCount++;
      } else if (freq >= 4000 && freq <= 16000) {
        highSum += mag; highCount++;
      }
    }

    const lowAvg = lowCount ? lowSum / lowCount : 0;
    const midAvg = midCount ? midSum / midCount : 0;
    const highAvg = highCount ? highSum / highCount : 0;
    const totalBand = lowAvg + midAvg + highAvg + 1e-6;
    const lowRatio = lowAvg / totalBand;
    const midRatio = midAvg / totalBand;
    const highRatio = highAvg / totalBand;
    const centroidHz = magSum > 0.01 ? weightedFreqSum / magSum : 0;

    // 3. Update Telemetry UI
    rmsReadout.textContent = `${rmsDb > -90 ? rmsDb.toFixed(1) : '-∞'} dBFS`;
    peakReadout.textContent = `PEAK: ${peakDb > -90 ? peakDb.toFixed(1) : '-∞'} dB`;
    centroidReadout.textContent = `${Math.round(centroidHz)} Hz`;

    const meterPct = Math.min(100, Math.max(0, ((rmsDb + 60) / 60) * 100));
    inputMeterBar.style.width = `${meterPct.toFixed(1)}%`;

    const isClipping = peakDb >= -1.5;
    clipIndicator.textContent = isClipping ? 'CLIP!' : 'OK';
    clipIndicator.classList.toggle('clipping', isClipping);

    const t = I18N[state.lang];
    const noiseLabel =
      noiseFloorDb < -52 ? t.noiseQuiet : noiseFloorDb < -38 ? t.noiseModerate : t.noiseNoisy;
    noiseReadout.textContent = `${noiseFloorDb.toFixed(0)} dB (${noiseLabel})`;

    bandLowEl.style.height = `${Math.max(4, Math.min(20, lowRatio * 42))}px`;
    bandMidEl.style.height = `${Math.max(4, Math.min(20, midRatio * 42))}px`;
    bandHighEl.style.height = `${Math.max(4, Math.min(20, highRatio * 42))}px`;

    // Master VU meters scaled by Master L/R knobs
    const levelNorm = Math.min(1, Math.max(0, (rmsDb + 55) / 50));
    updateVuMeters(
      levelNorm * (state.master.mainL / 10),
      levelNorm * (state.master.mainR / 10)
    );

    // 4. Draw Canvases
    drawWaveform(timeData);
    drawSpectrum(freqData);

    // 5. Smart Sampling or Live Analysis
    const metrics = { rmsDb, peakDb, noiseFloorDb, lowRatio, midRatio, highRatio, centroidHz, isClipping };

    if (state.smartSampling) {
      smartBuffer.push(metrics);
    } else if (state.mode === 'live') {
      const now = performance.now();
      if (now - lastRecUpdate > 420 && rmsDb > -75) {
        lastRecUpdate = now;
        state.recommendations = computeRecommendationsFromAudio(metrics);
        renderRecommendationsTable();
      }
    }

    rafId = requestAnimationFrame(renderAudioLoop);
  }

  function finalizeSmartSample() {
    state.smartSampling = false;
    micStatusText.textContent = I18N[state.lang].micActive;
    if (smartBuffer.length === 0) return;

    const avg = smartBuffer.reduce(
      (acc, m) => {
        acc.rmsDb += m.rmsDb;
        acc.peakDb = Math.max(acc.peakDb, m.peakDb);
        acc.noiseFloorDb += m.noiseFloorDb;
        acc.lowRatio += m.lowRatio;
        acc.midRatio += m.midRatio;
        acc.highRatio += m.highRatio;
        acc.centroidHz += m.centroidHz;
        acc.isClipping = acc.isClipping || m.isClipping;
        return acc;
      },
      { rmsDb: 0, peakDb: -96, noiseFloorDb: 0, lowRatio: 0, midRatio: 0, highRatio: 0, centroidHz: 0, isClipping: false }
    );
    const n = smartBuffer.length;
    avg.rmsDb /= n;
    avg.noiseFloorDb /= n;
    avg.lowRatio /= n;
    avg.midRatio /= n;
    avg.highRatio /= n;
    avg.centroidHz /= n;

    state.recommendations = computeRecommendationsFromAudio(avg);
    renderRecommendationsTable();
  }

  function updateVuMeters(leftNorm, rightNorm) {
    const updateCol = (id, norm) => {
      const leds = document.getElementById(id).children;
      const litCount = Math.round(norm * leds.length);
      for (let i = 0; i < leds.length; i++) {
        leds[i].className = 'vu-led';
        if (i < litCount) {
          if (i >= 8) leds[i].classList.add('on-red');
          else if (i >= 6) leds[i].classList.add('on-amber');
          else leds[i].classList.add('on-green');
        }
      }
    };
    updateCol('vu-left', leftNorm);
    updateCol('vu-right', rightNorm);
  }

  // ---------------- Canvas Visualizations ----------------
  function drawWaveform(data) {
    const ctx = waveformCanvas.getContext('2d');
    const w = waveformCanvas.width;
    const h = waveformCanvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    const slice = w / data.length;
    for (let i = 0; i < data.length; i += 2) {
      const y = (0.5 + data[i] * 0.45) * h;
      if (i === 0) ctx.moveTo(0, y);
      else ctx.lineTo(i * slice, y);
    }
    ctx.stroke();
  }

  function drawSpectrum(data) {
    const ctx = spectrumCanvas.getContext('2d');
    const w = spectrumCanvas.width;
    const h = spectrumCanvas.height;
    ctx.clearRect(0, 0, w, h);

    const bars = 48;
    const step = Math.floor(data.length / 2 / bars);
    const barW = w / bars - 1.5;

    for (let i = 0; i < bars; i++) {
      let sum = 0;
      for (let j = 0; j < step; j++) sum += data[i * step + j];
      const avg = sum / step / 255;
      const barH = Math.max(2, avg * (h - 6));
      const hue = 195 - avg * 140;
      ctx.fillStyle = `hsl(${hue}, 85%, 55%)`;
      ctx.fillRect(i * (barW + 1.5), h - barH, barW, barH);
    }
  }

  // ---------------- DSP Recommendation Engine ----------------
  function clamp10(v) {
    return Number(Math.min(10, Math.max(0, v)).toFixed(1));
  }

  function computeRecommendationsFromAudio(m) {
    const isMl = state.lang === 'ml';

    // Determine content type from spectrum if Auto Detect
    let detected = state.profile;
    if (detected === 'auto') {
      if (m.lowRatio > 0.44 && m.highRatio > 0.18) detected = 'music';
      else if (m.centroidHz > 1400 && m.midRatio > 0.46) detected = 'singing';
      else if (m.noiseFloorDb > -42) detected = 'announcement';
      else detected = 'speech';
    }

    // 1. GAIN from RMS & Peak Clipping
    const targetRms = -18;
    let gainRec = 5.5 + (targetRms - m.rmsDb) * 0.12;
    if (m.isClipping || m.peakDb > -2) gainRec -= 1.8;
    gainRec = clamp10(gainRec);

    // 2. BASS / LOW from lowRatio & noiseFloor
    let bassRec = 5.0 - (m.lowRatio - 0.34) * 8.5;
    if (detected === 'speech' || detected === 'announcement' || detected === 'outdoor') {
      bassRec = Math.min(bassRec, 4.2);
    }
    if (m.noiseFloorDb > -40) bassRec -= 0.7;
    bassRec = clamp10(bassRec);

    // 3. MID from midRatio & content type
    let midRec = 5.2 + (0.45 - m.midRatio) * 7.0;
    if (detected === 'speech' || detected === 'announcement') midRec += 0.8;
    midRec = clamp10(midRec);

    // 4. TREBLE / HIGH from highRatio & centroid
    let trebleRec = 5.2 + (0.22 - m.highRatio) * 7.5;
    if (m.centroidHz > 3200) trebleRec -= 0.6;
    trebleRec = clamp10(trebleRec);

    // 5. PAN (center for mono speech/vocals)
    const panRec = 5.0;

    // 6. EFF based on content & ambient noise
    let effRec = 1.5;
    if (detected === 'singing') effRec = 4.6;
    else if (detected === 'nasheed') effRec = 5.8;
    else if (detected === 'music') effRec = 2.4;
    else if (detected === 'speech' || detected === 'announcement') effRec = 1.0;
    if (m.noiseFloorDb > -40) effRec = Math.max(0.5, effRec - 1.0);
    effRec = clamp10(effRec);

    // 7. FADER based on headroom & noise
    let faderRec = 7.2 + (m.rmsDb < -28 ? 0.8 : m.rmsDb > -12 ? -0.8 : 0);
    if (detected === 'announcement' || detected === 'outdoor') faderRec += 0.6;
    faderRec = clamp10(faderRec);

    const reasons = {
      gain: isMl
        ? `ഇൻപുട്ട് ${m.rmsDb.toFixed(0)} dBFS, പീക്ക് ${m.peakDb.toFixed(0)} dB അടിസ്ഥാനമാക്കി`
        : `Based on ${m.rmsDb.toFixed(0)} dBFS RMS & ${m.peakDb.toFixed(0)} dB peak`,
      bass: isMl
        ? `ലോ ബാൻഡ് ${(m.lowRatio * 100).toFixed(0)}% (മൈക്ക് മുഴക്കം നിയന്ത്രണം)`
        : `Low-band energy ${(m.lowRatio * 100).toFixed(0)}% (${m.lowRatio > 0.38 ? 'reduce rumble' : 'balanced'})`,
      mid: isMl
        ? `മിഡ് ബാൻഡ് ${(m.midRatio * 100).toFixed(0)}% (ശബ്ദ വ്യക്തതയ്ക്ക്)`
        : `Mid-band ${(m.midRatio * 100).toFixed(0)}% for ${detected} clarity`,
      treble: isMl
        ? `ഹൈ ബാൻഡ് ${(m.highRatio * 100).toFixed(0)}%, സെൻട്രോയിഡ് ${Math.round(m.centroidHz)} Hz`
        : `High-band ${(m.highRatio * 100).toFixed(0)}% at ${Math.round(m.centroidHz)} Hz centroid`,
      pan: isMl ? 'കൃത്യമായ ബാലൻസിനായി സെന്റർ' : 'Centered for balanced L/R projection',
      eff: isMl
        ? `${detected} ശൈലിക്കും നോയ്സ് ഫ്ലോറിനും (${m.noiseFloorDb.toFixed(0)} dB) അനുയോജ്യം`
        : `Tailored for ${detected} with ${m.noiseFloorDb.toFixed(0)} dB noise floor`,
      fader: isMl ? 'മെയിൻ മിക്സ് ഹെഡ്‌റൂമിനായി ക്രമീകരിച്ചു' : 'Balanced for clean main mix headroom'
    };

    return {
      detected,
      values: { gain: gainRec, bass: bassRec, mid: midRec, treble: trebleRec, pan: panRec, eff: effRec, fader: faderRec },
      reasons
    };
  }

  function renderRecommendationsTable() {
    if (!state.recommendations) return;
    const ch = state.selectedChannel;
    const cur = state.channels[ch];
    const rec = state.recommendations;
    const t = I18N[state.lang];

    btnApplyRec.disabled = false;
    recSummaryEl.textContent =
      state.lang === 'ml'
        ? `CH ${ch} • കണ്ടെത്തിയ ശൈലി: ${rec.detected.toUpperCase()}`
        : `Target: CH ${ch} • Profile: ${rec.detected.toUpperCase()}`;

    const rows = [
      { key: 'gain', label: 'GAIN' },
      { key: 'bass', label: 'BASS' },
      { key: 'mid', label: 'MID' },
      { key: 'treble', label: 'TREBLE' },
      { key: 'pan', label: 'PAN', isPan: true },
      { key: 'eff', label: 'EFF' },
      { key: 'fader', label: 'FADER' }
    ];

    recTableBody.innerHTML = rows
      .map((r) => {
        const cVal = cur[r.key];
        const sVal = rec.values[r.key];
        const diff = sVal - cVal;
        let dirClass = 'dir-ok';
        let dirText = t.dirOk;
        if (diff > 0.25) {
          dirClass = 'dir-up';
          dirText = t.dirUp;
        } else if (diff < -0.25) {
          dirClass = 'dir-down';
          dirText = t.dirDown;
        }

        const fmt = (v) => (r.isPan ? (Math.abs(v - 5) < 0.25 ? 'C' : v < 5 ? `L${(5 - v).toFixed(1)}` : `R${(v - 5).toFixed(1)}`) : v.toFixed(1));

        return `
          <tr>
            <td><strong>${r.label}</strong></td>
            <td class="mono-val">${fmt(cVal)}</td>
            <td class="mono-val">${fmt(sVal)}</td>
            <td class="${dirClass}">${dirText}</td>
            <td>${rec.reasons[r.key]}</td>
          </tr>
        `;
      })
      .join('');
  }

  function applyRecommendations() {
    if (!state.recommendations) return;
    const ch = state.selectedChannel;
    const vals = state.recommendations.values;
    switchTab('console');
    setTimeout(() => {
      Object.keys(vals).forEach((k) => {
        state.channels[ch][k] = vals[k];
        controlRegistry.channels[ch][k].setValue(vals[k], true);
      });
      renderRecommendationsTable();
      addHistoryEntry(`Smart Setup (CH ${ch} - ${state.recommendations.detected})`);
    }, 80);
  }

  // ---------------- Presets, Reset, Save, History & PDF ----------------
  function applyPreset(name) {
    const p = PRESETS[name];
    if (!p) return;
    const ch = state.selectedChannel;
    Object.entries(p.channel).forEach(([k, v]) => {
      state.channels[ch][k] = v;
      controlRegistry.channels[ch][k].setValue(v, true);
    });
    Object.entries(p.master).forEach(([k, v]) => {
      state.master[k] = v;
      if (controlRegistry.master[k]) controlRegistry.master[k].setValue(v, true);
    });
    document.querySelectorAll('.preset-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === name);
    });
    if (state.recommendations) renderRecommendationsTable();
    addHistoryEntry(`Preset: ${name.toUpperCase()} (CH ${ch})`);
  }

  function resetMixer() {
    for (let ch = 1; ch <= 8; ch++) {
      const def = DEFAULT_CHANNEL();
      state.channels[ch] = def;
      Object.entries(def).forEach(([k, v]) => controlRegistry.channels[ch][k].setValue(v, true));
    }
    const defM = DEFAULT_MASTER();
    state.master = defM;
    Object.entries(defM).forEach(([k, v]) => controlRegistry.master[k].setValue(v, true));
    document.querySelectorAll('.preset-chip').forEach((b) => b.classList.remove('active'));
    if (state.recommendations) renderRecommendationsTable();
    addHistoryEntry('Reset Mixer');
  }

  function getStored(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '[]');
    } catch {
      return [];
    }
  }

  function setStored(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function addHistoryEntry(label) {
    const hist = getStored('sm800e_history');
    hist.unshift({
      id: Date.now(),
      label,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      snapshot: JSON.parse(JSON.stringify({ channels: state.channels, master: state.master }))
    });
    setStored('sm800e_history', hist.slice(0, 15));
    renderHistoryList();
  }

  function restoreSnapshot(snap) {
    for (let ch = 1; ch <= 8; ch++) {
      if (!snap.channels[ch]) continue;
      state.channels[ch] = { ...snap.channels[ch] };
      Object.entries(state.channels[ch]).forEach(([k, v]) => {
        controlRegistry.channels[ch][k].setValue(v, true);
      });
    }
    state.master = { ...snap.master };
    Object.entries(state.master).forEach(([k, v]) => {
      if (controlRegistry.master[k]) controlRegistry.master[k].setValue(v, true);
    });
    switchTab('console');
  }

  function renderSavedList() {
    const list = getStored('sm800e_saved');
    const container = document.getElementById('saved-list');
    if (!container) return;
    container.innerHTML = '';
    if (list.length === 0) {
      container.innerHTML = `<p class="panel-sub">${state.lang === 'ml' ? 'സേവ് ചെയ്ത സെറ്റപ്പുകൾ ഇല്ല.' : 'No saved setups yet.'}</p>`;
      return;
    }
    list.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'history-item';
      row.innerHTML = `<div class="history-meta"><strong>${item.name}</strong><span>${item.time || ''}</span></div>`;
      const btn = document.createElement('button');
      btn.className = 'sp-pill-btn green-outline';
      btn.textContent = state.lang === 'ml' ? 'ലോഡ്' : 'Load';
      btn.addEventListener('click', () => restoreSnapshot(item.snapshot));
      row.appendChild(btn);
      container.appendChild(row);
    });
  }

  function renderHistoryList() {
    const hist = getStored('sm800e_history');
    const container = document.getElementById('history-list');
    if (!container) return;
    container.innerHTML = '';
    if (hist.length === 0) {
      container.innerHTML = `<p class="panel-sub">${state.lang === 'ml' ? 'ഹിസ്റ്ററി ഒന്നും ലഭ്യമല്ല.' : 'No history recorded yet.'}</p>`;
      return;
    }
    hist.forEach((h) => {
      const item = document.createElement('div');
      item.className = 'history-item';
      item.innerHTML = `<div class="history-meta"><strong>${h.label}</strong><span>${h.time}</span></div>`;
      const btn = document.createElement('button');
      btn.className = 'sp-pill-btn green-outline';
      btn.textContent = state.lang === 'ml' ? 'ലോഡ്' : 'Restore';
      btn.addEventListener('click', () => restoreSnapshot(h.snapshot));
      item.appendChild(btn);
      container.appendChild(item);
    });
  }

  function switchTab(tabName) {
    document.querySelectorAll('.main-tab').forEach((t) => {
      const active = t.dataset.tab === tabName;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.tab-pane').forEach((pane) => {
      pane.classList.toggle('active', pane.id === `pane-${tabName}`);
    });
  }

  function exportPdfReport() {
    const report = document.getElementById('print-report');
    const now = new Date().toLocaleString();
    let chRows = '';
    for (let ch = 1; ch <= 8; ch++) {
      const c = state.channels[ch];
      const panTxt = Math.abs(c.pan - 5) < 0.25 ? 'C' : c.pan < 5 ? `L${(5 - c.pan).toFixed(1)}` : `R${(c.pan - 5).toFixed(1)}`;
      chRows += `<tr>
        <td><strong>CH ${ch}</strong></td>
        <td>${c.gain.toFixed(1)}</td>
        <td>${c.bass.toFixed(1)}</td>
        <td>${c.mid.toFixed(1)}</td>
        <td>${c.treble.toFixed(1)}</td>
        <td>${panTxt}</td>
        <td>${c.eff.toFixed(1)}</td>
        <td><strong>${c.fader.toFixed(1)}</strong></td>
      </tr>`;
    }

    const m = state.master;
    report.innerHTML = `
      <h1>Stranger SM800E — Studio Setup Recall Sheet</h1>
      <p>Generated: ${now} | Note: Adjust physical SM800E mixer knobs & faders manually to match these values.</p>
      <table>
        <thead>
          <tr><th>Channel</th><th>GAIN</th><th>BASS</th><th>MID</th><th>TREBLE</th><th>PAN</th><th>EFF</th><th>FADER</th></tr>
        </thead>
        <tbody>${chRows}</tbody>
      </table>
      <table>
        <thead>
          <tr><th>MAIN L</th><th>MAIN R</th><th>EFF L</th><th>EFF R</th><th>FEEDBACK</th><th>DELAY TIME</th><th>HEADPHONE</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>${m.mainL.toFixed(1)}</td><td>${m.mainR.toFixed(1)}</td>
            <td>${m.effL.toFixed(1)}</td><td>${m.effR.toFixed(1)}</td>
            <td>${m.feedback.toFixed(1)}</td><td>${m.delayTime.toFixed(1)}</td>
            <td>${m.headphone.toFixed(1)}</td>
          </tr>
        </tbody>
      </table>
    `;
    window.print();
  }

  // ---------------- Language & Mode Switching ----------------
  function applyLanguage() {
    const t = I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key]) el.textContent = t[key];
    });
    listenLabel.textContent = state.isListening ? t.stopListening : t.startListening;
    if (!state.isListening) micStatusText.textContent = t.micIdle;
    if (state.recommendations) renderRecommendationsTable();
  }

  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    if (mode === 'smart' && state.isListening) {
      state.smartSampling = true;
      smartBuffer = [];
      micStatusText.textContent = I18N[state.lang].micSampling;
      setTimeout(() => {
        if (state.isListening && state.smartSampling) finalizeSmartSample();
      }, 3000);
    }
  }

  // ---------------- Event Bindings ----------------
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  btnListen.addEventListener('click', () => {
    if (state.isListening) stopListening();
    else startListening();
  });

  targetChannelSelect.addEventListener('change', (e) => selectChannel(e.target.value));
  profileSelect.addEventListener('change', (e) => { state.profile = e.target.value; });
  btnApplyRec.addEventListener('click', applyRecommendations);

  document.querySelectorAll('.preset-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab('console');
      applyPreset(btn.dataset.preset);
    });
  });

  document.getElementById('btn-save-inline').addEventListener('click', () => {
    const input = document.getElementById('save-name-input');
    const name = input.value.trim() || `Setup ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    const list = getStored('sm800e_saved');
    list.unshift({
      id: Date.now(),
      name,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      snapshot: JSON.parse(JSON.stringify({ channels: state.channels, master: state.master }))
    });
    setStored('sm800e_saved', list.slice(0, 12));
    input.value = '';
    renderSavedList();
  });

  document.getElementById('btn-pdf').addEventListener('click', exportPdfReport);
  document.getElementById('btn-reset').addEventListener('click', resetMixer);

  document.getElementById('btn-fullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  // 3-Tab Navigation
  document.querySelectorAll('.main-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Mobile Quick Channel Jump
  document.querySelectorAll('.m-ch-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.jump;
      const surface = document.getElementById('mixer-surface');
      if (target === 'master') {
        document.querySelectorAll('.m-ch-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        const masterEl = document.getElementById('master-section');
        if (masterEl && surface) {
          surface.scrollTo({ left: masterEl.offsetLeft - 12, behavior: 'smooth' });
        }
      } else {
        selectChannel(target);
        const strip = document.querySelector(`.channel-strip[data-channel="${target}"]`);
        if (strip && surface) {
          surface.scrollTo({ left: strip.offsetLeft - 12, behavior: 'smooth' });
        }
      }
    });
  });

  // ---------------- PWA Offline & Install ----------------
  let deferredPrompt = null;
  const btnInstall = document.getElementById('btn-install');

  if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (btnInstall) btnInstall.classList.remove('installed');
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    if (btnInstall) {
      btnInstall.classList.add('installed');
      btnInstall.querySelector('span').textContent = state.lang === 'ml' ? 'ഇൻസ്റ്റാൾ ചെയ്തു' : 'Installed';
    }
  });

  if (btnInstall) {
    btnInstall.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') deferredPrompt = null;
      } else {
        const msg =
          state.lang === 'ml'
            ? 'ഓഫ്‌ലൈൻ ആപ്പായി സേവ് ചെയ്യാൻ: ബ്രൗസർ മെനുവിൽ നിന്ന് "Add to Home Screen" അല്ലെങ്കിൽ "Install App" തിരഞ്ഞെടുക്കുക (HTTPS / localhost ആവശ്യമാണ്).'
            : 'To install as an offline app: open your browser menu and tap "Install App" or "Add to Home Screen" (requires HTTPS or localhost).';
        alert(msg);
      }
    });
  }

  // ---------------- Studio Passcode Lock (PIN: 340) ----------------
  const STUDIO_PIN = '340';
  const lockScreen = document.getElementById('lock-screen');
  const lockCard = document.getElementById('lock-card');
  const lockSub = document.getElementById('lock-sub');
  const pinDots = document.querySelectorAll('#pin-dots .pin-dot');
  const btnLock = document.getElementById('btn-lock');
  let enteredPin = '';

  function updatePinDots(isError = false) {
    pinDots.forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < enteredPin.length);
      dot.classList.toggle('error', isError);
    });
  }

  function showLockScreen() {
    enteredPin = '';
    updatePinDots(false);
    lockSub.textContent = 'Enter 3-digit passcode to unlock';
    lockSub.classList.remove('error');
    lockScreen.classList.add('active');
    sessionStorage.removeItem('sm800e_unlocked');
  }

  function unlockStudio() {
    lockScreen.classList.remove('active');
    sessionStorage.setItem('sm800e_unlocked', '1');
    enteredPin = '';
    updatePinDots(false);
  }

  function handlePinInput(key) {
    if (!lockScreen.classList.contains('active')) return;
    if (key === 'clear') {
      enteredPin = '';
      updatePinDots(false);
      return;
    }
    if (key === 'back') {
      enteredPin = enteredPin.slice(0, -1);
      updatePinDots(false);
      return;
    }
    if (!/^\d$/.test(key) || enteredPin.length >= 3) return;

    enteredPin += key;
    updatePinDots(false);

    if (enteredPin.length === 3) {
      if (enteredPin === STUDIO_PIN) {
        setTimeout(unlockStudio, 140);
      } else {
        updatePinDots(true);
        lockCard.classList.add('shake');
        lockSub.textContent = 'Incorrect passcode. Try again.';
        lockSub.classList.add('error');
        setTimeout(() => {
          lockCard.classList.remove('shake');
          enteredPin = '';
          updatePinDots(false);
        }, 420);
      }
    }
  }

  document.querySelectorAll('#pin-keypad .pin-key').forEach((btn) => {
    btn.addEventListener('click', () => handlePinInput(btn.dataset.key));
  });

  window.addEventListener('keydown', (e) => {
    if (!lockScreen.classList.contains('active')) return;
    if (/^\d$/.test(e.key)) handlePinInput(e.key);
    else if (e.key === 'Backspace') handlePinInput('back');
    else if (e.key === 'Escape') handlePinInput('clear');
  });

  if (btnLock) {
    btnLock.addEventListener('click', showLockScreen);
  }

  if (sessionStorage.getItem('sm800e_unlocked') === '1') {
    lockScreen.classList.remove('active');
  } else {
    showLockScreen();
  }

  // ---------------- Initialize ----------------
  buildMixer();
  renderSavedList();
  renderHistoryList();
  applyLanguage();
})();
