# [[Duck Hoard Dragon]]

## 1. WHAT IS IT?
- What it does: Duck Hoard Dragon is a 2D HTML5 Canvas arcade side-scrolling flight and boss-rush game where you pilot a crimson dragon to rescue rubber ducks while dodging hazards and defeating elemental bosses. Collected ducks build your permanent Vault hoard, unlock dragon skins, trading cards, posters, achievements, and advance through 5 chapters (30 stages).
- Problem it solves: Provides an instant-play, zero-backend mobile-and-desktop arcade game with persistent progression (`localStorage`), procedural Web Audio SFX, and an editable in-game Lore Book without requiring external assets or servers.
- Who is it for: Casual mobile touch players, desktop keyboard arcade players, and the creator ([[Wavelord]]) as a self-contained game + lore showcase deployable directly to [[Netlify]].
- Why did I build it: To create an original "[[Wavelord]]" arcade universe centered around a fierce dragon obsessed with hoarding rubber ducks instead of gold, complete with custom canvas art, boss fights, unlockable vault rewards, and a built-in lore/admin CMS (`FROM USER NOTES` + file headers).

---

## 2. FEATURES - ALL OF THEM
- Feature: **PLAY (Quick Launch)** - Starts gameplay from the highest unlocked stage (`unlockedStage`), triggering a chapter intro cutscene on chapter-start stages (`1, 7, 13, 19, 25`) - `home-play-btn` calls `launchWithStoryCheck(unlockedStage, true)` -> `startStage()` - Status: **Working** (was previously **Broken** before fixing `game.js` syntax error).
- Feature: **Stages (Chapter Hub & 30-Stage Progression)** - Lets players browse 5 Chapters (5 regular levels + 1 Boss per chapter = 30 stages) and replay unlocked stages with 1–3 star ratings - `renderStagesHub()` and `openChapterScreen(chNum)` dynamically build chapter cards, level grids, and boss buttons from `STAGES` and `unlockedStage` / `levelStars` - Status: **Working**.
- Feature: **Lore Book** - 5-tab encyclopedia (`Characters`, `Storybook`, `World Lore`, `Cards`, `Posters`) with read-tracking - `window.renderLoreBook()` in `lore.js` reads `window.loreData` via `window.DHD_BRIDGE` and renders interactive cards, paged storybook, and unlockable TCG cards/posters - Status: **Working**.
- Feature: **Vault / Hoard (`THE DUCK VAULT`)** - Displays an animated canvas pile of rescued ducks (`hoardCanvas`), player Hoard Rank (`BROKE WYRM` up to `SUPREME RUBBER OVERLORD`), and 5 tabs (`Coins`, `Premium`, `Cards`, `Trophies`, `Credits`) - `openVault()` & `renderVaultUI()` handle skin equipping/buying (`SKINS`), 2X Coin/XP booster, unlocked TCG cards, achievements, and demo credit packs - Status: **Working**.
- Feature: **Daily +50 Reward** - Grants `+50` Duck Coins once per calendar day - `daily-btn` compares `new Date().toDateString()` against `localStorage` key `dhd_daily_reward_date_v8` - Status: **Working**.
- Feature: **Settings** - Displays Player Level / XP progress bar, sensitivity slider, sound toggle, daily reward claim, version info, and Admin unlock trigger - `updateSettingsUI()` syncs DOM controls with `localStorage` state - Status: **Working**.
- Feature: **Sensitivity Slider (CHILL + 40% default)** - Adjusts dragon flight speed and acceleration/turn responsiveness (`15%` to `100%`, default `40%`) - `sens-slider` updates `sensitivityPct`, live `#sens-value` label, `baseSpeed` (`140–380 px/s`), `responsiveness` (`0.22–0.64`), and deceleration for both joystick and keyboard - Status: **Working**.
- Feature: **Mute / Unmute** - Toggles all procedural Web Audio sound effects (`playQuack`, `playHit`, `playDash`, `playLevelUp`, `playCoinChime`) - `mute-btn` and `settings-mute-btn` call `toggleMute()`, persisting `dhd_muted_v8` - Status: **Working**.
- Feature: **Difficulty Buttons** - Selects `CHILL (5 HP)`, `NORMAL (3 HP)`, or `HARD (1 HP)` on the home screen - `.diff-btn` buttons set `difficulty`, scaling player `maxHp`, scroll speed (`0.78x / 1.0x / 1.22x`), and dragon speed multiplier - Status: **Working**.
- Feature: **Pause / Resume / Restart / Menu / Next Level** - Full gameplay loop state transitions across pause modal, level-up modal, game-over modal, and boss victory modal - `togglePause()`, `startStage()`, `showTitleMenu()`, and `launchWithStoryCheck()` manage `state` (`title`, `story`, `playing`, `paused`, `levelup`, `gameover`, `victory`) and overlay visibility - Status: **Working**.
- Feature: **Admin UI** - Secret passcode-gated CMS inside Settings and Lore Book to add, edit, delete, or reset characters, storybook pages, world lore, cards, and posters - `admin.js` checks `ADMIN_PIN = "FROM_ADMIN_ONLY"` (`sessionStorage.getItem('admin') === '1'`), toggles `body.is-admin`, and mutates/saves `window.loreData` - Status: **Working** (local-only in `localStorage`; passcode is client-side).
- Feature: **Splash + Logo** - Home screen branding header (`⚡ WAVELORD`), graffiti title (`DUCK HOARD DRAGON`), and `<img src="logo.png">` badge - `index.html` renders `.wavelord-logo` with `onerror="this.style.display='none'"` - Status: **Half-done** (`logo.png` file is missing from the directory, so image hides gracefully).
- Feature: **Joystick + Keyboard Controls** - Dual-input flight controls with virtual touch/mouse thumbstick (`#joy-base` / `#joy-knob`) and `WASD` / `Arrow` keys (`P` / `Escape` to pause) - `updateJoystickFromPointer()` applies a `10px` deadzone and `36px` max radius; keyboard overrides joystick when pressed - Status: **Working**.
- Feature: **Dash / Boost Skill (`#dash-btn` + `Space` / `Shift` / `E`)** - Grants a `0.22s` high-speed directional burst with `0.28s` invulnerability frames and flame particles on a `2.0s` cooldown - `triggerDash()` sets `drake.dashTimer` and `drake.dashCooldown` and updates `#dash-btn` UI - Status: **Working**.
- Feature: **Near-Miss Skill Bonus** - Grazing close to an enemy without getting hit awards `+25` score, `+2` coins, combo progress, and cyan spark feedback - `awardNearMiss(entity)` checks expanded ellipse bounds once per obstacle (`entity.nearMissed`) - Status: **Working**.
- Feature: **Combo System & Duck Magnet** - Collecting ducks or landing near-misses builds `comboStreak` (`x2`, `x3`, `x4` multipliers) with an `8.5s` timer pill; nearby ducks (`< 95px`) subtly pull toward the dragon - Handled in `update(dt)` and `getComboMult()` - Status: **Working**.
- Feature: **Shield Pickups** - Floating `🛡️` bubbles grant `10s` of one-hit damage absorption with cyan barrier visuals - `shields` array spawns every `14–24s` and blocks one `hitDrake()` call - Status: **Working**.
- Feature: **Stage Environmental Hazards** - Chapter-specific modifiers: Storm Wind gusts, Time Trials (`60s` target), Dark Mode, Rising Lava, Lightning strikes, Mirror Controls (inverted input cycle), Tornados, Pizza Rain (`+5 🪙`), and Glitch Mode - Configured via boolean flags in `STAGES` - Status: **Working**.
- Feature: **5 Multi-Phase Boss Fights & Duckbolt Combat** - 4-phase bosses (`Shadow Kraken`, `Lava Golem`, `Storm Phoenix`, `Crystal Golem`, `The Meme King`); rescued ducks convert into homing `duckbolt` projectiles dealing `10 HP` damage per duck - `updateBoss(dt)` drives phase transitions (`70% / 40% / 10% HP`), lunges, projectiles, and telegraphed beams - Status: **Working**.
- Feature: **Simulated Credit Billing & 2X Booster** - Demo credit bundles (`$0.99`, `$4.99`, `$9.99`) and permanent `2X` Coin/XP booster - `#checkout-modal` simulates purchases with `"Simulated Purchase - Demo, No Real Money"` - Status: **Working** (Demo only, no real payments).
- Feature: **Procedural Web Audio Synth** - Synthesizes duck quacks, damage hits, dash whooshes, coin chimes, and level-up fanfare with zero `.mp3`/`.wav` files - Uses `AudioContext` oscillators and bandpass filters in `game.js` - Status: **Working**.
- Feature: **Collectables, Cards, Posters & Achievements** - 5 boss collectables, 6 TCG cards (click to open detail modal), 5 chapter posters, and 9 trophy achievements - Stored in `localStorage` and surfaced in Lore Book & Vault - Status: **Working**.

---

## 3. HOW IT WORKS - STEP BY STEP
1. User does: Opens `index.html`, selects difficulty (`CHILL` / `NORMAL` / `HARD`), and clicks `PLAY` (or picks a specific level in `STAGES`, or browses `LORE BOOK`, `VAULT`, `SETTINGS`).
2. App does: `game.js` initializes the full-viewport `<canvas id="gameCanvas">`, loads saved progression from `localStorage`, runs `launchWithStoryCheck()`, optionally plays a `4s` skippable chapter cutscene, then enters `state = 'playing'`. During gameplay, a `requestAnimationFrame` loop runs `update(dt)` (physics, sensitivity-scaled joystick/keyboard movement, dash, near-miss, duck magnet, boss AI, hazards, collision) and `draw()` (parallax skies/clouds/skylines, procedural smooth-curve dragon, enemies, particles, floating combat text) while updating DOM HUD elements.
3. AI does: NOT IN FILES (no AI calls or AI logic exist in this project).
4. Buddy / Overlay does: NOT IN FILES (no floating buddy/bubble exists in this project).
5. Result user sees: Smooth 60fps dragon flight gameplay with tactile mobile thumbstick + Dash button (or desktop keyboard), quack/coin audio feedback, boss fights where rescued ducks fire into bosses, star/coin/XP/card/skin progression saved locally, and an interactive Lore Book & Duck Vault.

---

## 4. THE BUDDY
- Does this project have a floating buddy / bubble / overlay? **No** (NOT IN FILES — only standard full-screen HTML game overlays `.overlay` and a virtual gameplay joystick `#joystick-wrap` exist).
- If yes: Name: NOT IN FILES
- What does it do in THIS project: NOT IN FILES
- Files for it: NOT IN FILES (no `Floating*.java` / `Floating*.tsx` files exist)
- How does it stay on screen / not get killed by Android: NOT IN FILES
- Does this project follow the Bubble Rules in `BUBBLE_RULE.md`? NOT IN FILES (`BUBBLE_RULE.md` does not exist in project)
- What is WRONG with the bubble: NOT IN FILES
- What needs to be FIXED: NOT IN FILES

---

## 5. THE AI BRAIN
- Does it use AI? **No** (NOT IN FILES)
- What AI does in THIS project: NOT IN FILES (pure client-side arcade game)
- List EVERY `netlify/functions/*.js` file and what it REALLY does: NOT IN FILES (no `netlify/` directory or serverless functions exist)
- Voice: Does it listen? **No** / Does it speak? **No** / Does it transcribe? **No** / Which function does it? NOT IN FILES
- AI prompts / instructions found in code: NOT IN FILES

---

## 6. TECH STACK
- Frontend: Vanilla HTML5, CSS3 (custom properties, Flexbox/Grid, `100dvh` mobile viewport, safe-area insets), Vanilla ES6+ JavaScript, HTML5 2D Canvas (`gameCanvas`, `hoardCanvas`), Web Audio API (`AudioContext`), browser `localStorage` & `sessionStorage`.
- Backend / Functions: None required for gameplay/Netlify static hosting. For AI Studio Node runtime hosting, `server.js` uses `express` (`^5.3.0`) to serve the root static files on `0.0.0.0:3000`.
- Android: None (mobile-responsive web app with touch joystick & `touch-action` handling).
- 3D / Other: None (pure 2D Canvas procedural vector/bezier rendering; zero external image/audio/font CDNs).
- APIs / Keys needed: None (no API keys or env vars required; `admin.js` uses a local string passcode `"FROM_ADMIN_ONLY"`).

---

## 7. KEY FILES
- `index.html` - Defines the complete game shell, `<canvas id="gameCanvas">`, top HUD (`#hud-wrap`), boss bar, status pills, virtual joystick (`#joystick-wrap`), `#dash-btn`, and all UI screen overlays/modals (Home, Stages, Chapter Select, Lore Book, Settings, Story Cutscene, Collectable Popup, Pause, Level Up, Game Over, Victory, Vault, Admin/Edit/Card/Checkout modals) - Matters because it holds every DOM ID wired by `game.js`, `lore.js`, and `admin.js` and serves as the Netlify entry point.
- `style.css` - Implements the dark neon arcade visual theme (`--purple`, `--gold`, `--cyan`, `--danger`), graffiti headings, skewed street buttons, responsive mobile layouts, joystick/dash button styles, scrollable `.panel` containers (`touch-action: pan-y`), and `.is-admin` visibility gating - Matters because all screen hiding (`.hidden`), HUD layering (`z-index`), and mobile touch ergonomics depend on it.
- `game.js` - Core game engine (~3070 lines): `localStorage` persistence (`KEYS`), 8 skins (`SKINS`), 30-stage config (`STAGES`), Web Audio synth, parallax background renderer, smooth-curve dragon renderer (`drawDrake`), enemy & 5-boss AI/renderers, sensitivity-driven joystick + keyboard physics, dash & near-miss systems, Vault renderer (`drawHoardVault`), and all button event listeners - Matters because it runs the entire gameplay loop, state machine, and UI navigation.
- `lore.js` - Defines `CHAPTER_META`, `COLLECTABLES`, default Lore Book data (`window.getDefaultLore()` covering Ignis the Dragon, 5 bosses, 5 storybook chapters, 5 world entries, 6 TCG cards, 5 posters), `localStorage` load/save (`wavelord_duckhoard_lore_v2`), card detail modal (`openCardModal`), and `window.renderLoreBook()` - Matters because it powers the narrative world, TCG cards, posters, and bridges data to `game.js` and `admin.js`.
- `admin.js` - Implements passcode unlock (`ADMIN_PIN = "FROM_ADMIN_ONLY"`), `sessionStorage` persistence, and CRUD modals (`editLore`, `saveLore`, `delLore`, `addLore`, `editCard`, `editPoster`, `resetLoreToDefault`) - Matters because it lets the creator edit/add lore, quotes, and image URLs directly in-browser without editing code.
- `logo.png` - `[NO CONTENT FOUND IN FILE]` (File does not exist in the workspace; `index.html` references `src="logo.png"` with an `onerror` fallback to hide cleanly until provided).
- `package.json` - Node wrapper configuration (`express` dependency, `dev`/`start`/`build`/`lint` scripts running `node server.js` and `node --check`) - Added for Node/AI Studio runtime compatibility; ignored by Netlify static hosting.
- `server.js` - Minimal Express static file server listening on `0.0.0.0:3000` with `index.html` fallback - Used to run the static game in Node.js environments.

---

## 8. BUGS + PROBLEMS + FIXES - TROUBLESHOOTING CODEX

### Problem #1: Home screen PLAY / STAGES / LORE / VAULT / SETTINGS buttons dead
**What happened:** Clicking any button on the home screen did nothing; players were permanently stuck on `#title-screen`.
**Why it happened:** A stray pasted chat snippet (`Here's the rest — **PART 2 of fixed game.js**...` + markdown code fence) was embedded inside `drawBackground()` in `game.js`, causing an immediate JavaScript `SyntaxError` on load so no event listeners or game loop ever initialized.
**Fix that worked:** Removed the corrupted text in `game.js`, restored valid `drawBackground()` star rendering, and verified syntax across all JS files with `node --check`.
**Fix that DID NOT work:** N/A (not attempted prior).
**Status:** Fixed
**File / line where it happens if known:** Original `game.js` line 743–746 (resolved in rewritten `game.js`).

### Problem #2: Dragon vertical snap / jitter near the virtual joystick
**What happened:** Moving the dragon left into the lower-left corner caused sudden vertical snapping/jitter.
**Why it happened:** In the original `drake.maxY()`, checking `this.x < jc.x + 115` abruptly shifted the bottom boundary upward by `100px` whenever the dragon crossed `jc.x + 115`.
**Fix that worked:** Simplified `drake.maxY()` to a constant `H * 0.87` so movement bounds are uniform across the entire screen width.
**Fix that DID NOT work:** N/A.
**Status:** Fixed
**File / line where it happens if known:** Original `game.js` line 217 (`drake.maxY()`).

### Problem #3: Sensitivity slider (15%–100%, 40% default) felt sluggish and barely changed keyboard/joystick feel
**What happened:** Changing the sensitivity slider produced minimal difference in handling, especially on keyboard.
**Why it happened:** Original speed cap used `(120 + (sensitivityPct / 100) * 160)` with a hardcoded `0.35` lerp factor and fixed `exp(-8 * dt)` deceleration, muting differences between `15%` and `100%`.
**Fix that worked:** Mapped `sensNorm = (sensitivityPct - 15) / 85` to control speed (`140` to `380 px/s`), acceleration `responsiveness` (`0.22` to `0.64`), and deceleration (`7` to `12`), plus added a live percentage readout (`#sens-value`) in `index.html`.
**Fix that DID NOT work:** N/A.
**Status:** Fixed
**File / line where it happens if known:** `game.js` (`update()` control physics) & `index.html` (`#sens-slider` / `#sens-value`).

### Problem #4: Dragon looked blocky, polygonal, and like a duck-dragon hybrid
**What happened:** The original dragon sprite used sharp straight `lineTo` triangles, a hooded oval, and blocky horns/wings that looked childish and polygonal.
**Why it happened:** `drawDrake()` used basic polygon paths (`lineTo`, angular wings, hoodie shape) without organic dragon proportions or smooth curve modeling.
**Fix that worked:** Rewrote `drawDrake()` using exclusively `bezierCurveTo`, `quadraticCurveTo`, `arc`, and `ellipse` paths while preserving the small `drake.w`/`drake.h` and `getDrakeHitbox()`—featuring smooth curved snout/nostril, swept horns, curved ears, glowing orange eye with highlight, fire mouth glow, tucked clawed legs, soft scale arcs, smooth sine-flapping curved bat wings, and a swaying curved tail with curved arrow tip.
**Fix that DID NOT work:** N/A.
**Status:** Fixed
**File / line where it happens if known:** `game.js` lines 2138–2408 (`drawDrake()`).

### Problem #5: Mobile touch scrolling blocked inside Lore Book / Stages / Vault modals
**What happened:** Global `touch-action: none` on `html, body` can prevent smooth vertical touch scrolling inside overlay panels on mobile browsers.
**Why it happened:** `style.css` set `touch-action: none` globally without restoring vertical panning on scrollable `.panel` containers.
**Fix that worked:** Added `touch-action: pan-y; -webkit-overflow-scrolling: touch;` on `.panel` in `style.css`.
**Fix that DID NOT work:** N/A.
**Status:** Fixed
**File / line where it happens if known:** `style.css` lines 357–362 (`.panel`).

### Problem #6: Missing `logo.png` asset
**What happened:** `logo.png` is referenced in `index.html` and listed in user project files, but is not present in the repository root.
**Why it happened:** Binary asset was not included in the imported repo.
**Fix that worked:** Added `onerror="this.style.display='none'"` on `<img class="brand-logo" src="logo.png">` so no broken image icon renders until `logo.png` is uploaded.
**Fix that DID NOT work:** N/A.
**Status:** Workaround
**File / line where it happens if known:** `index.html` line 63.

### Problem #7: Legacy "Wave Crystal Universe" lore & placeholder image URLs
**What happened:** Original `lore.js` and `index.html` contained unwanted "Wave Crystal Universe" / "Wave Credits" references, cartoonish Ch 2/4 bosses (`Golden Goose Queen`, `Void Dragon King`), and `CARD_IMAGE_URL` / `IMAGE_PLACEHOLDER` stubs.
**Why it happened:** Early prototype lore/copy remained in defaults and `localStorage` under key `wavelord_duckhoard_lore_v1`.
**Fix that worked:** Removed all "Wave Crystal Universe" text (kept `Wavelord`), bumped lore storage key to `wavelord_duckhoard_lore_v2`, renamed credits to Dragon Credits, and upgraded bosses/lore to `Shadow Kraken`, `Lava Golem`, `Storm Phoenix`, `Crystal Golem`, and `The Meme King`. (`CARD_IMAGE_URL` / `IMAGE_PLACEHOLDER` remain intentional placeholders for user art).
**Fix that DID NOT work:** N/A.
**Status:** Fixed
**File / line where it happens if known:** `index.html`, `lore.js`, `game.js`.

### Problem #8: Client-side Admin PIN & `innerHTML` templating in `admin.js`
**What happened:** `ADMIN_PIN = "FROM_ADMIN_ONLY"` is visible in plain client JS, and `editLore` / `renderLoreBook` interpolate stored strings directly into `innerHTML`.
**Why it happened:** Pure static client-side architecture with no backend auth.
**Fix that worked:** Not yet refactored (acceptable for single-player static demo, but unsafe if connected to shared backend data).
**Fix that DID NOT work:** N/A.
**Status:** Still Broken (low risk while local-only)
**File / line where it happens if known:** `admin.js` lines 3, 19, 32–72; `lore.js` lines 187–327.

---

## 9. WHAT'S MISSING / TODO / NEXT STEPS
- Add the actual `logo.png` file to the root directory for Netlify deployment.
- Replace `CARD_IMAGE_URL` and `IMAGE_PLACEHOLDER` entries in `lore.js` (or via Admin UI) with real character/card/poster artwork, or generate custom canvas illustrations for each card/poster.
- Add mobile gameplay polish & QA pass on physical iOS Safari / Android Chrome (verify portrait + landscape responsiveness, audio unlock on first tap, and virtual joystick ergonomics).
- Optional: Add boss-specific unique minion/attack animations (e.g., distinct Kraken ink splatters, Lava Golem meteor shockwaves, Crystal Golem prism splits) and a subtle screen-edge warning vignette when at `1 HP`.
- What would make this project DONE: Uploading `logo.png`, replacing placeholder art in Lore Book/Cards/Posters, completing a full mobile + desktop playthrough across Chapters 1–5, and deploying the static root folder to [[Netlify]].

---

## 10. SECRETS / VALUE
- What is clever / unique about THIS project that I should reuse in other projects:
  - **Zero-dependency procedural Web Audio SFX** (`playQuack`, `playDash`, `playLevelUp`, `playCoinChime`) using oscillator + bandpass filter envelopes—works offline with 0 KB audio assets.
  - **Duck-powered boss combat loop**: Rescuing collectibles (`ducks`) during boss fights automatically converts them into homing `duckbolt` projectiles—unifying survival dodging, collecting, and boss DPS into one intuitive mechanic.
  - **Bridge-decoupled Lore/Admin CMS** (`window.DHD_BRIDGE` + `lore.js` + `admin.js` + `body.is-admin` CSS gating): Lets any static HTML5 game include an editable in-app Lore Book / Card Album backed by `localStorage`.
- What code / idea / prompt from here can be copied to other projects:
  - Smooth curve-only Canvas character renderer (`drawDrake()` using `bezierCurveTo`/`quadraticCurveTo`/`arc` + sine bob/flap + velocity tilt).
  - Virtual touch joystick with deadzone + mouse fallback (`updateJoystickFromPointer` + `touchId` tracking) paired with sensitivity-scaled acceleration/deceleration.
  - Near-miss detection pattern (`awardNearMiss`) using an expanded bounding check + `entity.nearMissed` flag.
- What should I NEVER do again based on this project:
  - **Never paste partial LLM chat responses across files**—a single stray sentence (`Here's the rest — PART 2...`) inside `game.js` silently killed the entire app on the home screen. Always run `node --check *.js` after edits.
  - **Never make screen/hitbox bounds conditional on player X position** (`drake.maxY()` changing near the joystick)—it creates jarring position snaps.

---

## 11. STATUS
- Status: **Working**
- How complete: **85%** (Core gameplay, 30 stages, 5 bosses, smooth-curve dragon, dash/near-miss/combo skills, Vault, Lore Book, and Admin UI all work cleanly; missing `logo.png` file and optional custom Lore Book card/poster artwork).
- Last known state: Syntax error fixed, `drawDrake` rebuilt with smooth curves at original small hitbox, `Wave Crystal Universe` lore purged, Dash & Near-Miss mechanics added, `node --check` and Express server verified cleanly.

---

## 12. LINKS
- Related to: [[Wavelord]] - Creator brand and universe owner displayed on the splash header, credits, and Lore Book.
- Related to: [[Netlify]] - Target static deployment platform serving root `index.html`, `style.css`, `game.js`, `lore.js`, `admin.js`, and `logo.png`.

---

## 13. SKILLS LEARNED
- **Dead-Button Triage via Syntax Check** - A single JS parse error anywhere in a bundle kills every menu button; running `node --check` or DevTools Console immediately isolates silent UI freezes - Reuse in all vanilla JS / static web projects.
- **Smooth Organic Canvas Vector Modeling** - Replacing angular `lineTo` polygons with chained `bezierCurveTo`, `quadraticCurveTo`, `arc`, and `ellipse` paths creates expressive characters at small sprite scales without external PNG sprites - Reuse in 2D HTML5 Canvas games and interactive animations.
- **Tactile Game Feel ("Juice")** - Combining sensitivity-curved acceleration, velocity pitch tilt, dash i-frames, near-miss risk/reward bonuses, magnetic pickups, hit flash, and directional screen shake transforms basic dodging into fun arcade gameplay - Reuse in any 2D action/arcade game.
- **Mobile Touch Ergonomics in Fullscreen Canvas Apps** - Pairing `touch-action: none` on the canvas/joystick with `touch-action: pan-y` on scrollable menu panels prevents frozen scrolling in modals while keeping thumbstick input crisp - Reuse in mobile-first web games.

---

## 14. LORE BIBLE - DUCK HOARD DRAGON
- **Creator / Brand**: **[[Wavelord]]** (`"Wave Crystal Universe"` is **REMOVED** and purged across all files; `FROM USER NOTES`).
- **The Dragon — Ignis, The Duck Hoard Dragon** (`lore.js` + `FROM USER NOTES`):
  - **Why he hoards ducks instead of gold**: Traditional dragons sleep on cold, silent, lifeless gold. Ignis burned his own gold treasure room after realizing gold never squeaks back. After rescuing a scarred yellow rubber duck from a flooded tavern—whose fearless squeak echoed louder than thunder—Ignis decided rubber ducks are living trophies of chaos and soul. To Ignis, gold is cold trash; a mountain of indestructible squeaking ducks is true power.
- **The Bosses — Who They Are & Why They Steal the Ducks** (`lore.js` + `FROM USER NOTES`):
  1. **Shadow Kraken** (Chapter 1 — *The Sunken Farm*): A deep-sea acoustic titan woken by surface bass vibrations. He raids coastal duck hoards to line his sunken rave trench as sonar bass-buoys, furious that anyone makes more noise than his tentacles.
  2. **Lava Golem** (Chapter 2 — *The Molten Forge*): An ancient volcanic colossus forged in magma vents who despises anything soft, bright, or cheerful. He locks stolen ducks inside obsidian vaults to silence their squeaks—enraged that rubber ducks somehow refuse to melt.
  3. **Storm Phoenix** (Chapter 3 — *The Storm Sky*): An immortal sky sovereign woven from thunderclouds and wildfire. Believing only lightning belongs in the clouds, he hijacked Ignis's sky routes to fuel his tempest throne with chaotic duck energy.
  4. **Crystal Golem** (Chapter 4 — *The Crystal Rift*): A sentient amethyst-and-obsidian monolith obsessed with geometric order. He traps ducks inside refracting prism cages and laser corridors because their bright yellow absurdity is the only thing that makes his cold stone heart glow.
  5. **The Meme King** (Chapter 5 — *The Chaos Swamp*): Unhinged frog warlord at the edge of the realm who steals ducks purely to crown them in chaotic swamp shrines amidst flying toilets and pizza rainstorms.
- **NEW IDEAS** (`NEW IDEAS` — not yet in `lore.js`):
  - **NEW IDEAS — The First Squeak Relic**: Ignis wears a tiny scorched band around his ankle made from the melted collar of his first rescued duck, explaining why his fire burns hottest whenever a boss threatens his flock.
  - **NEW IDEAS — The Duck Council**: Legendary rare ducks (like Shades Duck, Crown Duck, and Magma Duck) aren't just toys—they act as Ignis's scouts, signaling him across chapters via distant quack echoes.
  - **NEW IDEAS — Why the Bosses Form an Unspoken Pact**: Each boss secretly tried to destroy or silence a rubber duck and failed; stealing the whole hoard is their combined obsession to figure out what makes Wavelord's ducks indestructible.

---

## 15. DRAGON SPEC - DO NOT LOSE THIS
*(Sourced from `game.js` `drawDrake()` + `FROM USER NOTES`)*
- **Size & Hitbox**: Dragon MUST stay **SMALL** (`drake.w = min(130, max(76, W * 0.13))`, `drake.h = min(72, max(44, H * 0.09))`) using the exact `getDrakeVisualScale()` and `getDrakeHitbox()` (`rx = 28 * sx * 0.65`, `ry = 16 * sy * 0.65`) so collision never breaks.
- **Identity & Tone**: Epic Chaos—fierce, real western/wyvern dragon who hoards ducks. **NOT** childish, **NOT** a duck-dragon hybrid. Default palette (`Crimson Wyrm`): deep crimson scales (`#8b111c` / `#a81623`), obsidian black belly/horns/outlines (`#18131d` / `#08040d`), fiery orange glow (`#ff4500`).
- **Drawing Rules (Pure 60fps Canvas, Zero Images)**:
  - **Smooth `bezierCurveTo`, `quadraticCurveTo`, `arc`, and `ellipse` ONLY**—NO sharp triangles, NO blocky polygon chunks.
  - Curved arched neck flowing into a smooth curved torso and segmented curved belly plates.
  - Curved snout with curved nostril arc, slightly parted jaw with radial fire glow inside mouth, curved ear fin, and two smooth swept-back curved horns.
  - Glowing orange eye (`#ff7b00` circle + `#fff7cc` specular highlight dot).
  - Smooth curved bat wings (back + front) with curved finger bones and scalloped curved membrane edges.
  - Small curved tucked-in hind and forelegs with tiny curved claws.
  - One smooth swaying curved tail ending in a curved arrow/spade tip.
  - Soft elliptical shadow under the body and soft curved scale arcs along the flank.
- **Animation**:
  - Gentle sine-wave vertical bob (`sin(t * 5.2) * 2.2`).
  - Smooth velocity-driven pitch tilt (`drake.tilt` clamped `±0.24 rad`).
  - Smooth sine-wave wing flap (`Math.sin(drake.wingPhase * 8.2)`).
  - Dynamic ember/skin trail particles, invulnerability blink + red damage flash, and mouth fire-glow flare on dash (`drake.dashTimer`) and duck collection (`drake.mouthGlow`).

---

## 16. HOW TO BUILD FURTHER
- **Phase 1: Fix functionality / playability**
  - Verify `logo.png` is placed in the root alongside `index.html`, `style.css`, `game.js`, `lore.js`, `admin.js`.
  - Test every screen transition (`PLAY`, `STAGES`, `LORE BOOK`, `VAULT`, `SETTINGS`, `BACK`, `PAUSE`, `RESUME`, `RESTART`, `MAIN MENU`, `NEXT LEVEL`) on both desktop and mobile touch.
  - Tune stage `spawnInt` and `speed` curves in `STAGES` across Levels 1–25 so difficulty ramps fairly with zero unavoidable double-enemy overlaps.
- **Phase 2: Dragon + Enemies + Effects upgrade**
  - Add dedicated fiery dash afterimage ghosts and a subtle flame-breath jet cone during `drake.dashTimer > 0`.
  - Give each boss (`Shadow Kraken`, `Lava Golem`, `Storm Phoenix`, `Crystal Golem`, `The Meme King`) custom canvas particle bursts and distinct phase-change screen effects.
  - Add subtle foreground parallax embers/sparks in volcanic/storm levels and smooth fade transitions on damage/level banners.
- **Phase 3: More lore / stages / bosses**
  - Replace `CARD_IMAGE_URL` and `IMAGE_PLACEHOLDER` in `lore.js` with custom artwork or procedural canvas portraits for all 6 character cards and 5 chapter posters.
  - Incorporate the `NEW IDEAS` lore entries (First Squeak Relic, Duck Council) into `lore.js` (`storybook` & `worlds`).
  - Add endless "Hoard Survival" mode unlocked after defeating Boss 5.
- **Phase 4: Polish for Netlify launch**
  - Remove or exclude `server.js` / `package.json` from Netlify publish settings (publish root static files directly—no build command needed on Netlify).
  - Run a full mobile & desktop smoke test, verify `localStorage` persistence across reloads, and tag `v3.0` release.
