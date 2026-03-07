# Tunisian Classic Songs — Draft v1

## Vision

A simple, beautiful web app that celebrates **old Tunisian music heritage** by collecting classic songs and letting visitors browse and listen to them directly in the browser.

This is a **draft / proof-of-concept**. The goal is to validate the idea, get a first visual result, and then refine the rules and skills in the project `.md` files for the next iteration.

---

## Scope (Draft v1)

| In scope | Out of scope (future) |
|---|---|
| Static curated song list (hardcoded JSON data) | Backend / database / CMS |
| YouTube embedded player for each song | Self-hosted audio files |
| Artist name, song title, year, genre metadata | User accounts, playlists, favorites |
| Responsive single-page layout | Search, filtering, pagination |
| Play a song by clicking it in the list | Admin panel to manage songs |
| Arabic + Latin song/artist names | Multi-language UI |

---

## Song Catalog (Initial Set)

### Section 1: Tunisian Classics

A hand-picked selection of iconic old Tunisian songs:

| # | Song | Artist | Year (approx.) | Audio Source |
|---|---|---|---|---|
| 1 | فوندو فراق غزالي (Fondo Fraaq Ghazali) | صليحة (Saliha) | 1938 | 🔍 Source pending — CMAM/Phonothèque |
| 2 | يا للي سحروني عينيك (Yalli Sahrouni 3inik) | الهادي الجويني (Hédi Jouini) | ~1950s | 🔍 Source pending — CMAM/Phonothèque |
| 3 | اليوم قالتلي زين الزين (Lyoum Guelitli Zin Ezine) | الهادي الجويني (Hédi Jouini) | ~1950s | 🔍 Source pending — CMAM/Phonothèque |
| 4 | يا أم السواعد سمر (Ya Om al-Sawaa'ed Samar) | صالح مصباح (Salah Mesbah) | ~1960s | 🔍 Source pending |
| 5 | ناعورة الطبوع — مالوف تونسي (Na'ourat al-Toubou') | مالوف تونسي (Tunisian Malouf) | Traditional | 🔍 Source pending — CMAM/Phonothèque |
| 6 | ما تفكرشي فالأحزان (Matfakarshi Fal-Ahzan) | علي الرياحي (Ali Riahi) | ~1950s | 🔍 Source pending — CMAM/Phonothèque |

> **Tunisian source status:** Old Tunisian recordings are not widely available on free audio platforms yet. The best institutional sources are the **CMAM** (Centre des Musiques Arabes et Méditerranéennes) Telemeta platform (`phonotheque.cmam.tn`) and the **Phonothèque Nationale de Tunisie** (`musika.tn`). For the draft, these tracks will show as "source pending" with placeholder UI. Real audio URLs can be added as they are sourced.

### Section 2: KTYB — Modern Exception

KTYB is a contemporary Tunisian rapper/singer from Kabaria, Tunis. Not old, but included as an explicit exception to showcase modern Tunisian talent alongside the classics.

| # | Song | Artist | Audio Source |
|---|---|---|---|
| 1 | ANANAYA (ft. Madmob) | KTYB | 🔍 Source pending — no free API available |
| 2 | ARDH ARDH (ft. Feddini) | KTYB | 🔍 Source pending — no free API available |
| 3 | About | KTYB | 🔍 Source pending — no free API available |
| 4 | MANNENI (ft. Feddini) | KTYB | 🔍 Source pending — no free API available |

> **KTYB source status:** KTYB's music is only available on commercial platforms (Spotify, Apple Music). No free/legal audio embed source found. For the draft, these will show in the list with a "coming soon" badge until a legal free source is identified.

### Section 3: Discover More — Golden Arabic Classics

A curated selection of timeless songs from the broader Arab world. Audio sourced from **Internet Archive** (free, legal streaming and download).

| # | Song | Artist | Origin | Year (approx.) | Audio Source |
|---|---|---|---|---|---|
| 1 | انت عمري (Inta Omri) | أم كلثوم (Om Kalthoum) | Egypt | 1964 | ✅ Internet Archive — `archive.org/details/Um-Kalthoum` |
| 2 | الأطلال (Al-Atlal) | أم كلثوم (Om Kalthoum) | Egypt | 1966 | ✅ Internet Archive — `archive.org/details/Um-Kalthoum` |
| 3 | نسم علينا الهوى (Nassam Alayna El Hawa) | فيروز (Fairuz) | Lebanon | ~1970s | ✅ Internet Archive — `archive.org/details/TheBestOfFairuz_201711` |
| 4 | بحبك يا لبنان (Bhebak Ya Lebnan) | فيروز (Fairuz) | Lebanon | ~1960s | ✅ Internet Archive — `archive.org/details/TheBestOfFairuz_201711` |
| 5 | أعطني الناي وغني (Aateny El Nay) | فيروز (Fairuz) | Lebanon | ~1970s | ✅ Internet Archive — `archive.org/details/TheBestOfFairuz_201711` |
| 6 | يا حبيبي كلما هب الهوى (Ya Habibi Kullama) | فيروز (Fairuz) | Lebanon | ~1960s | ✅ Internet Archive — `archive.org/details/TheBestOfFairuz_201711` |

> **Note:** More songs can be added easily — the data lives in a single JS module with clearly separated sections.

---

## Audio Source Strategy

| Source | Status | Songs covered |
|---|---|---|
| **Internet Archive** | ✅ Confirmed free | Om Kalthoum (full collection), Fairuz (best-of) |
| **CMAM Telemeta** (`phonotheque.cmam.tn`) | 🔍 To investigate | Saliha, Hédi Jouini, Ali Riahi, Malouf |
| **Phonothèque Nationale** (`musika.tn`) | 🔍 To investigate | Hédi Jouini, other Tunisian classics |
| **Commercial only** | ❌ Not usable (paid) | KTYB |

**Playback approach:** HTML5 `<audio>` element with direct MP3/OGG URLs from Internet Archive where available. Songs without a free source will display in the list with a "source pending" indicator — the player UI will be ready but disabled for those tracks.

**Internet Archive URL pattern:** Files can be streamed directly via:
```
https://archive.org/download/{item-id}/{filename}.mp3
```

---

## Tech Stack

| Layer | Choice | Rationale |
|---|---|---|
| Bundler / Dev server | **Vite** | Fast, zero-config, HMR, lightweight |
| Language | **Vanilla HTML + CSS + JS** | No framework overhead for a draft |
| Song playback | **HTML5 `<audio>` element** | Native, lightweight, audio-only — no video |
| Audio sources | **Internet Archive (free)** | Legal, free streaming/download, direct MP3/OGG URLs |
| Styling | **CSS custom properties + modern CSS** | Clean, themeable, no dependencies |
| Data | **Static JSON array in JS module** | Simple, easy to extend later |

---

## File Structure

```
tunisian-songs/
├── PLAN.md              ← this file
├── package.json         ← vite dev dependency
├── index.html           ← single-page app entry
├── css/
│   └── style.css        ← all styles
├── js/
│   ├── songs.js         ← song catalog data (JSON array)
│   └── app.js           ← DOM rendering + YouTube player logic
└── assets/
    └── (placeholder for future images/icons)
```

---

## UI Design (Draft)

```
┌──────────────────────────────────────────────┐
│  🎵  Tunisian Classic Songs                  │
│  Celebrating Tunisia's musical heritage      │
├──────────────────────────────────────────────┤
│                                              │
│  ┌─────────────────────────────────────────┐ │
│  │         ▶ YouTube Player Area           │ │
│  │         (appears when a song            │ │
│  │          is selected)                   │ │
│  └─────────────────────────────────────────┘ │
│                                              │
│  ── Tunisian Classics ─────────────────────  │
│  ┌─────────────────────────────────────────┐ │
│  │  ▶  Fondo Fraaq Ghazali — Saliha       │ │
│  │  ▶  Yalli Sahrouni 3inik — H. Jouini   │ │
│  │  ▶  Matfakarshi — Ali Riahi            │ │
│  │  ...                                    │ │
│  └─────────────────────────────────────────┘ │
│                                              │
│  ── KTYB — Modern Exception ──────────────  │
│  ┌─────────────────────────────────────────┐ │
│  │  ▶  ANANAYA — KTYB ft. Madmob          │ │
│  │  ▶  ARDH ARDH — KTYB ft. Feddini       │ │
│  │  ...                                    │ │
│  └─────────────────────────────────────────┘ │
│                                              │
│  ── Discover More — Golden Arabic Classics   │
│  ┌─────────────────────────────────────────┐ │
│  │  ▶  Inta Omri — Om Kalthoum            │ │
│  │  ▶  Al-Atlal — Om Kalthoum             │ │
│  │  ▶  Nassam Alayna El Hawa — Fairuz     │ │
│  │  ...                                    │ │
│  └─────────────────────────────────────────┘ │
│                                              │
│  Footer: Draft v1 — More songs coming soon   │
└──────────────────────────────────────────────┘
```

- **Color palette:** Warm earthy tones (terracotta, sand, olive) inspired by Tunisian aesthetics
- **Typography:** Clean sans-serif for UI, with Arabic text displayed naturally alongside Latin transliterations
- **Active song:** Highlighted row with accent color
- **Sections:** Three distinct sections with visual separators — Tunisian Classics, KTYB (modern exception), and Discover More (broader Arab world)

---

## How It Works

1. Page loads → renders the song list (three sections) from the JS data module
2. User clicks a song with a ✅ source → HTML5 `<audio>` player loads the MP3/OGG from Internet Archive and plays
3. Songs with 🔍 pending source → shown in the list but with a "coming soon" badge; click is disabled
4. Currently playing song is highlighted in the list
5. Clicking another available song switches playback immediately
6. Basic transport controls: play/pause, progress bar, time display (native `<audio>` controls or custom minimal UI)

---

## Dev Commands

```bash
cd tunisian-songs
npm install
npm run dev        # starts Vite dev server (localhost:5173)
```

---

## What to Refine Next (v2 ideas)

- Add more songs (20–50+)
- Search and filter by artist / year / genre
- Audio waveform visualization
- Favorites / local storage playlist
- Dark mode toggle
- Mobile-optimized controls
- Add song descriptions and historical context
- Integrate with a real music API or database
