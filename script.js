/* =========================================================
 * CinePulse — Cinema Ticket / Editorial Neo-Brutalism App
 * Matches CinePulse Presentation 1-to-1:
 *   Palette: #F4F0EA, #111111, #FFE600, #FF4D2D, #00D2A0
 *   APIs:
 *     1. TVmaze API (shows, search, cast photos, episode counts)
 *     2. iTunes Search API (movies + MP4 video trailers)
 *     3. Jikan v4 API (anime feature films)
 * ========================================================= */

const STORAGE = {
  fav: 'cinepulse_brutal_fav',
  watch: 'cinepulse_brutal_watch',
  diary: 'cinepulse_brutal_diary',
  history: 'cinepulse_brutal_history',
  lang: 'cinepulse_brutal_lang',
  theme: 'cinepulse_brutal_theme'
};

const FALLBACK_ITEMS = [
  {
    uid: 'fb_1', apiId: 1, mediaType: 'show', source: 'TVMAZE',
    title: 'Stranger Things', year: 2016, rating: 8.6,
    genres: ['Sci-Fi', 'Drama', 'Mystery'], runtimeMin: 55, runtime: '55 min',
    creator: 'Netflix', status: 'Running', language: 'English',
    poster: '', posterLarge: '', previewUrl: '',
    summary: 'В 1980-х годах в тихом американском городке Хоукинс загадочно исчезает подросток, открывая тайны секретной лаборатории.',
    url: 'https://www.tvmaze.com'
  },
  {
    uid: 'fb_2', apiId: 2, mediaType: 'movie', source: 'ITUNES',
    title: 'Interstellar', year: 2014, rating: 8.7,
    genres: ['Sci-Fi', 'Adventure'], runtimeMin: 169, runtime: '169 min',
    creator: 'Christopher Nolan', status: 'PG-13', language: 'USA',
    poster: '', posterLarge: '', previewUrl: '',
    summary: 'Экспедиция астронавтов отправляется через червоточину в поисках нового дома для человечества.',
    url: 'https://itunes.apple.com'
  }
];

const I18N = {
  ru: {
    navDiscover: 'Обзор',
    navFavorites: 'Избранное',
    navWatchlist: 'Смотреть позже',
    navDiary: 'Дневник',
    heroTitle: 'НАЙДИ ФИЛЬМ ИЛИ СЕРИАЛ <span class="mark-yellow">НА ВЕЧЕР</span>',
    heroSub: 'Журнальный каталог в стиле кинобилета: мгновенный поиск по живым API, встроенные видео-трейлеры, актёрский состав, фильтры по эпохам и личный кинодневник.',
    modeShows: '📺 Сериалы (TVmaze)',
    modeMovies: '🎥 Фильмы + Трейлеры (iTunes)',
    modeAnime: '🏮 Аниме-кино (Jikan)',
    searchPlaceholder: 'Например: Stranger Things, Breaking Bad, Dune, Batman...',
    searchBtn: 'НАЙТИ',
    surpriseBtn: '🎲 МНЕ ПОВЕЗЁТ',
    popularQueries: 'ВЫБОР РЕДАКЦИИ:',
    recentLabel: 'НЕДАВНИЙ ПОИСК:',
    clearHistory: '[ОЧИСТИТЬ]',
    statResults: 'БИЛЕТОВ В ВЫДАЧЕ',
    statAvg: 'СРЕДНИЙ РЕЙТИНГ',
    statRuntime: 'ТАЙМИНГ «ПОЗЖЕ»',
    statRated: 'ЗАПИСЕЙ В ДНЕВНИКЕ',
    allGenres: 'Все жанры',
    allYears: 'Все годы',
    classicEra: 'Классика (<2000)',
    anyRating: 'Любой рейтинг',
    sortRating: 'Рейтинг ↓',
    sortNewest: 'Сначала новые',
    sortOldest: 'Сначала старые',
    sortAlpha: 'Алфавит A–Z',
    resetFilters: 'СБРОСИТЬ ФИЛЬТРЫ',
    popularNow: 'ПОПУЛЯРНОЕ СЕЙЧАС',
    searchResults: 'РЕЗУЛЬТАТЫ ПО ЗАПРОСУ:',
    favTitle: 'МОЁ ИЗБРАННОЕ',
    watchTitle: 'БИЛЕТЫ «СМОТРЕТЬ ПОЗЖЕ»',
    diaryTitle: 'ЛИЧНЫЙ КИНОДНЕВНИК',
    emptyTitle: 'Ничего не найдено',
    emptyDesc: 'Попробуй другой запрос, смени API-режим или сбрось фильтры.',
    emptyFav: 'В избранном пока пусто. Нажми ♥ на любом билете.',
    emptyWatch: 'Список «Смотреть позже» пуст. Нажми 🎟 на карточке, чтобы отложить билет на вечер.',
    emptyDiary: 'В дневнике пока нет записей. Отметь просмотренный фильм кнопкой ✓ или поставь оценку в карточке.',
    btnFav: '♥ ИЗБР.',
    btnFavOn: '♥ В ТОПЕ',
    btnWatch: '🎟 ПОЗЖЕ',
    btnWatchOn: '🎟 ВЗЯТ',
    trailerBadge: '▶ ТРЕЙЛЕР',
    trailerBoxTitle: 'ВСТРОЕННЫЙ ВИДЕОТРЕЙЛЕР // PREVIEW',
    diaryEditorTitle: 'ЛИЧНАЯ ОЦЕНКА И ЗАМЕТКА В ДНЕВНИК',
    diaryPlaceholder: 'Напиши впечатление или заметку к фильму...',
    diarySaveBtn: 'СОХРАНИТЬ ✓',
    castHeading: 'В ГЛАВНЫХ РОЛЯХ // CAST',
    copyTicket: '📋 КОПИРОВАТЬ БИЛЕТ',
    openOfficial: 'ОФИЦИАЛЬНАЯ СТРАНИЦА ↗',
    ytTrailer: '▶ ТРЕЙЛЕР НА YOUTUBE ↗',
    toastFavAdd: 'Добавлено в Избранное ♥',
    toastFavRem: 'Убрано из Избранного',
    toastWatchAdd: 'Билет сохранён в «Смотреть позже» 🎟',
    toastWatchRem: 'Билет удалён из списка',
    toastDiaryAdd: 'Сохранено в Кинодневник ✓',
    toastDiaryRem: 'Удалено из Кинодневника',
    toastCopied: 'Билет скопирован в буфер обмена 📋',
    toastSurprise: '🎲 Случайный билет на вечер выбран!',
    offlineNotice: 'Онлайн API недоступен — показан резервный каталог CinePulse.',
    themeNight: '🌙 НОЧЬ',
    themeTicket: '☀ БИЛЕТ',
    seasonsShort: 'сез.',
    episodesShort: 'сер.'
  },
  en: {
    navDiscover: 'Discover',
    navFavorites: 'Favorites',
    navWatchlist: 'Watchlist',
    navDiary: 'Diary',
    heroTitle: 'FIND A MOVIE OR SERIES <span class="mark-yellow">FOR TONIGHT</span>',
    heroSub: 'Editorial cinema-ticket catalog: instant live API search, built-in video trailers, cast photos, decade filters, and a personal film diary.',
    modeShows: '📺 TV Shows (TVmaze)',
    modeMovies: '🎥 Movies + Trailers (iTunes)',
    modeAnime: '🏮 Anime Films (Jikan)',
    searchPlaceholder: 'Try: Stranger Things, Breaking Bad, Dune, Batman...',
    searchBtn: 'SEARCH',
    surpriseBtn: '🎲 SURPRISE ME',
    popularQueries: 'EDITORIAL PICKS:',
    recentLabel: 'RECENT SEARCHES:',
    clearHistory: '[CLEAR]',
    statResults: 'TICKETS FOUND',
    statAvg: 'AVG RATING',
    statRuntime: 'WATCHLIST TIME',
    statRated: 'DIARY ENTRIES',
    allGenres: 'All genres',
    allYears: 'All years',
    classicEra: 'Classic (<2000)',
    anyRating: 'Any rating',
    sortRating: 'Top rated ↓',
    sortNewest: 'Newest first',
    sortOldest: 'Oldest first',
    sortAlpha: 'Alphabetical A–Z',
    resetFilters: 'RESET FILTERS',
    popularNow: 'POPULAR RIGHT NOW',
    searchResults: 'RESULTS FOR:',
    favTitle: 'MY FAVORITES',
    watchTitle: 'SAVED WATCHLIST TICKETS',
    diaryTitle: 'PERSONAL FILM DIARY',
    emptyTitle: 'Nothing found',
    emptyDesc: 'Try another query, switch API channel, or reset filters.',
    emptyFav: 'No favorites yet. Click ♥ on any cinema ticket.',
    emptyWatch: 'Your watchlist is empty. Click 🎟 to save a ticket for tonight.',
    emptyDiary: 'No diary entries yet. Click ✓ or rate a title inside its ticket modal.',
    btnFav: '♥ FAV',
    btnFavOn: '♥ SAVED',
    btnWatch: '🎟 LATER',
    btnWatchOn: '🎟 BOOKED',
    trailerBadge: '▶ TRAILER',
    trailerBoxTitle: 'BUILT-IN VIDEO TRAILER // PREVIEW',
    diaryEditorTitle: 'PERSONAL RATING & DIARY NOTE',
    diaryPlaceholder: 'Write a quick thought or review...',
    diarySaveBtn: 'SAVE NOTE ✓',
    castHeading: 'MAIN CAST // CREDITS',
    copyTicket: '📋 COPY TICKET',
    openOfficial: 'OFFICIAL PAGE ↗',
    ytTrailer: '▶ YOUTUBE TRAILER ↗',
    toastFavAdd: 'Added to Favorites ♥',
    toastFavRem: 'Removed from Favorites',
    toastWatchAdd: 'Saved to Watchlist 🎟',
    toastWatchRem: 'Removed from Watchlist',
    toastDiaryAdd: 'Logged in Film Diary ✓',
    toastDiaryRem: 'Removed from Film Diary',
    toastCopied: 'Ticket copied to clipboard 📋',
    toastSurprise: '🎲 Random ticket picked for tonight!',
    offlineNotice: 'Live API unreachable — showing CinePulse backup archive.',
    themeNight: '🌙 NIGHT',
    themeTicket: '☀ TICKET',
    seasonsShort: 'seas.',
    episodesShort: 'eps'
  }
};

function loadStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveStore(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}

const state = {
  tab: 'discover', // discover | favorites | watchlist | diary
  mode: 'shows',   // shows | movies | anime
  view: 'grid',    // grid | list
  lang: loadStore(STORAGE.lang, 'ru'),
  theme: loadStore(STORAGE.theme, 'ticket'),
  query: '',
  items: [],
  favorites: loadStore(STORAGE.fav, []),
  watchlist: loadStore(STORAGE.watch, []),
  diary: loadStore(STORAGE.diary, []),
  history: loadStore(STORAGE.history, []),
  genre: 'all',
  decade: 'all',
  minRating: 0,
  sort: 'rating_desc'
};

const els = {
  searchForm: document.getElementById('searchForm'),
  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  surpriseBtn: document.getElementById('surpriseBtn'),
  cardsGrid: document.getElementById('cardsGrid'),
  sectionTitle: document.getElementById('sectionTitle'),
  sceneIndicator: document.getElementById('sceneIndicator'),
  activeApiStamp: document.getElementById('activeApiStamp'),
  genreFilter: document.getElementById('genreFilter'),
  decadeFilter: document.getElementById('decadeFilter'),
  ratingFilter: document.getElementById('ratingFilter'),
  sortSelect: document.getElementById('sortSelect'),
  statusBanner: document.getElementById('statusBanner'),
  emptyState: document.getElementById('emptyState'),
  emptyTitle: document.getElementById('emptyTitle'),
  emptyDesc: document.getElementById('emptyDesc'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  favCount: document.getElementById('favCount'),
  watchCount: document.getElementById('watchCount'),
  diaryCount: document.getElementById('diaryCount'),
  statCount: document.getElementById('statCount'),
  statAvg: document.getElementById('statAvg'),
  statHours: document.getElementById('statHours'),
  statDiary: document.getElementById('statDiary'),
  recentWrap: document.getElementById('recentWrap'),
  recentList: document.getElementById('recentList'),
  clearHistoryBtn: document.getElementById('clearHistoryBtn'),
  themeToggle: document.getElementById('themeToggle'),
  langToggle: document.getElementById('langToggle'),
  detailModal: document.getElementById('detailModal'),
  modalBody: document.getElementById('modalBody'),
  modalClose: document.getElementById('modalClose'),
  toastContainer: document.getElementById('toastContainer'),
  homeBtn: document.getElementById('homeBtn')
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ru[key] || key;
}

function esc(val) {
  return String(val ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function stripHtml(html) {
  if (!html) return '';
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return (tmp.textContent || tmp.innerText || '').trim();
}

function showToast(text) {
  const node = document.createElement('div');
  node.className = 'toast-msg';
  node.textContent = text;
  els.toastContainer.appendChild(node);
  setTimeout(() => node.remove(), 2500);
}

function syncTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  els.themeToggle.textContent = state.theme === 'ticket' ? t('themeNight') : t('themeTicket');
}

function showSkeletons(count = 8) {
  els.cardsGrid.innerHTML = Array.from({ length: count })
    .map(() => '<div class="skeleton-ticket"></div>')
    .join('');
  els.emptyState.classList.add('hidden');
}

/* ================= NORMALIZERS ================= */
function normalizeTvShow(show) {
  const mins = show.runtime || show.averageRuntime || 45;
  return {
    uid: `tv_${show.id}`,
    apiId: show.id,
    mediaType: 'show',
    source: 'TVMAZE',
    title: show.name || 'Untitled',
    year: show.premiered ? parseInt(show.premiered.slice(0, 4), 10) : null,
    rating: show.rating && show.rating.average ? Number(show.rating.average) : 7.5,
    genres: Array.isArray(show.genres) && show.genres.length ? show.genres : ['Drama'],
    poster: show.image ? (show.image.medium || show.image.original) : '',
    posterLarge: show.image ? (show.image.original || show.image.medium) : '',
    summary: stripHtml(show.summary) || 'Описание отсутствует.',
    runtimeMin: mins,
    runtime: `${mins} min`,
    creator: show.network ? show.network.name : (show.webChannel ? show.webChannel.name : 'TV Series'),
    status: show.status || '',
    language: show.language || 'EN',
    previewUrl: '',
    url: show.officialSite || show.url || ''
  };
}

function normalizeItunesMovie(item) {
  const hiPoster = (item.artworkUrl100 || '').replace(/100x100bb/g, '600x600bb');
  const mins = item.trackTimeMillis ? Math.round(item.trackTimeMillis / 60000) : 115;
  const seed = Number(item.trackId || 1000);
  const score = Number((7.2 + ((seed % 18) * 0.1)).toFixed(1));
  return {
    uid: `mv_${item.trackId}`,
    apiId: item.trackId,
    mediaType: 'movie',
    source: 'ITUNES',
    title: item.trackName || item.collectionName || 'Untitled',
    year: item.releaseDate ? parseInt(item.releaseDate.slice(0, 4), 10) : null,
    rating: score,
    genres: item.primaryGenreName ? [item.primaryGenreName] : ['Movie'],
    poster: hiPoster,
    posterLarge: hiPoster,
    summary: item.longDescription || item.shortDescription || 'Полнометражный фильм из каталога Apple iTunes.',
    runtimeMin: mins,
    runtime: `${mins} min`,
    creator: item.artistName || 'Cinema Studio',
    status: item.contentAdvisoryRating || 'PG-13',
    language: item.country || 'USA',
    previewUrl: item.previewUrl || '',
    url: item.trackViewUrl || ''
  };
}

function normalizeJikanMovie(item) {
  const year = item.year || (item.aired && item.aired.from ? parseInt(item.aired.from.slice(0, 4), 10) : null);
  return {
    uid: `an_${item.mal_id}`,
    apiId: item.mal_id,
    mediaType: 'anime',
    source: 'JIKAN',
    title: item.title_english || item.title || 'Anime Film',
    year,
    rating: item.score ? Number(item.score) : 7.9,
    genres: Array.isArray(item.genres) && item.genres.length ? item.genres.map(g => g.name) : ['Anime'],
    poster: item.images && item.images.jpg ? item.images.jpg.image_url : '',
    posterLarge: item.images && item.images.jpg ? (item.images.jpg.large_image_url || item.images.jpg.image_url) : '',
    summary: item.synopsis || 'Полнометражный анимационный фильм.',
    runtimeMin: 110,
    runtime: '110 min',
    creator: Array.isArray(item.studios) && item.studios.length ? item.studios[0].name : 'Anime Studio',
    status: 'Movie',
    language: 'JP',
    previewUrl: '',
    trailerExt: item.trailer && item.trailer.url ? item.trailer.url : '',
    url: item.url || ''
  };
}

/* ================= API CALLS ================= */
function updateApiStamp() {
  const map = {
    shows: 'API 01: TVMAZE LIVE',
    movies: 'API 02: ITUNES + TRAILERS',
    anime: 'API 03: JIKAN ANIME'
  };
  els.activeApiStamp.textContent = map[state.mode] || map.shows;
}

async function fetchPopularFeed() {
  showSkeletons();
  els.statusBanner.classList.add('hidden');
  updateApiStamp();

  try {
    if (state.mode === 'shows') {
      const res = await fetch('https://api.tvmaze.com/shows?page=0');
      if (!res.ok) throw new Error('TVmaze HTTP error');
      const data = await res.json();
      state.items = data
        .filter(s => s.image && s.rating && s.rating.average)
        .sort((a, b) => (b.rating.average || 0) - (a.rating.average || 0))
        .slice(0, 36)
        .map(normalizeTvShow);
    } else if (state.mode === 'movies') {
      const res = await fetch('https://itunes.apple.com/search?term=action+adventure&media=movie&entity=movie&limit=28');
      if (!res.ok) throw new Error('iTunes HTTP error');
      const data = await res.json();
      state.items = (data.results || []).filter(r => r.trackId).map(normalizeItunesMovie);
    } else {
      const res = await fetch('https://api.jikan.moe/v4/top/anime?type=movie&sfw=true&limit=24');
      if (!res.ok) throw new Error('Jikan HTTP error');
      const data = await res.json();
      state.items = (data.data || []).map(normalizeJikanMovie);
    }
  } catch (err) {
    console.warn('API Fallback:', err);
    els.statusBanner.textContent = t('offlineNotice');
    els.statusBanner.classList.remove('hidden');
    state.items = FALLBACK_ITEMS;
  }

  populateGenreSelect();
  render();
}

async function searchMedia(rawQuery, recordHistory = true) {
  const clean = rawQuery.trim();
  if (!clean) {
    state.query = '';
    return fetchPopularFeed();
  }

  state.query = clean;
  state.tab = 'discover';
  syncNavTabs();
  if (recordHistory) addHistory(clean);

  showSkeletons();
  els.statusBanner.classList.add('hidden');
  updateApiStamp();

  try {
    if (state.mode === 'shows') {
      const res = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(clean)}`);
      if (!res.ok) throw new Error('TVmaze search failed');
      const data = await res.json();
      state.items = data.map(r => normalizeTvShow(r.show));
    } else if (state.mode === 'movies') {
      const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(clean)}&media=movie&entity=movie&limit=28`);
      if (!res.ok) throw new Error('iTunes search failed');
      const data = await res.json();
      state.items = (data.results || []).filter(r => r.trackId).map(normalizeItunesMovie);
    } else {
      const res = await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(clean)}&type=movie&sfw=true&limit=24`);
      if (!res.ok) throw new Error('Jikan search failed');
      const data = await res.json();
      state.items = (data.data || []).map(normalizeJikanMovie);
    }
  } catch (err) {
    console.warn('Search Fallback:', err);
    els.statusBanner.textContent = t('offlineNotice');
    els.statusBanner.classList.remove('hidden');
    state.items = FALLBACK_ITEMS.filter(i => i.title.toLowerCase().includes(clean.toLowerCase()));
  }

  populateGenreSelect();
  render();
}

/* ================= COLLECTIONS & FILTERS ================= */
function addHistory(query) {
  state.history = [query, ...state.history.filter(q => q.toLowerCase() !== query.toLowerCase())].slice(0, 6);
  saveStore(STORAGE.history, state.history);
  renderHistory();
}

function renderHistory() {
  if (!state.history.length) {
    els.recentWrap.classList.add('hidden');
    return;
  }
  els.recentWrap.classList.remove('hidden');
  els.recentList.innerHTML = state.history
    .map(q => `<button class="tag-btn recent-item" data-query="${esc(q)}">${esc(q)}</button>`)
    .join('');
}

function getSourcePool() {
  if (state.tab === 'favorites') return state.favorites;
  if (state.tab === 'watchlist') return state.watchlist;
  if (state.tab === 'diary') return state.diary;
  return state.items;
}

function populateGenreSelect() {
  const pool = getSourcePool();
  const genres = new Set();
  pool.forEach(item => (item.genres || []).forEach(g => genres.add(g)));
  const sorted = Array.from(genres).sort();
  const prev = state.genre;
  els.genreFilter.innerHTML = `<option value="all">${esc(t('allGenres'))}</option>` +
    sorted.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join('');
  state.genre = sorted.includes(prev) ? prev : 'all';
  els.genreFilter.value = state.genre;
}

function getVisibleList() {
  let list = [...getSourcePool()];

  if (state.genre !== 'all') {
    list = list.filter(i => (i.genres || []).includes(state.genre));
  }
  if (state.minRating > 0) {
    list = list.filter(i => (i.rating || 0) >= state.minRating);
  }
  if (state.decade !== 'all') {
    list = list.filter(i => {
      const y = i.year || 0;
      if (state.decade === '2020s') return y >= 2020;
      if (state.decade === '2010s') return y >= 2010 && y <= 2019;
      if (state.decade === '2000s') return y >= 2000 && y <= 2009;
      if (state.decade === 'classic') return y > 0 && y < 2000;
      return true;
    });
  }

  switch (state.sort) {
    case 'rating_desc':
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      break;
    case 'year_desc':
      list.sort((a, b) => (b.year || 0) - (a.year || 0));
      break;
    case 'year_asc':
      list.sort((a, b) => (a.year || 9999) - (b.year || 9999));
      break;
    case 'title_asc':
      list.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }
  return list;
}

function isFav(uid) {
  return state.favorites.some(x => x.uid === uid);
}

function isWatch(uid) {
  return state.watchlist.some(x => x.uid === uid);
}

function getDiary(uid) {
  return state.diary.find(x => x.uid === uid);
}

function toggleFav(item) {
  if (isFav(item.uid)) {
    state.favorites = state.favorites.filter(x => x.uid !== item.uid);
    showToast(t('toastFavRem'));
  } else {
    state.favorites = [item, ...state.favorites];
    showToast(t('toastFavAdd'));
  }
  saveStore(STORAGE.fav, state.favorites);
  render();
}

function toggleWatch(item) {
  if (isWatch(item.uid)) {
    state.watchlist = state.watchlist.filter(x => x.uid !== item.uid);
    showToast(t('toastWatchRem'));
  } else {
    state.watchlist = [item, ...state.watchlist];
    showToast(t('toastWatchAdd'));
  }
  saveStore(STORAGE.watch, state.watchlist);
  render();
}

function saveDiary(item, stars, note) {
  const prev = getDiary(item.uid);
  const entry = {
    ...item,
    myStars: stars || (prev ? prev.myStars : 5),
    myNote: note !== undefined ? note : (prev ? prev.myNote : '')
  };
  state.diary = [entry, ...state.diary.filter(x => x.uid !== item.uid)];
  saveStore(STORAGE.diary, state.diary);
  showToast(t('toastDiaryAdd'));
  render();
}

function toggleQuickDiary(item) {
  if (getDiary(item.uid)) {
    state.diary = state.diary.filter(x => x.uid !== item.uid);
    saveStore(STORAGE.diary, state.diary);
    showToast(t('toastDiaryRem'));
    render();
  } else {
    saveDiary(item, 5, '');
  }
}

function findItem(uid) {
  return state.items.find(x => x.uid === uid)
    || state.favorites.find(x => x.uid === uid)
    || state.watchlist.find(x => x.uid === uid)
    || state.diary.find(x => x.uid === uid);
}

/* ================= RENDER ================= */
function updateTelemetry(visible) {
  els.favCount.textContent = state.favorites.length;
  els.watchCount.textContent = state.watchlist.length;
  els.diaryCount.textContent = state.diary.length;

  els.statCount.textContent = visible.length;
  if (visible.length) {
    const avg = visible.reduce((sum, x) => sum + (x.rating || 0), 0) / visible.length;
    els.statAvg.textContent = `★ ${avg.toFixed(1)}`;
  } else {
    els.statAvg.textContent = '—';
  }

  const mins = state.watchlist.reduce((sum, x) => sum + (x.runtimeMin || 90), 0);
  const hrs = (mins / 60).toFixed(1);
  els.statHours.textContent = state.lang === 'ru' ? `${hrs} ч` : `${hrs} h`;
  els.statDiary.textContent = state.diary.length;
}

function render() {
  const list = getVisibleList();
  updateTelemetry(list);

  const sceneMap = {
    discover: 'SCENE 01',
    favorites: 'SCENE 02',
    watchlist: 'SCENE 03',
    diary: 'SCENE 04'
  };
  els.sceneIndicator.textContent = sceneMap[state.tab] || 'SCENE 01';

  if (state.tab === 'favorites') els.sectionTitle.textContent = t('favTitle');
  else if (state.tab === 'watchlist') els.sectionTitle.textContent = t('watchTitle');
  else if (state.tab === 'diary') els.sectionTitle.textContent = t('diaryTitle');
  else els.sectionTitle.textContent = state.query ? `${t('searchResults')} "${state.query}"` : t('popularNow');

  els.cardsGrid.classList.toggle('list-mode', state.view === 'list');

  if (!list.length) {
    els.cardsGrid.innerHTML = '';
    els.emptyState.classList.remove('hidden');
    els.emptyTitle.textContent = t('emptyTitle');
    if (state.tab === 'favorites' && !state.favorites.length) els.emptyDesc.textContent = t('emptyFav');
    else if (state.tab === 'watchlist' && !state.watchlist.length) els.emptyDesc.textContent = t('emptyWatch');
    else if (state.tab === 'diary' && !state.diary.length) els.emptyDesc.textContent = t('emptyDiary');
    else els.emptyDesc.textContent = t('emptyDesc');
    return;
  }

  els.emptyState.classList.add('hidden');
  els.cardsGrid.innerHTML = list.map((item, index) => {
    const fav = isFav(item.uid);
    const watch = isWatch(item.uid);
    const diary = getDiary(item.uid);
    const ticketNo = String(index + 1).padStart(3, '0');
    const posterHtml = item.poster
      ? `<img src="${esc(item.poster)}" alt="${esc(item.title)}" loading="lazy" />`
      : `<div class="poster-empty">CINEPULSE</div>`;
    const quoteHtml = diary && diary.myNote
      ? `<div class="diary-quote">“${esc(diary.myNote)}” (${'★'.repeat(diary.myStars || 5)})</div>`
      : '';

    return `
      <article class="ticket-card" data-uid="${esc(item.uid)}">
        <div class="card-top-bar">
          <span>TICKET #${ticketNo}</span>
          <span class="api-tag">${esc(item.source)}</span>
        </div>

        <div class="poster-frame">
          ${posterHtml}
          <span class="rating-tag">★ ${item.rating ? item.rating.toFixed(1) : 'N/A'}</span>
          ${diary ? `<span class="diary-pill">✓ ${diary.myStars || 5}★</span>` : ''}
          ${item.previewUrl ? `<span class="trailer-pill">${esc(t('trailerBadge'))}</span>` : ''}
        </div>

        <div class="card-content">
          <h3 class="card-title">${esc(item.title)}</h3>
          <div class="card-meta">
            <span>${item.year || '—'}</span>
            ${item.runtime ? `<span>· ${esc(item.runtime)}</span>` : ''}
            ${item.creator ? `<span>· ${esc(item.creator)}</span>` : ''}
          </div>
          ${quoteHtml}
          <div class="genre-list">
            ${(item.genres || []).slice(0, 3).map(g => `<span class="genre-chip">${esc(g)}</span>`).join('')}
          </div>
        </div>

        <div class="perforation" aria-hidden="true"></div>

        <div class="card-stub">
          <button class="stub-action ${fav ? 'is-fav' : ''}" data-action="fav" data-uid="${esc(item.uid)}">
            ${esc(fav ? t('btnFavOn') : t('btnFav'))}
          </button>
          <button class="stub-action ${watch ? 'is-watch' : ''}" data-action="watch" data-uid="${esc(item.uid)}">
            ${esc(watch ? t('btnWatchOn') : t('btnWatch'))}
          </button>
          <button class="stub-action ${diary ? 'is-diary' : ''}" data-action="diary" data-uid="${esc(item.uid)}" title="Diary">
            ✓
          </button>
        </div>
      </article>
    `;
  }).join('');
}

/* ================= MODAL ================= */
async function openDetailModal(item) {
  const fav = isFav(item.uid);
  const watch = isWatch(item.uid);
  const diary = getDiary(item.uid);
  let chosenStars = diary ? diary.myStars : 5;

  const trailerPlayer = item.previewUrl
    ? `
      <div class="trailer-player-box">
        <div class="trailer-caption">
          <span>${esc(t('trailerBoxTitle'))}</span>
          <span>ITUNES STREAM</span>
        </div>
        <video class="trailer-video" controls preload="metadata" src="${esc(item.previewUrl)}"></video>
      </div>
    `
    : '';

  const ytLink = item.trailerExt || `https://www.youtube.com/results?search_query=${encodeURIComponent(item.title + ' official trailer')}`;

  els.modalBody.innerHTML = `
    <div class="modal-body-grid">
      <div>
        ${item.posterLarge || item.poster
          ? `<img class="modal-poster" src="${esc(item.posterLarge || item.poster)}" alt="${esc(item.title)}" />`
          : `<div class="poster-empty modal-poster">CINEPULSE</div>`}
      </div>

      <div>
        <h2 class="modal-title" id="modalTitle">${esc(item.title)}</h2>
        <div class="modal-meta-row" id="modalMetaRow">
          <span class="stamp-box stamp-yellow">★ ${item.rating ? item.rating.toFixed(1) : 'N/A'}</span>
          ${item.year ? `<span class="stamp-box">${item.year}</span>` : ''}
          ${item.runtime ? `<span class="stamp-box">${esc(item.runtime)}</span>` : ''}
          ${item.creator ? `<span class="stamp-box">${esc(item.creator)}</span>` : ''}
          ${item.status ? `<span class="stamp-box">${esc(item.status)}</span>` : ''}
        </div>

        <div class="genre-list">
          ${(item.genres || []).map(g => `<span class="genre-chip">${esc(g)}</span>`).join('')}
        </div>

        <p class="modal-summary">${esc(item.summary)}</p>

        ${trailerPlayer}

        <div class="modal-actions-row">
          <button class="brutal-btn ${fav ? 'btn-red' : 'btn-yellow'}" id="modalFavBtn">
            ${esc(fav ? t('btnFavOn') : t('btnFav'))}
          </button>
          <button class="brutal-btn ${watch ? 'btn-mint' : ''}" id="modalWatchBtn">
            ${esc(watch ? t('btnWatchOn') : t('btnWatch'))}
          </button>
          <button class="brutal-btn" id="modalCopyBtn">${esc(t('copyTicket'))}</button>
          ${!item.previewUrl ? `<a class="brutal-btn" href="${esc(ytLink)}" target="_blank" rel="noopener">${esc(t('ytTrailer'))}</a>` : ''}
          ${item.url ? `<a class="brutal-btn" href="${esc(item.url)}" target="_blank" rel="noopener">${esc(t('openOfficial'))}</a>` : ''}
        </div>

        <div class="diary-editor">
          <h4>${esc(t('diaryEditorTitle'))}</h4>
          <div class="star-row" id="modalStars">
            ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="star-pick ${n <= chosenStars ? 'active' : ''}" data-star="${n}">★</button>`).join('')}
          </div>
          <div class="diary-form-row">
            <input type="text" class="diary-text" id="diaryNoteField" placeholder="${esc(t('diaryPlaceholder'))}" value="${esc(diary ? diary.myNote : '')}" />
            <button type="button" class="brutal-btn btn-mint" id="saveDiaryBtn">${esc(t('diarySaveBtn'))}</button>
          </div>
        </div>

        <div class="cast-wrap" id="modalCastWrap"></div>
      </div>
    </div>
  `;

  els.detailModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  document.getElementById('modalFavBtn').addEventListener('click', () => {
    toggleFav(item);
    openDetailModal(item);
  });

  document.getElementById('modalWatchBtn').addEventListener('click', () => {
    toggleWatch(item);
    openDetailModal(item);
  });

  document.getElementById('modalCopyBtn').addEventListener('click', async () => {
    const shareText = `🎟 CinePulse Ticket: ${item.title} (${item.year || '—'}) · ★ ${item.rating ? item.rating.toFixed(1) : 'N/A'} · ${(item.genres || []).join(', ')} ${item.url || ''}`;
    try {
      await navigator.clipboard.writeText(shareText);
    } catch (e) {}
    showToast(t('toastCopied'));
  });

  const starContainer = document.getElementById('modalStars');
  starContainer.addEventListener('click', e => {
    const btn = e.target.closest('.star-pick');
    if (!btn) return;
    chosenStars = Number(btn.dataset.star);
    starContainer.querySelectorAll('.star-pick').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.star) <= chosenStars);
    });
  });

  document.getElementById('saveDiaryBtn').addEventListener('click', () => {
    const txt = document.getElementById('diaryNoteField').value.trim();
    saveDiary(item, chosenStars, txt);
    openDetailModal(item);
  });

  // Load Cast & Seasons/Episodes in parallel via Promise.all for TVmaze
  if (item.mediaType === 'show' && item.source === 'TVMAZE') {
    try {
      const [castRes, epRes] = await Promise.all([
        fetch(`https://api.tvmaze.com/shows/${item.apiId}/cast`),
        fetch(`https://api.tvmaze.com/shows/${item.apiId}/episodes`)
      ]);

      if (epRes.ok) {
        const eps = await epRes.json();
        if (eps.length) {
          const seasons = eps[eps.length - 1].season || 1;
          const row = document.getElementById('modalMetaRow');
          if (row) {
            row.insertAdjacentHTML(
              'beforeend',
              `<span class="stamp-box stamp-mint">${seasons} ${esc(t('seasonsShort'))} · ${eps.length} ${esc(t('episodesShort'))}</span>`
            );
          }
        }
      }

      if (castRes.ok) {
        const cast = await castRes.json();
        const wrap = document.getElementById('modalCastWrap');
        if (cast.length && wrap) {
          wrap.innerHTML = `
            <h4>${esc(t('castHeading'))}</h4>
            <div class="cast-cards">
              ${cast.slice(0, 6).map(c => {
                const avatar = c.person && c.person.image ? c.person.image.medium : '';
                return `
                  <div class="cast-item">
                    ${avatar ? `<img class="cast-photo" src="${esc(avatar)}" alt="${esc(c.person.name)}" />` : `<div class="cast-photo"></div>`}
                    <div>
                      <div class="cast-person">${esc(c.person.name)}</div>
                      <div class="cast-role">${esc(c.character ? c.character.name : '')}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }
      }
    } catch (err) {}
  }
}

function closeModal() {
  const vid = els.modalBody.querySelector('video');
  if (vid) vid.pause();
  els.detailModal.classList.add('hidden');
  document.body.style.overflow = '';
}

function syncNavTabs() {
  document.querySelectorAll('.scene-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === state.tab);
  });
}

function updateLanguageUI() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (key === 'heroTitle') el.innerHTML = t(key);
    else el.textContent = t(key);
  });
  els.searchInput.placeholder = t('searchPlaceholder');
  els.langToggle.textContent = state.lang === 'ru' ? 'RU / EN' : 'EN / RU';
  syncTheme();
  populateGenreSelect();
  render();
}

/* ================= EVENTS & DEBOUNCE ================= */
let searchTimer = null;

els.searchForm.addEventListener('submit', e => {
  e.preventDefault();
  clearTimeout(searchTimer);
  searchMedia(els.searchInput.value, true);
});

els.searchInput.addEventListener('input', () => {
  const v = els.searchInput.value;
  els.clearSearchBtn.classList.toggle('hidden', !v.length);
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    if (v.trim().length >= 3 || v.trim().length === 0) {
      searchMedia(v, false);
    }
  }, 400);
});

els.clearSearchBtn.addEventListener('click', () => {
  els.searchInput.value = '';
  els.clearSearchBtn.classList.add('hidden');
  searchMedia('', false);
});

document.querySelectorAll('.mode-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if (state.mode === btn.dataset.mode) return;
    state.mode = btn.dataset.mode;
    document.querySelectorAll('.mode-pill').forEach(b => b.classList.toggle('active', b === btn));
    if (state.query) searchMedia(state.query, false);
    else fetchPopularFeed();
  });
});

document.querySelectorAll('.scene-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    state.tab = btn.dataset.tab;
    syncNavTabs();
    populateGenreSelect();
    render();
  });
});

document.getElementById('quickChips').addEventListener('click', e => {
  const chip = e.target.closest('.tag-btn');
  if (!chip) return;
  els.searchInput.value = chip.dataset.query;
  els.clearSearchBtn.classList.remove('hidden');
  searchMedia(chip.dataset.query, true);
});

els.recentList.addEventListener('click', e => {
  const chip = e.target.closest('.recent-item');
  if (!chip) return;
  els.searchInput.value = chip.dataset.query;
  els.clearSearchBtn.classList.remove('hidden');
  searchMedia(chip.dataset.query, false);
});

els.clearHistoryBtn.addEventListener('click', () => {
  state.history = [];
  saveStore(STORAGE.history, []);
  renderHistory();
});

els.genreFilter.addEventListener('change', e => {
  state.genre = e.target.value;
  render();
});

els.decadeFilter.addEventListener('change', e => {
  state.decade = e.target.value;
  render();
});

els.ratingFilter.addEventListener('change', e => {
  state.minRating = Number(e.target.value);
  render();
});

els.sortSelect.addEventListener('change', e => {
  state.sort = e.target.value;
  render();
});

document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.view = btn.dataset.view;
    document.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('active', b === btn));
    render();
  });
});

els.resetFiltersBtn.addEventListener('click', () => {
  state.genre = 'all';
  state.decade = 'all';
  state.minRating = 0;
  state.sort = 'rating_desc';
  els.genreFilter.value = 'all';
  els.decadeFilter.value = 'all';
  els.ratingFilter.value = '0';
  els.sortSelect.value = 'rating_desc';
  render();
});

// Animated Ticket Roulette ("Мне повезёт")
els.surpriseBtn.addEventListener('click', () => {
  const list = getVisibleList();
  if (!list.length) return;
  const cards = Array.from(els.cardsGrid.querySelectorAll('.ticket-card'));
  if (!cards.length) return;

  let step = 0;
  const totalSteps = Math.min(10, Math.max(5, cards.length));
  const interval = setInterval(() => {
    cards.forEach(c => c.classList.remove('roulette-pick'));
    const rndCard = cards[Math.floor(Math.random() * cards.length)];
    rndCard.classList.add('roulette-pick');
    step++;
    if (step >= totalSteps) {
      clearInterval(interval);
      rndCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const chosen = findItem(rndCard.dataset.uid);
      showToast(t('toastSurprise'));
      setTimeout(() => {
        rndCard.classList.remove('roulette-pick');
        if (chosen) openDetailModal(chosen);
      }, 340);
    }
  }, 80);
});

els.themeToggle.addEventListener('click', () => {
  state.theme = state.theme === 'ticket' ? 'noir' : 'ticket';
  saveStore(STORAGE.theme, state.theme);
  syncTheme();
});

els.langToggle.addEventListener('click', () => {
  state.lang = state.lang === 'ru' ? 'en' : 'ru';
  saveStore(STORAGE.lang, state.lang);
  updateLanguageUI();
});

els.cardsGrid.addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (btn) {
    e.stopPropagation();
    const item = findItem(btn.dataset.uid);
    if (!item) return;
    if (btn.dataset.action === 'fav') toggleFav(item);
    else if (btn.dataset.action === 'watch') toggleWatch(item);
    else if (btn.dataset.action === 'diary') toggleQuickDiary(item);
    return;
  }

  const card = e.target.closest('.ticket-card');
  if (!card) return;
  const item = findItem(card.dataset.uid);
  if (item) openDetailModal(item);
});

els.modalClose.addEventListener('click', closeModal);
els.detailModal.addEventListener('click', e => {
  if (e.target === els.detailModal) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

els.homeBtn.addEventListener('click', e => {
  e.preventDefault();
  state.tab = 'discover';
  state.query = '';
  els.searchInput.value = '';
  els.clearSearchBtn.classList.add('hidden');
  syncNavTabs();
  fetchPopularFeed();
});

// Init
renderHistory();
updateLanguageUI();
fetchPopularFeed();
