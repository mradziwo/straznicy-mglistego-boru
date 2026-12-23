# Content packs (Kreator przygód)

New areas, characters, creatures, riddles and quests are plain JSON. A pack is merged into the base game at start-up.

Two ways to add one:

1. **In game:** Menu → Kreator przygód → edit the JSON (the "Szablon: Chata Zielarki" button loads a working example) → Zastosuj paczkę. Stored in the browser.
2. **In the repo:** add a file `src/content/chN.js` that calls `OSTOJA.add({...})` with the same format, add a `<script>` tag for it in `src/index.html` before `js/game.js`, commit and push. CI checks every reference (maps, NPCs, riddles, items, creatures) and deploys it.

A quest with `after: "questId"` starts automatically when that quest is finished, which is how chapters chain.

## Pack fields

| Field | What it is |
| --- | --- |
| `id`, `name` | Unique id and display name |
| `maps` | `{ id: { name, rows: ["...", ...], exits: [{x,y,to,tx,ty,dir}], enc, signs, ents, dark } }`. All rows the same length |
| `patch` | Tile changes in existing maps: `[{map,x,y,ch}]` (e.g. cut a path through trees) |
| `exits` | Extra exits on existing maps: `[{map,x,y,to,tx,ty,dir}]`. Stepping on (x,y) moves the player to (tx,ty) on `to`. `dir`: 0 down, 1 up, 2 left, 3 right |
| `ents` | Extra touch events on existing maps: `[{map,id,x,y,if,touch,sprite?}]`. Walking next to (x,y) runs the `touch` actions when `if` holds |
| `jobs` | Notice-board jobs, 3 rolled every morning: `{ id: {t:"bring", item, n, pay, give?:[item,n], who?, say?, text, where?, if?} }`, `t:"hunt"` with `sp` (species id or `"*"`) and `n` wild wins, or `t:"riddle"` with `riddle` id. A sign with `board:1` opens the board |
| `forage` | Things to pick up, respawned every morning: `{ mapId: [{item, on:"tile chars", n, if?}] }`. Give the item `icon:{t:"grzyb"\|"jagody"\|"ziele"\|"krysztal"\|"kwiat", c:"#color"}` |
| `looks` | Character colours: `{skin,hair,coat,coat2,pants,boots,long,beard,scarf,bald,apron,ribbon,scar}` |
| `npcs` | `{ id: { name, look, map, x, y, dir, shop?, talk: [{ if?, lines: [[who,text],...], do?, random? }] } }` |
| `species` / `moves` / `items` | New creatures (`paint: "blob"` with `colors:{body,dark,light}`), moves and items |
| `riddles` | `{ id: { title, type: "text"|"code"|"choice", prompt, answers: [...], choices?, len?, hints: [nudge, clue, answer], learn? } }` |
| `gloss` | Glossary words: `{ "słowo": "znaczenie" }` |
| `quests` | `{ id: { title, auto, steps: [{ text, on, req?, fail?, do }] } }` |

### Quest triggers (`on`)
`{talk:"npcId"}`, `{use:["map",x,y]}`, `{defeat:"speciesId"}`, `{enter:"map"}`, `{watered:n}`

### Conditions (`if`, `req`)
`{q:["quest",step]}`, `{qmin:[...]}`, `{qmax:[...]}`, `{flag:"x"}`, `{noflag:"x"}`, `{night:1}`, `{day:1}`, `{item:["id",n]}`

### Actions (`do`)
`["say",[[who,text],...]]`, `["riddle",id]`, `["give",item,n]`, `["take",item,n]`, `["money",n]`, `["flag",name]`, `["join",species,level]`, `["battle",species,level]`, `["quest",id]`, `["tile",map,x,y,ch]`, `["journal",text]`, `["note",text]`, `["end"]`

A step advances only when all its actions finish, so cancelling a riddle or losing a battle keeps the step open.

### Text markup
`{name}` player name · `{g:chłopak|dziewczyna}` gendered form · `{w}` watered plots · `[[słowo]]` or `[[forma|hasło]]` tappable glossary word.

### Tiles
`.` grass · `,` flowers · `g` tall grass (encounters) · `=` path · `~` water · `b` bog · `Y` reeds · `T` tree · `a` apple tree · `F` fence · `R` roof · `H` wall · `w` window · `D` door · `W` well · `B` notice board · `O` seal stone · `o` cracked seal · `h` hearth · `C` stall · `r` boulder · `p` farm plot · `X` chest
