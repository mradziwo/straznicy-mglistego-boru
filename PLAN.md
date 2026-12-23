# Ostoja: Strażnicy Mglistego Boru — plan gry

Working English title: *Wardens of the Misty Forest*. Version 0.1.0 (vertical slice of chapter 1).

A top-down pixel-art RPG for phones and browsers, all text in Polish, about 25 hours long. The player inherits a ruined farmstead that hides a secret sanctuary for magical creatures in a Slavic forest. **Quests built on riddles and logic puzzles drive the game.** Farming and the creature sanctuary support the quests; they never replace them. Beneath the sanctuary seven seals hold something nameless, and someone the player trusts is breaking them.

## 1. Decisions so far

| Topic | Decision | Decided |
| --- | --- | --- |
| Language | Polish only (strings kept in data, so another language can be added later) | 2026-12-21 |
| World | Original. Same feel as a hidden magical preserve (Fablehaven-like) with gritty monster-hunting contracts (Witcher-like), but no names, characters, places or plot taken from either | 2026-12-21 |
| Folklore | Slavic at the core, creatures from many traditions; Polish names for all creatures | 2026-12-21 |
| Player | One apprentice warden; player picks boy or girl and a name (Polish grammar adapts: przyjechałeś/przyjechałaś) | 2026-12-21 |
| Audience | Teens and adults, darker tone, frightening scenes, no gore | 2026-12-21 (re-confirmed) |
| Main driver | Story and quests. Quests are based on riddles and Mensa-style logic puzzles; riddle atmosphere may draw on quiet, environmental point-and-click puzzle games (Submachine-like), with all puzzles written fresh | 2026-12-21 |
| Support systems | Farming and sanctuary are support: they produce items, money and creature strength for quests | 2026-12-21 |
| Creatures | Live in the sanctuary and produce goods; up to 3 bonded creatures join turn-based fights | 2026-12-21 |
| Battles | Normal RPG battles: random encounters in wild areas plus story bosses | 2026-12-21 |
| Time | Day clock 6:00 to 2:00, energy bar, 4 seasons, dangerous nights | 2026-12-21 |
| Threat | Seven seals under the sanctuary fail one per chapter; a trusted mentor is the traitor (reveal mid-game) | 2026-12-21 |
| Platform | Phone first (virtual joystick, big buttons), desktop with keyboard also works | 2026-12-21 |
| Polish learning | Rich, literary and archaic vocabulary in dialogue; tap an underlined word for its meaning; words collect in a glossary (Słowniczek). Language riddles in quests: anagrams, idioms and proverbs, grammar cases, rhymes, archaic words | 2026-12-21 |
| Hints | Paid, 3 levels per riddle: nudge, clue, answer. Cost silver; price rises with difficulty | 2026-12-21 |
| Difficulty | An "easiness detector" (Groza boru) watches battles and riddles and raises the bar mid-play when things are too easy | 2026-12-21 |
| Extensibility | New areas, characters, creatures, riddles and quests can be designed and added as JSON content packs, in game (Kreator przygód) or in the repo | 2026-12-21 |
| Delivery | GitHub repo `straznicy-mglistego-boru`, CI builds and deploys to GitHub Pages, version number visible in game | 2026-12-21 |

## 2. Story

**Setup.** Ciotka Wiesława, warden of the hidden sanctuary Mglisty Bór, has vanished and left the player her farmstead, a letter and a locked chest. The village Wólka Ciernista pretends nothing strange lives in the forest. The player's guide is **Radomir**, a scarred, retired monster hunter and Wiesława's oldest friend. He teaches fighting, tracking and potions, and he is the one quietly breaking the seals: years ago something from the forest took his wife and daughter, and he believes the Nameless One beneath the forest can give them back.

Companion: **Żarek**, the spirit of the farmstead's hearth, sarcastic and loyal.

| # | Chapter | Season | Seal | Region | Story beat | Signature riddles |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Spadek | Spring | Orchard | Farmstead, village, forest edge, bog | Wake the hearth spirit, open the aunt's chest, find the bog light by deduction, the first seal cracks; an iron boot stud is the first clue | Word riddle (żar), observation code (8284), liar logic (3 carters), anagram (STRZEŻ), proverb |
| 2 | Wody Śpiące | Spring | Water | Black Lake, marshes | Water spirits blame the player for a poisoned lake; the poison was planted | Water-level weighing puzzle, rusałka's riddle in archaic Polish, grammar-case lock (who/whom/with whom) |
| 3 | Głębina | Summer | Stone | Abandoned salt mine | Cave-in, a night underground; first page of the aunt's journal decoded | Mine cart routing logic, Caesar-style shifted alphabet with Polish letters, sound/echo sequence |
| 4 | Noc Kupały | Summer | Fire | Festival meadow, burning wood | Fern-flower festival; the fire seal breaks during the dance; the player catches Radomir at the seal; he escapes with a creature | Festival riddle contest (rhymes), knights-and-knaves among villagers, path-of-fire tile puzzle |
| 5 | Dziady | Autumn | Spirit | Old cemetery, ghost village | The dead walk for one night; spirits reveal Wiesława is alive, trapped beyond the seals | Riddles from the dead in old Polish, gravestone date arithmetic, mirror-writing |
| 6 | Zamarznięty Szczyt | Winter | Wind | Mountain pass, ice caves | Rally villagers and creature clans; deadliest nights | Ice-slide pathing, logic grid (who lives where), wind-chime pattern |
| 7 | Serce Ostoi | Spring, year 2 | Heart | Beneath the farmhouse | Descend, face Radomir and the Nameless One. Reseal, destroy at a cost, or bargain: 3 endings | Final multi-room puzzle combining every earlier mechanic |

**Status (0.5.0):** all 7 chapters and the 3 endings are playable from start to finish (content in `src/content/ch1.js` … `ch7.js`). Riddles are simpler than the signature list above in places; the multi-room finale is one cave with three puzzles.

After the ending the game continues as free play with post-game contracts and remaining creatures.

## 3. Core loop

1. **Quest first.** Each in-game day the quest log points to a riddle, a place to investigate or a contract.
2. Riddles need items, clues or creature powers, so the player farms, tends creatures and explores to get them.
3. Exploring wild areas brings random battles; winning levels creatures and can befriend new ones.
4. Night: wild areas turn dangerous; some quests and bosses only happen at night.
5. Sleep saves the game, grows crops and heals the party.

Each season is 14 days with one seal, its festival and its creatures. The story spans about 1.5 in-game years.

## 4. Systems

| System | How it works | Status in 0.1.0 |
| --- | --- | --- |
| Quests | Data-driven steps; each step has a trigger (talk, use tile, defeat, enter map, watered count), optional requirement and a list of actions (say, riddle, give, take, money, flag, join, battle, tile, journal, end). A step only advances when its actions finish | Done |
| Riddles | Types: text answer, code lock, multiple choice. Polish letters checked; an answer without diacritics is accepted with a spelling note. 3 paid hints | Done (planned: sequence, drag-to-order, tile-slide, weighing) |
| Polish learning | `[[słowo]]` or `[[forma|hasło]]` markup in any text; tap shows meaning; words collect in Słowniczek; riddles can teach a word | Done |
| Difficulty (Groza boru) | Battle score = party HP left, turns, items used. Riddle score = solved first try without hints. 4 comfortable wins in a row or 3 clean riddles raise Groza (0 to 5): +1 enemy level, +10% enemy damage, smarter AI from level 2 (dazes healthy targets, finishes weak ones), bosses heal once, night encounters more frequent, hints cost +25% per level. 3 losses in a row lower it by one | Done |
| Farming | Till, plant, water, harvest; crops grow overnight when watered | Done (2 crops) |
| Sanctuary | Habitats, feeding and happiness; creatures produce goods | Planned |
| Creatures | 6 elements (ogień, woda, ziemia, powietrze, duch, mrok); level up; 3 moves each | Done (4 species) |
| Battles | Turn-based; moves, potions, garlic against spirits, befriend with food, swap, flee | Done |
| Contracts | Notice-board hunts with a deduction riddle before the fight | Done (1) |
| Day and night | Clock, energy, darkness with lantern light, pass out at 2:00 | Done |
| Save | Autosave on sleep, manual save in menu (browser storage) | Done |
| Content packs | JSON packs merged into the game: maps, exits, tile patches, NPCs, looks, creatures, moves, items, riddles, glossary, quests | Done (see docs/CONTENT_PACKS.md) |

### Creatures (Polish names, all original designs)

| Name | Element | Where | Notes |
| --- | --- | --- | --- |
| Żarek | ogień | Hearth (starter) | Hearth spirit, companion |
| Mchowik | ziemia | Forest tall grass, day | Loves radishes; befriendable |
| Cieniak | mrok | Forest at night | Aggressive night stalker |
| Bagienny Ognik | duch | Bog, night (boss ch. 1) | Lures travellers; weak to garlic |
| Rosiczka | woda | Black Lake | Dew sprite (ch. 2) |
| Kamieniuch | ziemia | Salt mine | Slow, armoured (ch. 3) |
| Iskrzyk | ogień | Kupała meadow | Firefly swarm (ch. 4) |
| Szeptucha | duch | Cemetery | Whispering moth spirit (ch. 5) |
| Wichrak | powietrze | Mountain pass | Wind hare (ch. 6) |
| Zmorek | mrok | Everywhere at Groza 3+ | Nightmare imp; scales with difficulty |

About 40 species are planned, 30 befriendable.

## 5. Scope plan to about 25 hours

| Content | Amount | Hours |
| --- | --- | --- |
| Main story chapters with riddle quests | 7 chapters, about 8 major riddles each | 13 |
| Side quests and contracts (each with a riddle or deduction) | 30 | 5 |
| Exploration and random battles | 8 regions, 3 hidden areas | 3.5 |
| Farm and sanctuary days (support) | about 60 in-game days | 2.5 |
| Creature collection | 30 befriendable species | 1 |

Pacing: a new riddle every 15 to 20 minutes, a story beat every in-game week, no stretch over 30 minutes without something new.

## 6. Tech

* Single-page web game in plain JavaScript and HTML canvas, no dependencies; pixel art is drawn in code (16 px tiles), so there are no external assets to license.
* All content lives in one data object (`BASE` in `src/index.html`); content packs use the same format.
* Phone-first UI: virtual joystick, context-aware action button, hotbar, Polish UI font (Pixelify Sans).
* CI (GitHub Actions): checks the script and maps, stamps the version, deploys `dist/` to GitHub Pages on every push to `main`.
* Version: `package.json` version plus build number and commit, shown on the title screen corner and in the menu.
* Next technical steps: split `src/index.html` into modules and per-chapter JSON files; add a Playwright smoke test that plays chapter 1; add sound (original chiptune and folk-instrument tracks).

## 7. Milestones

| Milestone | Content | Play time |
| --- | --- | --- |
| M0 (0.1.0, now) | Chapter 1 slice: 5 riddles, contract, boss, difficulty watcher, glossary, hints, content packs, CI | 0.5 h |
| M1 | Full chapter 1: sanctuary habitats, 6 creatures, 5 villagers, 3 contracts, more riddle types | 3.5 h |
| M2 | Chapters 2 and 3 | 10 h |
| M3 | Chapters 4 and 5, the betrayal | 17 h |
| M4 | Chapters 6 and 7, 3 endings, post-game | 25 h |
| M5 | Balance, music, accessibility, installable app | 25 h |

## 8. Open questions

* Should the full game get sound and music in M1, or later?
* Should content packs be shareable between players (e.g. a link or a code), or stay local?
