# CinePulse — Movie & Series Search App

Веб-приложение для поиска фильмов, сериалов и аниме в стиле **Cinema Ticket / Editorial Neo-Brutalism** (бумажно-кремовый кинобилет `#F4F0EA`, контрастные рамки `#111111`, кислотно-жёлтый `#FFE600`, киноплёночный красный `#FF4D2D` и мятно-бирюзовый `#00D2A0`). Работает без регистрации, рекламы и API-ключей.

## Ссылки проекта
* **Live Demo (GitHub Pages):** https://kulichensky.github.io/Movie-Search-App/
* **GitHub Repository:** https://github.com/Kulichensky/Movie-Search-App
* **Figma Design:** https://www.figma.com/design/lfEFWz5M9corjemEVvAJ0U/CinePulse-%E2%80%94-Movie-Search-App?node-id=0-1&t=0rLsr7RzpKhEhnvn-1
* **Presentation (PDF):** https://drive.google.com/file/d/1MJlRShAGhN9_Ewr__E8Kvfqa1sY8OkuY/view?usp=sharing

## Автор
* **Студент:** Маматкадыров Нурдоолот
* **Группа:** SCA-25B
* **Колледж:** IT & Business College Ala-Too (2026)

## Возможности (Features)
* **Интеграция 3 публичных REST API (без ключей):**
  * **TVmaze API** — сериалы, рейтинги, фото актёров и количество сезонов/серий (параллельные запросы через `Promise.all`).
  * **Apple iTunes Search API** — полнометражные фильмы, постеры `600×600` и **встроенный HTML5-видеоплеер трейлеров** (`previewUrl`).
  * **Jikan v4 API** — полнометражные аниме-фильмы с рейтингами и студиями.
* **Поиск в реальном времени с Debounce (400 мс)**, быстрые теги «Выбор редакции» и история последних 6 запросов в `localStorage`.
* **Анимированная рулетка «Мне повезёт»** — случайный выбор билета на вечер из текущей выдачи.
* **Фильтрация и сортировка:** по жанрам, эпохам (`2020–2026`, `2010–2019`, `2000–2009`, классика `<2000`), минимальному рейтингу (`6.0+` … `8.5+`), дате и алфавиту, плюс переключение вида **Сетка билетов (`▦`) / Список (`☰`)**.
* **4 раздела с сохранением в `localStorage`:**
  * **Обзор (`01`)** — витрина популярных тайтлов и поиск.
  * **Избранное (`02`)** — любимые фильмы и сериалы (`♥`).
  * **Смотреть позже (`03`)** — отложенные билеты (`🎟`) с автоматическим подсчётом общего хронометража в часах.
  * **Кинодневник (`04`)** — просмотренные фильмы (`✓`) с личной оценкой `1–5 ★` и текстовой заметкой.
* **Дополнительно:** копирование информации о билете в буфер обмена (`📋`), мгновенное переключение языка **`RU / EN`**, ночная тема **`☀ БИЛЕТ / 🌙 НОЧЬ`** и оффлайн-фолбэк (`try / catch`) при недоступности сети.

## Технологии и структура проекта
* **Стек:** HTML5, CSS3 (CSS-переменные, Grid/Flexbox, адаптивная вёрстка), Vanilla JavaScript (ES6+, `fetch`, `async/await`, `Promise.all`, `localStorage`).
* **Файлы:**
  * `index.html` — семантическая разметка, бегущая строка, Hero-билет, тулбар фильтров и модальное окно.
  * `style.css` — палитра и оформление перфорированных билетов, светлая/ночная темы и медиазапросы.
  * `script.js` — работа с 3 API, нормализация разных JSON-форматов к единой карточке, фильтры, рулетка и хранение коллекций.
  * `figma-mockup.svg` — векторный макет для Figma (Desktop `1440px` + Mobile `390px` и палитра).
  * `README.md` — документация проекта.

## Используемые API (Endpoints)

| API | Назначение | Основные эндпоинты | Документация |
| :--- | :--- | :--- | :--- |
| **TVmaze API** | Сериалы, поиск, актёры, серии | `/shows?page=0`, `/search/shows?q={query}`, `/shows/{id}/cast`, `/shows/{id}/episodes` | https://www.tvmaze.com/api |
| **iTunes Search API** | Фильмы, постеры, MP4-трейлеры | `/search?term={query}&media=movie&entity=movie&limit=28` | https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/ |
| **Jikan v4 API** | Аниме-фильмы и поиск | `/v4/top/anime?type=movie&sfw=true&limit=24`, `/v4/anime?q={query}&type=movie&sfw=true&limit=24` | https://docs.api.jikan.moe/ |

## Дизайн и палитра
Макет соответствует файлу `figma-mockup.svg` и [проекту в Figma](https://www.figma.com/design/lfEFWz5M9corjemEVvAJ0U/CinePulse-%E2%80%94-Movie-Search-App?node-id=0-1&t=0rLsr7RzpKhEhnvn-1):
* `#F4F0EA` — фон кинобилета
* `#FFFFFF` — карточки и модальное окно
* `#111111` — рамки, типографика, тени, штрих-коды и основа ночной темы
* `#FFE600` — жёлтый акцент
* `#FF4D2D` — киноплёночный красный акцент
* `#00D2A0` — статус Live API и Кинодневник

## Установка и запуск локально
1. Клонируйте репозиторий:
   ```bash
   git clone [https://github.com/Kulichensky/Movie-Search-App.git](https://github.com/Kulichensky/Movie-Search-App.git)
   cd Movie-Search-App
   ```
2. Запустите проект любым удобным способом:
   * откройте `index.html` напрямую в браузере, **или**
   * используйте расширение **Live Server** в VS Code, **или**
   * поднимите локальный сервер через Python:
     ```bash
     python -m http.server 8000
     ```
     и перейдите по адресу `http://localhost:8000`.

*Примечание:* для загрузки актуальных данных из API и шрифтов Google Fonts нужно подключение к интернету; при сбое сети автоматически включается встроенный оффлайн-фолбэк.

## Деплой
Приложение полностью статическое и опубликовано через **GitHub Pages** (`Settings → Pages → Branch: main → /root`):
https://kulichensky.github.io/Movie-Search-App/
