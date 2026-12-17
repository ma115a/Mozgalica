# Mozgalica

A mobile brain-games app built with React Native and Expo, made as a faculty project for the *<!-- TODO: course name -->* course at ETF.

The name means "brain teaser" in Serbian. The app bundles four small puzzle games, keeps a local score history per player, and runs in English or Serbian.

## Games

| Game | How it works | Scoring |
|---|---|---|
| **Memory Match** | Flip cards to find matching pairs. | 100 − number of moves |
| **Tic-Tac-Toe** | Play against the computer. Easy plays randomly, Medium takes wins and blocks threats, Hard uses minimax and can't be beaten. | Win 10, tie 5, loss 0 |
| **Math Quiz** | Answer 10 random arithmetic questions. | 10 points per correct answer |
| **Sudoku** | Classic 9×9 Sudoku, with puzzles generated on the fly in four difficulties (easy to expert). | 100 for a solved puzzle |

## Features

- **Player profiles.** Enter a username to play. The app creates the profile on first login and remembers it between launches.
- **Per-player settings.** Tic-Tac-Toe symbol (X/O), Tic-Tac-Toe difficulty and Sudoku difficulty are saved for each user.
- **Results screen.** The full score history, newest first, with search by username and by game.
- **Game details.** Each game has a details sheet with its rules and scoring.
- **Localization.** English and Serbian, switchable in Settings.
- **Light and dark theme.** Follows the system setting.
- **Offline.** All data lives in a local SQLite database on the device.

## Tech stack

- [Expo](https://expo.dev) SDK 54 with React Native 0.81 and React 19 (New Architecture and React Compiler enabled)
- [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation (bottom tabs plus a game stack)
- [React Native Paper](https://reactnativepaper.com/) for Material Design UI
- [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) for storage, inspectable during development with the Drizzle Studio dev-tools plugin
- AsyncStorage for remembering the logged-in user
- [i18n-js](https://github.com/fnando/i18n) with expo-localization for translations
- [sudoku-gen](https://www.npmjs.com/package/sudoku-gen) for generating Sudoku puzzles
- TypeScript throughout

## Project structure

```
app/
  _layout.tsx          Root layout: providers, splash screen, DB init
  +not-found.tsx       404 screen
  (tabs)/
    index.tsx          Games list (home)
    results.tsx        Score history with search
    settings.tsx       Language, game preferences, logout
  game/[id].tsx        Screen that hosts the selected game
components/
  games/               memory, tic-tac-toe, math-quiz, sudoku
  GameDetailsModal.tsx, GameEndModal.tsx, LoginModal.tsx, ...
db/database.ts         SQLite schema and queries (users, scores)
hooks/                 use-user, use-theme, use-localization contexts
lib/
  minimax.ts           Tic-Tac-Toe AI
  i18n.ts              i18n setup
locales/               en.json, sr.json
constants/themes.ts    Light and dark Paper themes
```

## Data model

The SQLite database (`mozgalica.db`) has two tables:

- **users**: `username` (unique), `tic_tac_toe_symbol`, `tic_tac_toe_difficulty`, `sudoku_difficulty`
- **scores**: `username`, `game`, `score`, `date` (ISO timestamp)

## Running the project

Requirements: Node.js (LTS) and npm. To run on a device you also need the Expo Go app, or Android Studio for an emulator.

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go, or press `a` to open an Android emulator. If your phone can't reach your computer on the local network, use tunnel mode:

```bash
npx expo start --tunnel
```

### Building an APK

The project is configured for [EAS Build](https://docs.expo.dev/build/introduction/). The `preview` profile produces an installable APK:

```bash
npx eas build --platform android --profile preview
```

## Author

<!-- TODO: name, student ID, faculty, academic year -->
