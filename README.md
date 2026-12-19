# Slate Calc

An ad-free scientific calculator with graphing, matrices, an equation solver and a unit converter, built as a home-screen web app.
Decimal answers convert to a fraction in lowest terms (0.375 → 3/8) with the **a/b** button next to DEG and FLOAT; press it again for the decimal. Tap any answer to copy it. Tools → Fraction converts any decimal, as an improper (11/4) or mixed (2 3/4) fraction, exactly or to the nearest fraction with a denominator you choose (e.g. nearest 1/16).

Everything runs on the device. Nothing is sent anywhere, and once it has loaded it works offline.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app: styles, markup and code, with a map of sections at the top |
| `manifest.json` | Name, colours and icons used when it is added to the home screen |
| `sw.js` | Service worker: keeps a copy of every file for offline use and picks up updates when online |
| `icons/` | Home-screen icons |
| `fonts/` | IBM Plex Sans and Mono (SIL Open Font License), bundled so it works offline |

## Updating

Upload a new `index.html` (and any other changed files) to this repository. The installed app fetches the new version the next time it is opened with a connection.
To force a clean cache, change the version in `sw.js` (`CACHE`).

Saved history and settings live in the browser's storage for this exact web address. Renaming the repository changes the address and starts the app with empty storage.
