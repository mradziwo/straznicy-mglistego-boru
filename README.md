# Ostoja: Strażnicy Mglistego Boru

A Polish-language, top-down pixel-art RPG for phones and browsers: riddle-driven quests, a hidden sanctuary of Slavic-folklore creatures, turn-based battles, farming as support, and a mentor who is breaking the seals beneath the forest.

* **Play:** https://mradziwo.github.io/straznicy-mglistego-boru/ (deployed by CI from `main`)
* **Plan and all design decisions:** [PLAN.md](PLAN.md)
* **Offline:** open the game once, then Menu → "Zainstaluj (offline)" (or the browser's "Install app" / "Add to home screen"). A service worker caches every file, so it plays with no connection. New versions download automatically next time you're online.
* **Adding areas and quests:** [docs/CONTENT_PACKS.md](docs/CONTENT_PACKS.md)

## Code layout

* `src/index.html` markup and styles
* `src/js/game.js` engine (rendering, input, quests, riddles, battles, difficulty)
* `src/content/core.js` content registry; `src/content/chN.js` one file per chapter, in the content pack format
* `src/sw.js` offline cache; `src/manifest.webmanifest` install info

## Develop

```sh
node scripts/check.mjs   # syntax + map checks
node scripts/build.mjs   # writes dist/ with the version stamped in
npx http-server dist     # play locally
```

The version comes from `package.json` plus the CI build number and commit; it shows in the bottom-left corner and in the in-game menu. Bump `version` in `package.json` for releases.

All characters, places, creatures, art and text are original to this project.
