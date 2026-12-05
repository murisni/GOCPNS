/* Pemutar narasi TWK. Data adegan bisa dimainkan di GOCPNS dan contoh mandiri. */
(() => {
  'use strict';

  const text = value => String(value ?? '').replace(/[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeScene = (scene, length) => Number.isInteger(scene) ? Math.max(0, Math.min(scene, length - 1)) : 0;

  function story(kind) {
    if (kind === 'musyawarah') return `<div class="twk-story twk-meeting" aria-hidden="true">
      <i class="twk-person"></i><i class="twk-person"></i><i class="twk-person"></i><span class="twk-agreed">✓</span>
    </div>`;
    if (kind === 'bantuan') return `<div class="twk-story twk-aid" aria-hidden="true">
      <span class="twk-basket"><i></i><i></i></span><span class="twk-basket"><i></i></span>
    </div>`;
    return '';
  }

  function view(scenes, index, assetUrl) {
    const [style, heading, caption, narration, cards] = scenes[index];
    return `
      <section class="twk-stage" aria-labelledby="twk-scene-title">
        <h2 id="twk-scene-title">${text(heading)}</h2>
        <div class="twk-beats" data-style="${text(style)}" data-count="${cards.length}">
          ${cards.map(([title, description, marker, image, illustration], i) => `
            <div class="twk-beat" style="--beat:${i}">
              <span class="twk-beat-mark" aria-hidden="true">${image
                ? `<img src="${text(assetUrl('img/' + image))}" alt="">` : text(marker)}</span>
              <span class="twk-beat-copy"><b>${text(title)}</b><span>${text(description)}</span></span>
              ${story(illustration)}
            </div>`).join('')}
        </div>
        <p class="twk-caption">${text(caption)}</p>
      </section>
      <details class="twk-transcript"><summary>Baca narasi</summary><p>${text(narration)}</p></details>`;
  }

  function mount(root, scenes, options = {}) {
    const assetUrl = options.assetUrl || (path => path);
    const synth = window.speechSynthesis;
    const canSpeak = Boolean(synth && window.SpeechSynthesisUtterance);
    let scene = safeScene(options.scene, scenes.length);
    let playing = false, voice = canSpeak, timer, utterance, generation = 0;

    root.innerHTML = `
      <div class="twk-player-top">
        <img src="${text(assetUrl('icons/icon-192.png?v=93'))}" width="44" height="44" alt="">
        <div class="twk-progress">
          <span data-twk-count aria-live="polite"></span>
          <progress data-twk-progress max="${scenes.length}" aria-label="Progres animasi"></progress>
        </div>
        <button type="button" class="twk-voice" data-twk-action="voice" aria-pressed="${voice}" ${canSpeak ? '' : 'disabled'}>
          Narasi
        </button>
      </div>
      <div data-twk-view></div>
      <div class="twk-controls" aria-label="Kontrol animasi">
        <button type="button" data-twk-action="previous" aria-label="Adegan sebelumnya">‹</button>
        <button type="button" class="twk-play" data-twk-action="play">Putar</button>
        <button type="button" data-twk-action="next" aria-label="Adegan berikutnya">›</button>
      </div>
      <p class="twk-audio-status" data-twk-status role="status">${canSpeak ? '' : 'Narasi suara tidak tersedia di browser ini.'}</p>
      <div data-twk-finish hidden>
        <button type="button" class="twk-finish" data-twk-action="finish">${text(options.finishLabel || 'Ke latihan topik ini')}</button>
        ${options.onNextTopic ? `<button type="button" class="twk-next-topic" data-twk-action="nextTopic">${text(options.nextLabel)}</button>` : ''}
      </div>`;

    const canvas = root.querySelector('[data-twk-view]');
    const count = root.querySelector('[data-twk-count]');
    const progress = root.querySelector('[data-twk-progress]');
    const status = root.querySelector('[data-twk-status]');
    const finish = root.querySelector('[data-twk-finish]');
    const buttons = Object.fromEntries([...root.querySelectorAll('[data-twk-action]')].map(el => [el.dataset.twkAction, el]));

    function stop() {
      generation++;
      clearTimeout(timer);
      if (utterance) {
        utterance.onend = utterance.onerror = null;
        utterance = null;
        synth.cancel();
      }
      playing = false;
    }
    function render() {
      canvas.innerHTML = view(scenes, scene, assetUrl);
      count.textContent = `Adegan ${scene + 1} dari ${scenes.length}`;
      progress.value = scene + 1;
      buttons.previous.disabled = scene === 0;
      buttons.next.disabled = scene === scenes.length - 1;
      buttons.play.textContent = playing ? 'Jeda' : 'Putar';
      buttons.voice.setAttribute('aria-pressed', String(voice));
      finish.hidden = !options.onFinish || scene !== scenes.length - 1;
    }
    function move(target) {
      const resume = playing;
      stop();
      scene = safeScene(target, scenes.length);
      options.onScene?.(scene);
      if (resume) play();
      else render();
    }
    function play() {
      stop();
      playing = true;
      status.textContent = '';
      render();
      const token = generation, narration = scenes[scene][3];
      const duration = Math.max(5500, narration.trim().split(/\s+/).length * 385);
      const advance = () => {
        if (token !== generation) return;
        if (scene < scenes.length - 1) move(scene + 1);
        else { stop(); buttons.play.textContent = 'Ulangi adegan'; }
      };

      timer = setTimeout(advance, voice ? Math.max(22000, duration * 2) : duration);
      if (!voice) return;
      utterance = new window.SpeechSynthesisUtterance(narration);
      utterance.lang = 'id-ID';
      utterance.rate = .92;
      const indonesian = synth.getVoices().find(item => /^id(?:[-_]|$)/i.test(item.lang));
      if (indonesian) utterance.voice = indonesian;
      const schedule = (ms, message = '') => {
        if (token !== generation) return;
        clearTimeout(timer);
        status.textContent = message;
        timer = setTimeout(advance, ms);
      };
      utterance.onend = () => schedule(550);
      utterance.onerror = () => schedule(duration, 'Suara Indonesia tidak tersedia. Teks narasi bisa dibuka di atas.');
      try { synth.speak(utterance); }
      catch (error) { utterance.onerror(); }
    }
    function handleClick(event) {
      const action = event.target.closest('[data-twk-action]')?.dataset.twkAction;
      if (action === 'play') {
        if (playing) { stop(); buttons.play.textContent = 'Putar adegan'; }
        else play();
      } else if (action === 'previous') move(scene - 1);
      else if (action === 'next') move(scene + 1);
      else if (action === 'voice' && canSpeak) {
        const wasPlaying = playing;
        voice = !voice;
        if (wasPlaying) play();
        else render();
      } else if (action === 'finish' && !finish.hidden) {
        stop();
        options.onFinish();
      } else if (action === 'nextTopic' && !finish.hidden) {
        stop();
        options.onNextTopic();
      }
    }

    root.addEventListener('click', handleClick);
    render();
    return () => {
      stop();
      root.removeEventListener('click', handleClick);
    };
  }

  window.TwkPlayer = { mount, view };
})();
