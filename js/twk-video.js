/* Video TWK dengan catatan yang mengikuti posisi pemutaran. */
(() => {
  'use strict';

  const lessons = {
    'twk-pancasila-lengkap': {
      title: 'Awal sidang BPUPKI',
      video: 'videos/bpupki-1945.mp4',
      poster: 'videos/bpupki-1945.webp',
      cues: [
        { at: 0, title: 'Kenapa 28 dan 29 Mei sering tertukar?', text: 'Satu tanggal untuk upacara pembukaan, satunya untuk hari pertama pembahasan.' },
        { at: 7.45, title: '28 Mei 1945 · Upacara pembukaan', text: 'Pada tanggal ini, BPUPKI mengadakan upacara pembukaan. Persidangan untuk membahas dasar negara dimulai keesokan harinya.' },
        { at: 17.9, title: '29 Mei 1945 · Sidang pertama dimulai', text: 'Masa sidang pertama berlangsung dari 29 Mei sampai 1 Juni 1945. Salah satu pembahasan utamanya adalah dasar negara untuk Indonesia merdeka.' },
        { at: 28.65, title: '1 Juni 1945 · Gagasan Pancasila', text: 'Dalam pidatonya di sidang tersebut, Soekarno memperkenalkan Pancasila sebagai usulan dasar negara.' },
        { at: 36.2, title: 'Cara cepat mengingat', text: '28 Mei untuk pembukaan, 29 Mei untuk mulai sidang, dan 1 Juni untuk gagasan Pancasila.' },
      ],
      more: [
        'BPUPKI adalah singkatan dari Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia. Sumber arsip BPIP dan ANRI menggunakan singkatan BPUPK.',
        'Untuk menjawab soal tanggal, cari kata kerjanya. “Upacara pembukaan” mengarah ke 28 Mei. “Hari pertama masa sidang” mengarah ke 29 Mei. “Pancasila diperkenalkan” mengarah ke 1 Juni.',
      ],
      source: 'https://bpip.go.id/public/buku/naskah-sumber-arsip-dasar-negara-i/',
    },
  };

  const escape = value => String(value ?? '').replace(/[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function activeCue(cues, time) {
    return Math.max(0, cues.findLastIndex(cue => cue.at <= time));
  }

  function mount(root, clip, options = {}) {
    const assetUrl = options.assetUrl || (path => path);
    const { title, video, poster, cues, more, source } = clip;
    root.innerHTML = `
      <section class="twk-video-lesson" aria-labelledby="twk-video-title">
        <h2 id="twk-video-title">${escape(title)}</h2>
        <video controls playsinline preload="metadata" width="768" height="432"
            poster="${escape(assetUrl(poster))}" aria-label="Video ${escape(title)}">
          <source src="${escape(assetUrl(video))}" type="video/mp4">
          <a href="${escape(assetUrl(video))}">Buka video MP4</a>
        </video>
        <div class="twk-video-notes" aria-live="polite">
          <h3 data-video-heading></h3>
          <p data-video-text></p>
        </div>
        <div class="twk-video-chapters" aria-label="Bagian video">
          ${cues.slice(1, 4).map((cue, i) => `<button type="button" data-video-cue="${i + 1}">${escape(cue.title.split(' · ')[0])}</button>`).join('')}
        </div>
        <details class="twk-video-more">
          <summary>Penjelasan lebih lengkap</summary>
          ${more.map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}
          <a href="${escape(source)}" target="_blank" rel="noopener">Sumber arsip BPIP dan ANRI</a>
        </details>
        <div class="twk-video-actions">
          ${options.onFinish ? '<button type="button" class="twk-finish" data-video-finish>Ke latihan topik ini</button>' : ''}
          ${options.onNextTopic ? `<button type="button" class="twk-next-topic" data-video-next>${escape(options.nextLabel)}</button>` : ''}
        </div>
      </section>`;
    const media = root.querySelector('video');
    const name = root.querySelector('[data-video-heading]');
    const note = root.querySelector('[data-video-text]');
    const chapterButtons = [...root.querySelectorAll('[data-video-cue]')];
    let current = -1, savedSecond = -1;

    function update(remember = true) {
      const index = activeCue(cues, media.currentTime);
      if (current !== index) {
        current = index;
        name.textContent = cues[index].title;
        note.textContent = cues[index].text;
        chapterButtons.forEach(button => {
          if (Number(button.dataset.videoCue) === index) button.setAttribute('aria-current', 'true');
          else button.removeAttribute('aria-current');
        });
      }
      const second = Math.floor(media.currentTime);
      if (remember && second !== savedSecond && (media.paused || second % 4 === 0)) {
        savedSecond = second;
        options.onProgress?.(media.currentTime);
      }
    }
    function restore() {
      const time = options.position;
      if (Number.isFinite(time) && time > 0 && time < media.duration) media.currentTime = time;
      update(false);
    }
    function click(event) {
      const chapter = event.target.closest('[data-video-cue]');
      if (chapter) {
        media.currentTime = cues[Number(chapter.dataset.videoCue)].at;
        update();
      } else if (event.target.closest('[data-video-finish]')) options.onFinish?.();
      else if (event.target.closest('[data-video-next]')) options.onNextTopic?.();
    }

    media.addEventListener('loadedmetadata', restore, { once: true });
    media.addEventListener('timeupdate', update);
    media.addEventListener('pause', update);
    root.addEventListener('click', click);
    if (media.readyState >= 1) restore();
    else update(false);
    return () => {
      media.removeEventListener('loadedmetadata', restore);
      media.removeEventListener('timeupdate', update);
      media.removeEventListener('pause', update);
      root.removeEventListener('click', click);
      if (media.readyState >= 1) options.onProgress?.(media.currentTime);
      media.pause();
    };
  }

  window.TwkVideo = { lessons, mount, activeCue };
})();
