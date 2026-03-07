import { sections } from './songs.js';

const audio = document.getElementById('audio-element');
const playerArea = document.getElementById('player-area');
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');
const btnPlay = document.getElementById('btn-play');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const iconPlay = document.getElementById('icon-play');
const iconPause = document.getElementById('icon-pause');
const progressBar = document.getElementById('progress-bar');
const timeCurrent = document.getElementById('time-current');
const timeTotal = document.getElementById('time-total');
const volumeBar = document.getElementById('volume-bar');
const sectionsContainer = document.getElementById('sections-container');

let currentSongId = null;
let allPlayableSongs = [];

function init() {
  allPlayableSongs = sections.flatMap(s => s.songs.filter(song => !song.pending));
  renderSections();
  setupAudioEvents();
  setupControls();
  audio.volume = volumeBar.value / 100;
}

function renderSections() {
  sectionsContainer.innerHTML = sections.map(section => `
    <div class="section" data-section="${section.id}">
      <div class="section-header">
        <span class="section-title">${section.title}</span>
        <span class="section-title-ar">${section.titleAr}</span>
        <span class="section-desc">${section.description}</span>
      </div>
      <ul class="song-list">
        ${section.songs.map(song => renderSongItem(song)).join('')}
      </ul>
    </div>
  `).join('');

  sectionsContainer.querySelectorAll('.song-item:not(.pending)').forEach(el => {
    el.addEventListener('click', () => playSong(el.dataset.songId));
  });
}

function renderSongItem(song) {
  const pendingClass = song.pending ? 'pending' : '';
  const activeClass = song.id === currentSongId ? 'active' : '';
  const originBadge = song.origin ? `<span class="song-origin">${song.origin}</span>` : '';
  const pendingBadge = song.pending ? '<span class="badge-pending">Coming soon</span>' : '';

  const playIcon = song.id === currentSongId
    ? `<div class="eq-bars ${audio.paused ? 'paused' : ''}"><span class="bar"></span><span class="bar"></span><span class="bar"></span><span class="bar"></span></div>`
    : `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;

  return `
    <li class="song-item ${pendingClass} ${activeClass}" data-song-id="${song.id}">
      <div class="song-play-icon">${playIcon}</div>
      <div class="song-info">
        <div class="song-title">${song.title}</div>
        <div class="song-title-latin">${song.titleLatin}</div>
      </div>
      <div class="song-meta">
        <span class="song-artist">${song.artist} <span style="opacity:0.6;font-size:0.75rem">(${song.artistLatin})</span></span>
        <span class="song-year">${song.year}</span>
        ${originBadge}
        ${pendingBadge}
      </div>
    </li>
  `;
}

function findSong(songId) {
  for (const section of sections) {
    const song = section.songs.find(s => s.id === songId);
    if (song) return song;
  }
  return null;
}

function playSong(songId) {
  const song = findSong(songId);
  if (!song || song.pending) return;

  if (currentSongId === songId) {
    togglePlayPause();
    return;
  }

  currentSongId = songId;
  audio.src = song.audioUrl;
  audio.play().catch(() => {});

  playerTitle.textContent = `${song.title} — ${song.titleLatin}`;
  playerArtist.textContent = `${song.artist} (${song.artistLatin})`;
  playerArea.classList.remove('hidden');

  updatePlayPauseUI(true);
  renderSections();
}

function togglePlayPause() {
  if (!currentSongId) return;
  if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
}

function updatePlayPauseUI(playing) {
  iconPlay.classList.toggle('hidden', playing);
  iconPause.classList.toggle('hidden', !playing);
}

function formatTime(sec) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function setupAudioEvents() {
  audio.addEventListener('play', () => {
    updatePlayPauseUI(true);
    updateEqBars(false);
  });

  audio.addEventListener('pause', () => {
    updatePlayPauseUI(false);
    updateEqBars(true);
  });

  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      const pct = (audio.currentTime / audio.duration) * 100;
      progressBar.value = pct;
      timeCurrent.textContent = formatTime(audio.currentTime);
    }
  });

  audio.addEventListener('loadedmetadata', () => {
    timeTotal.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('ended', () => {
    playNext();
  });
}

function updateEqBars(paused) {
  const bars = document.querySelector('.song-item.active .eq-bars');
  if (bars) {
    bars.classList.toggle('paused', paused);
  }
}

function setupControls() {
  btnPlay.addEventListener('click', togglePlayPause);

  btnNext.addEventListener('click', playNext);
  btnPrev.addEventListener('click', playPrev);

  progressBar.addEventListener('input', () => {
    if (audio.duration) {
      audio.currentTime = (progressBar.value / 100) * audio.duration;
    }
  });

  volumeBar.addEventListener('input', () => {
    audio.volume = volumeBar.value / 100;
  });
}

function playNext() {
  if (!allPlayableSongs.length) return;
  const idx = allPlayableSongs.findIndex(s => s.id === currentSongId);
  const next = allPlayableSongs[(idx + 1) % allPlayableSongs.length];
  playSong(next.id);
}

function playPrev() {
  if (!allPlayableSongs.length) return;
  const idx = allPlayableSongs.findIndex(s => s.id === currentSongId);
  const prev = allPlayableSongs[(idx - 1 + allPlayableSongs.length) % allPlayableSongs.length];
  playSong(prev.id);
}

init();
