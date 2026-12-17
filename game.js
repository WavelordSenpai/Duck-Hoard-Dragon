// FILE 3/5 - game.js - DUCK HOARD DRAGON
(() => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const hoardCanvas = document.getElementById('hoardCanvas');
  const hoardCtx = hoardCanvas.getContext('2d');
  const $ = (id) => document.getElementById(id);

  const KEYS = {
    best: 'dhd_best_score_v8',
    hoard: 'dhd_total_hoard_v8',
    coins: 'dhd_duck_coins_v8',
    totalCoins: 'dhd_total_coins_v8',
    credits: 'dhd_wave_credits_v8',
    xp: 'dhd_player_xp_v8',
    playerLvl: 'dhd_player_level_v8',
    unlockedStage: 'dhd_unlocked_stage_v8',
    levelStars: 'dhd_level_stars_v8',
    skinsOwned: 'dhd_skins_owned_v8',
    skinEquipped: 'dhd_skin_equipped_v8',
    itemsOwned: 'dhd_items_owned_v8',
    collectables: 'dhd_collectables_v8',
    cardsOwned: 'dhd_cards_owned_v8',
    postersOwned: 'dhd_posters_owned_v8',
    achievements: 'dhd_achievements_v8',
    bossesBeaten: 'dhd_bosses_beaten_v8',
    loreRead: 'dhd_lore_read_v8',
    booster: 'dhd_booster_2x_v8',
    dailyDate: 'dhd_daily_reward_date_v8',
    muted: 'dhd_muted_v8',
    sens: 'dhd_sens_v8',
    diff: 'dhd_diff_v8'
  };

  const loadJSON = (k, def) => {
    try {
      const v = JSON.parse(localStorage.getItem(k) || '');
      return v ?? def;
    } catch {
      return def;
    }
  };

  let bestScore = parseInt(localStorage.getItem(KEYS.best) || '0', 10) || 0;
  let hoardCount = parseInt(localStorage.getItem(KEYS.hoard) || '0', 10) || 0;
  let duckCoins = parseInt(localStorage.getItem(KEYS.coins) || '0', 10) || 0;
  let totalCoinsEarned = parseInt(localStorage.getItem(KEYS.totalCoins) || String(duckCoins), 10) || 0;
  let dragonCredits = parseInt(localStorage.getItem(KEYS.credits) || '0', 10) || 0;
  let playerXP = parseInt(localStorage.getItem(KEYS.xp) || '0', 10) || 0;
  let playerLevel = Math.max(1, parseInt(localStorage.getItem(KEYS.playerLvl) || '1', 10) || 1);
  let unlockedStage = Math.max(1, Math.min(30, parseInt(localStorage.getItem(KEYS.unlockedStage) || '1', 10) || 1));
  let sensitivityPct = Math.max(15, Math.min(100, parseInt(localStorage.getItem(KEYS.sens) || '40', 10) || 40));
  let difficulty = localStorage.getItem(KEYS.diff) || 'normal';
  if (!['chill', 'normal', 'hard'].includes(difficulty)) difficulty = 'normal';

  let levelStars = loadJSON(KEYS.levelStars, {});
  let ownedSkins = loadJSON(KEYS.skinsOwned, ['shadow']);
  if (!ownedSkins.includes('shadow')) ownedSkins.push('shadow');
  let equippedSkin = localStorage.getItem(KEYS.skinEquipped) || 'shadow';
  if (!ownedSkins.includes(equippedSkin)) equippedSkin = 'shadow';
  let ownedItems = loadJSON(KEYS.itemsOwned, []);
  let ownedCollectables = loadJSON(KEYS.collectables, []);
  let ownedCards = loadJSON(KEYS.cardsOwned, ['wavelord_dragon']);
  if (!ownedCards.includes('wavelord_dragon')) ownedCards.push('wavelord_dragon');
  let ownedPosters = loadJSON(KEYS.postersOwned, []);
  let unlockedAchievements = loadJSON(KEYS.achievements, []);
  let bossesBeaten = loadJSON(KEYS.bossesBeaten, []);
  let loreReadIds = loadJSON(KEYS.loreRead, []);
  let has2XBooster = localStorage.getItem(KEYS.booster) === '1';
  let isMuted = localStorage.getItem(KEYS.muted) === '1';

  const ACHIEVEMENTS = [
    { id: 'first_flight', name: 'First Flight', desc: 'Finish Level 1' },
    { id: 'duck_saver', name: 'Duck Saver', desc: 'Save 100 ducks total' },
    { id: 'boss_slayer', name: 'Boss Slayer', desc: 'Beat 1 boss' },
    { id: 'boss_hunter', name: 'Boss Hunter', desc: 'Beat all 5 bosses' },
    { id: 'gold_hoarder', name: 'Gold Hoarder', desc: 'Earn 5000 Coins total' },
    { id: 'untouchable', name: 'Untouchable', desc: 'Finish a level with 0 damage' },
    { id: 'collector', name: 'Collector', desc: 'Unlock 3 cards' },
    { id: 'story_reader', name: 'Story Reader', desc: 'Read 5 lore entries' },
    { id: 'wavelord_legend', name: 'Wavelord Legend', desc: 'Beat Level 25' }
  ];

  const SKINS = {
    shadow: {
      id: 'shadow', name: 'Crimson Wyrm', currency: 'coins', cost: 0,
      desc: 'Obsidian scales, crimson plates, glowing orange eyes & ember trail.',
      body: '#8b111c', belly: '#18131d', head: '#a81623', wingTop: '#5c0b16', wingBack: '#2d060c',
      wingStroke: '#140b16', hoodie: '#16111c', horn: '#1c1726', eye: '#ff7b00', glow: '#ff4500',
      trail: ['#ff4500', '#ff8800', '#ffd700']
    },
    neon: {
      id: 'neon', name: 'Neon Drake', currency: 'coins', cost: 50,
      desc: 'Electric purple + cyan glow with laser spark trail.',
      body: '#2c0a59', belly: '#132a42', head: '#3d0e7a', wingTop: '#0d5f7a', wingBack: '#083a4d',
      wingStroke: '#24f0ff', hoodie: '#7c1fd9', horn: '#24f0ff', eye: '#ff9900', glow: '#24f0ff',
      trail: ['#24f0ff', '#ff29d4', '#b829ff']
    },
    fire: {
      id: 'fire', name: 'Inferno Drake', currency: 'coins', cost: 150,
      desc: 'Blazing magma crimson + molten gold belly & roaring fire trail.',
      body: '#6e0d0d', belly: '#ff6a00', head: '#991b1b', wingTop: '#b91c1c', wingBack: '#5c0c0c',
      wingStroke: '#fb923c', hoodie: '#450a0a', horn: '#fde047', eye: '#ffae00', glow: '#ff5500',
      trail: ['#ff2200', '#ff8800', '#ffd700']
    },
    ice: {
      id: 'ice', name: 'Frost Drake', currency: 'coins', cost: 150,
      desc: 'Glacial sapphire + frost crystal trail.',
      body: '#0c3559', belly: '#bae6fd', head: '#124b7a', wingTop: '#1d75b3', wingBack: '#104973',
      wingStroke: '#e0f2fe', hoodie: '#0f3d66', horn: '#e0f2fe', eye: '#ff8800', glow: '#6be8ff',
      trail: ['#6be8ff', '#ffffff', '#24a8ff']
    },
    golden: {
      id: 'golden', name: 'Obsidian Gold', currency: 'credits', cost: 200,
      desc: 'Gilded armor plates + radiant platinum ember trail.',
      body: '#9e6b00', belly: '#291c05', head: '#c48900', wingTop: '#b47b00', wingBack: '#5e3f00',
      wingStroke: '#fff7bd', hoodie: '#382504', horn: '#fffbeb', eye: '#ff6a00', glow: '#ffd700',
      trail: ['#ffd700', '#ffffff', '#ffae00']
    },
    kraken: {
      id: 'kraken', name: 'Abyssal Wyrm', currency: 'credits', cost: 300,
      desc: 'Bioluminescent deep-sea crimson + neon cyan trail.',
      body: '#2a0640', belly: '#10041c', head: '#3d095c', wingTop: '#68129c', wingBack: '#2b0542',
      wingStroke: '#24f0ff', hoodie: '#4c0b73', horn: '#24f0ff', eye: '#ff6a00', glow: '#ff249d',
      trail: ['#ff249d', '#24f0ff', '#b829ff']
    },
    phoenix: {
      id: 'phoenix', name: 'Storm Phoenix', currency: 'boss3', cost: 0,
      desc: 'Unlocked by beating Storm Phoenix! Dark violet + solar wings.',
      body: '#220636', belly: '#9a3412', head: '#340952', wingTop: '#dc2626', wingBack: '#7f1d1d',
      wingStroke: '#ffd700', hoodie: '#4c1d95', horn: '#ffd700', eye: '#ff8800', glow: '#ff5500',
      trail: ['#ff4500', '#b829ff', '#ffd700']
    },
    voiddragon: {
      id: 'voiddragon', name: 'Crystal Wyrm', currency: 'boss4', cost: 0,
      desc: 'Unlocked by beating Crystal Golem! Amethyst rift aura.',
      body: '#110524', belly: '#3b0764', head: '#1e083d', wingTop: '#4c1d95', wingBack: '#1e1b4b',
      wingStroke: '#24f0ff', hoodie: '#090314', horn: '#24f0ff', eye: '#ff6a00', glow: '#a855f7',
      trail: ['#a855f7', '#24f0ff', '#ff245b']
    }
  };

  const BILLING_PACKS = [
    { credits: 100, price: '$0.99', label: '100 Credits' },
    { credits: 550, price: '$4.99', label: '550 Credits' },
    { credits: 1200, price: '$9.99', label: '1200 Credits' }
  ];

  const BASE_L1_SPEED = 112;
  const STAGES = {
    1: { id: 1, ch: 1, levelNum: 1, shortName: 'First Flight', label: 'LVL 1', title: 'LEVEL 1: FIRST FLIGHT', target: 5, speed: BASE_L1_SPEED, spawnInt: 1.75, duckInt: 3.1, skyTop: '#190b28', skyBot: '#07050c', city: '#1b1130', neon: '#b829ff', pool: ['drone', 'drone', 'arrow', 'rocket', 'firetower'] },
    2: { id: 2, ch: 1, levelNum: 2, shortName: 'Sunken Dock', label: 'LVL 2', title: 'LEVEL 2: SUNKEN DOCK', target: 8, speed: Math.round(BASE_L1_SPEED * 1.10), spawnInt: 1.62, duckInt: 2.6, skyTop: '#24073d', skyBot: '#080514', city: '#1f0c3a', neon: '#24f0ff', pool: ['arrow', 'arrow', 'drone', 'rocket', 'firetower'] },
    3: { id: 3, ch: 1, levelNum: 3, shortName: 'Gale Ridge', label: 'LVL 3', title: 'LEVEL 3: GALE RIDGE', target: 12, speed: Math.round(BASE_L1_SPEED * 1.20), spawnInt: 1.52, duckInt: 2.1, skyTop: '#0a1f3d', skyBot: '#050812', city: '#10213b', neon: '#38bdf8', wind: true, pool: ['drone', 'arrow', 'rocket', 'firetower'] },
    4: { id: 4, ch: 1, levelNum: 4, shortName: 'Hunter Zone', label: 'LVL 4', title: 'LEVEL 4: HUNTER ZONE', target: 15, speed: Math.round(BASE_L1_SPEED * 1.28), spawnInt: 1.45, duckInt: 1.85, skyTop: '#330816', skyBot: '#090308', city: '#260b16', neon: '#ff245b', doubleEnemies: true, pool: ['drone', 'arrow', 'rocket', 'firetower'] },
    5: { id: 5, ch: 1, levelNum: 5, shortName: 'Kraken Gate', label: 'LVL 5', title: 'LEVEL 5: KRAKEN GATE', target: 18, speed: Math.round(BASE_L1_SPEED * 1.36), spawnInt: 1.38, duckInt: 1.7, skyTop: '#240836', skyBot: '#09050e', city: '#1d0b2b', neon: '#ffd700', doubleEnemies: true, pool: ['drone', 'arrow', 'rocket', 'firetower'] },
    6: { id: 6, ch: 1, shortName: 'Shadow Kraken', label: 'BOSS 1', title: 'BOSS 1: SHADOW KRAKEN', isBoss: true, bossType: 'kraken', maxHp: 130, speed: 178, duckInt: 1.25, skyTop: '#24052e', skyBot: '#06030d', city: '#1c0726', neon: '#ff249d', cardId: 'kraken_dj', colId: 'kraken_headphones' },

    7: { id: 7, ch: 2, levelNum: 6, shortName: 'Lava Sky', label: 'LVL 6', title: 'LEVEL 6: LAVA SKY', target: 20, speed: 168, spawnInt: 1.32, duckInt: 1.58, skyTop: '#4a1404', skyBot: '#120301', city: '#2b0c04', neon: '#ff6a00', lavaRain: true, pool: ['lavaball', 'lavaball', 'firetower', 'rocket', 'drone'] },
    8: { id: 8, ch: 2, levelNum: 7, shortName: 'Frost Gale', label: 'LVL 7', title: 'LEVEL 7: FROST GALE', target: 22, speed: 176, spawnInt: 1.26, duckInt: 1.48, skyTop: '#082c4a', skyBot: '#020b14', city: '#0c2338', neon: '#6be8ff', slippery: true, pool: ['iceshard', 'iceshard', 'drone', 'rocket', 'firetower'] },
    9: { id: 9, ch: 2, levelNum: 8, shortName: 'Night Hunt', label: 'LVL 8', title: 'LEVEL 8: NIGHT HUNT', target: 24, speed: 185, spawnInt: 1.2, duckInt: 1.4, skyTop: '#050510', skyBot: '#010104', city: '#0b0b18', neon: '#b829ff', darkMode: true, timeTrial: true, pool: ['bat', 'bat', 'arrow', 'drone', 'iceshard'] },
    10: { id: 10, ch: 2, levelNum: 9, shortName: 'Obsidian Cavern', label: 'LVL 9', title: 'LEVEL 9: OBSIDIAN CAVERN', target: 26, speed: 194, spawnInt: 1.15, duckInt: 1.32, skyTop: '#2b0816', skyBot: '#090205', city: '#1d060f', neon: '#ff6a00', caves: true, timeTrial: true, pool: ['crystal', 'crystal', 'bat', 'lavaball', 'drone'] },
    11: { id: 11, ch: 2, levelNum: 10, shortName: 'Magma Core', label: 'LVL 10', title: 'LEVEL 10: MAGMA CORE', target: 28, speed: 202, spawnInt: 1.1, duckInt: 1.25, skyTop: '#3d0905', skyBot: '#0b0201', city: '#260604', neon: '#ff8800', doubleEnemies: true, timeTrial: true, pool: ['drone', 'arrow', 'rocket', 'firetower', 'lavaball', 'iceshard', 'bat'] },
    12: { id: 12, ch: 2, shortName: 'Lava Golem', label: 'BOSS 2', title: 'BOSS 2: LAVA GOLEM', isBoss: true, bossType: 'lavagolem', maxHp: 200, speed: 200, duckInt: 1.05, skyTop: '#3b0c03', skyBot: '#0d0301', city: '#260903', neon: '#ff6a00', cardId: 'goose_queen', colId: 'golden_egg' },

    13: { id: 13, ch: 3, levelNum: 11, shortName: 'Storm Clouds', label: 'LVL 11', title: 'LEVEL 11: STORM CLOUDS', target: 30, speed: 206, spawnInt: 1.1, duckInt: 1.18, skyTop: '#0b182e', skyBot: '#03060f', city: '#101f36', neon: '#38bdf8', lightning: true, timeTrial: true, pool: ['spikecloud', 'spikecloud', 'drone', 'bat', 'iceshard'] },
    14: { id: 14, ch: 3, levelNum: 12, shortName: 'Volcano Run', label: 'LVL 12', title: 'LEVEL 12: VOLCANO RUN', target: 32, speed: 212, spawnInt: 1.08, duckInt: 1.12, skyTop: '#450a03', skyBot: '#1c0301', city: '#2b0903', neon: '#ff5500', risingLava: true, timeTrial: true, pool: ['lavaball', 'spikecloud', 'firetower', 'rocket', 'drone'] },
    15: { id: 15, ch: 3, levelNum: 13, shortName: 'Mirror Gales', label: 'LVL 13', title: 'LEVEL 13: MIRROR GALES', target: 34, speed: 216, spawnInt: 1.05, duckInt: 1.08, skyTop: '#29052e', skyBot: '#07020a', city: '#1c0621', neon: '#f43f5e', mirrorMode: true, timeTrial: true, pool: ['spikecloud', 'bat', 'arrow', 'drone', 'iceshard'] },
    16: { id: 16, ch: 3, levelNum: 14, shortName: 'Tempest Vortex', label: 'LVL 14', title: 'LEVEL 14: TEMPEST VORTEX', target: 36, speed: 222, spawnInt: 1.02, duckInt: 1.04, skyTop: '#0d2629', skyBot: '#030c0e', city: '#0c1f24', neon: '#2dd4bf', tornado: true, timeTrial: true, pool: ['spikecloud', 'drone', 'rocket', 'bat', 'iceshard'] },
    17: { id: 17, ch: 3, levelNum: 15, shortName: 'Thunder Peak', label: 'LVL 15', title: 'LEVEL 15: THUNDER PEAK', target: 38, speed: 230, spawnInt: 0.96, duckInt: 1.0, skyTop: '#26042e', skyBot: '#05010a', city: '#180521', neon: '#ffd700', doubleEnemies: true, timeTrial: true, pool: ['spikecloud', 'drone', 'arrow', 'rocket', 'firetower', 'lavaball', 'iceshard', 'bat'] },
    18: { id: 18, ch: 3, shortName: 'Storm Phoenix', label: 'BOSS 3', title: 'BOSS 3: STORM PHOENIX', isBoss: true, bossType: 'phoenix', maxHp: 260, speed: 214, duckInt: 0.9, skyTop: '#1f0429', skyBot: '#070108', city: '#190421', neon: '#ff5500', cardId: 'shadow_phoenix', colId: 'phoenix_feather' },

    19: { id: 19, ch: 4, levelNum: 16, shortName: 'Crystal Rift', label: 'LVL 16', title: 'LEVEL 16: CRYSTAL RIFT', target: 40, speed: 232, spawnInt: 1.0, duckInt: 0.96, skyTop: '#200338', skyBot: '#06010f', city: '#150326', neon: '#d946ef', voidSpace: true, timeTrial: true, pool: ['laserwall', 'crystal', 'iceshard', 'bat', 'spikecloud'] },
    20: { id: 20, ch: 4, levelNum: 17, shortName: 'Neon Skyline', label: 'LVL 17', title: 'LEVEL 17: NEON SKYLINE', target: 42, speed: 240, spawnInt: 0.96, duckInt: 0.92, skyTop: '#12073b', skyBot: '#03020d', city: '#0c1138', neon: '#24f0ff', fastBuildings: true, timeTrial: true, pool: ['laserwall', 'drone', 'arrow', 'rocket', 'firetower'] },
    21: { id: 21, ch: 4, levelNum: 18, shortName: 'Sunken Prism', label: 'LVL 18', title: 'LEVEL 18: SUNKEN PRISM', target: 44, speed: 210, spawnInt: 1.0, duckInt: 0.88, skyTop: '#033047', skyBot: '#01111c', city: '#022236', neon: '#38bdf8', underwater: true, timeTrial: true, pool: ['laserwall', 'spikecloud', 'iceshard', 'drone', 'bat'] },
    22: { id: 22, ch: 4, levelNum: 19, shortName: 'Sky Citadel', label: 'LVL 19', title: 'LEVEL 19: SKY CITADEL', target: 46, speed: 245, spawnInt: 0.94, duckInt: 0.85, skyTop: '#33294d', skyBot: '#140f24', city: '#4f3e24', neon: '#ffd700', skyPalace: true, timeTrial: true, pool: ['laserwall', 'firetower', 'rocket', 'drone', 'spikecloud'] },
    23: { id: 23, ch: 4, levelNum: 20, shortName: 'Prism Nexus', label: 'LVL 20', title: 'LEVEL 20: PRISM NEXUS', target: 48, speed: 254, spawnInt: 0.9, duckInt: 0.82, skyTop: '#1c0224', skyBot: '#040008', city: '#12021a', neon: '#ff245b', finalVoid: true, doubleEnemies: true, timeTrial: true, pool: ['laserwall', 'spikecloud', 'drone', 'arrow', 'rocket', 'firetower', 'lavaball', 'iceshard', 'bat'] },
    24: { id: 24, ch: 4, shortName: 'Crystal Golem', label: 'BOSS 4', title: 'BOSS 4: CRYSTAL GOLEM', isBoss: true, bossType: 'crystalgolem', maxHp: 330, speed: 225, duckInt: 0.8, skyTop: '#160224', skyBot: '#040008', city: '#11021c', neon: '#a855f7', cardId: 'void_king', colId: 'void_crown' },

    25: { id: 25, ch: 5, levelNum: 21, shortName: 'Chaos Swamp', label: 'LVL 21', title: 'LEVEL 21: CHAOS SWAMP', target: 50, speed: 242, spawnInt: 0.96, duckInt: 0.78, skyTop: '#0a3318', skyBot: '#021206', city: '#072410', neon: '#4ade80', swamp: true, timeTrial: true, pool: ['spikecloud', 'drone', 'bat', 'toilet'] },
    26: { id: 26, ch: 5, levelNum: 22, shortName: 'Toilet Tower', label: 'LVL 22', title: 'LEVEL 22: TOILET TOWER', target: 52, speed: 248, spawnInt: 0.94, duckInt: 0.76, skyTop: '#12382b', skyBot: '#03120c', city: '#0d291f', neon: '#22c55e', swamp: true, timeTrial: true, pool: ['toilet', 'toilet', 'firetower', 'drone', 'spikecloud'] },
    27: { id: 27, ch: 5, levelNum: 23, shortName: 'Pizza Sky', label: 'LVL 23', title: 'LEVEL 23: PIZZA SKY', target: 54, speed: 254, spawnInt: 0.92, duckInt: 0.74, skyTop: '#3b2407', skyBot: '#120a02', city: '#291804', neon: '#facc15', pizzaRain: true, timeTrial: true, pool: ['toilet', 'rocket', 'arrow', 'spikecloud', 'bat'] },
    28: { id: 28, ch: 5, levelNum: 24, shortName: 'Glitch Storm', label: 'LVL 24', title: 'LEVEL 24: GLITCH STORM', target: 56, speed: 260, spawnInt: 0.9, duckInt: 0.72, skyTop: '#0c1f2e', skyBot: '#050212', city: '#160929', neon: '#24f0ff', glitchMode: true, timeTrial: true, pool: ['laserwall', 'toilet', 'drone', 'bat', 'iceshard'] },
    29: { id: 29, ch: 5, levelNum: 25, shortName: "Wavelord's Keep", label: 'LVL 25', title: "LEVEL 25: WAVELORD'S KEEP", target: 60, speed: 268, spawnInt: 0.88, duckInt: 0.68, skyTop: '#24053b', skyBot: '#06010d', city: '#1a042b', neon: '#ffd700', doubleEnemies: true, timeTrial: true, pool: ['laserwall', 'toilet', 'spikecloud', 'drone', 'rocket', 'firetower', 'bat'] },
    30: { id: 30, ch: 5, shortName: 'The Meme King', label: 'BOSS 5', title: 'BOSS 5: THE MEME KING', isBoss: true, bossType: 'memeking', maxHp: 400, speed: 240, duckInt: 0.7, skyTop: '#0b3818', skyBot: '#031206', city: '#072410', neon: '#4ade80', cardId: 'meme_king', colId: 'meme_shades' }
  };

  const TOTAL_STAGES = Object.keys(STAGES).length;
  function getChapters() {
    const map = {};
    Object.values(STAGES).forEach((st) => {
      if (!map[st.ch]) {
        const meta = (window.CHAPTER_META && window.CHAPTER_META[st.ch]) || {
          name: `Zone ${st.ch}`, artEmoji: '🐉', artBg: 'linear-gradient(135deg, #1e1b4b, #9333ea)'
        };
        map[st.ch] = { num: st.ch, ...meta, levels: [], boss: null };
      }
      if (st.isBoss) map[st.ch].boss = st;
      else map[st.ch].levels.push(st);
    });
    return Object.values(map).sort((a, b) => a.num - b.num);
  }

  let toastTimer = null;
  function showToast(msg) {
    const tb = $('toast-banner');
    tb.textContent = msg;
    tb.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => tb.classList.remove('show'), 2600);
  }

  function unlockAchievement(id) {
    if (unlockedAchievements.includes(id)) return;
    const ach = ACHIEVEMENTS.find((a) => a.id === id);
    if (!ach) return;
    unlockedAchievements.push(id);
    saveProgress();
    showToast(`🏆 ACHIEVEMENT UNLOCKED: ${ach.name}!`);
    playLevelUp();
  }

  function checkGlobalAchievements() {
    if (hoardCount >= 100) unlockAchievement('duck_saver');
    if (totalCoinsEarned >= 5000) unlockAchievement('gold_hoarder');
    if (ownedCards.length >= 3) unlockAchievement('collector');
    if (bossesBeaten.length >= 1) unlockAchievement('boss_slayer');
    if (bossesBeaten.length >= 5) unlockAchievement('boss_hunter');
    if (loreReadIds.length >= 5) unlockAchievement('story_reader');
  }

  function markLoreRead(id) {
    if (!loreReadIds.includes(id)) {
      loreReadIds.push(id);
      saveProgress();
      checkGlobalAchievements();
    }
  }

  let audioCtx = null;
  function ensureAudio() {
    if (isMuted) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playQuack() {
    const ac = ensureAudio();
    if (!ac || isMuted) return;
    const now = ac.currentTime, osc = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(215, now + 0.08);
    osc.frequency.setValueAtTime(360, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(195, now + 0.17);
    f.type = 'bandpass';
    f.frequency.setValueAtTime(920, now);
    f.Q.value = 3.2;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
    g.gain.linearRampToValueAtTime(0.15, now + 0.1);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(f); f.connect(g); g.connect(ac.destination);
    osc.start(now); osc.stop(now + 0.19);
  }

  function playHit() {
    const ac = ensureAudio();
    if (!ac || isMuted) return;
    const now = ac.currentTime, osc = ac.createOscillator(), g = ac.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.22);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
    osc.connect(g); g.connect(ac.destination);
    osc.start(now); osc.stop(now + 0.24);
  }

  function playDash() {
    const ac = ensureAudio();
    if (!ac || isMuted) return;
    const now = ac.currentTime, osc = ac.createOscillator(), g = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.14);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(g); g.connect(ac.destination);
    osc.start(now); osc.stop(now + 0.19);
  }

  function playLightningWarn() {
    const ac = ensureAudio();
    if (!ac || isMuted) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(1420, now + 0.34);
    f.type = 'bandpass';
    f.frequency.setValueAtTime(1100, now);
    f.Q.value = 2.6;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(f); f.connect(g); g.connect(ac.destination);
    osc.start(now); osc.stop(now + 0.37);
  }

  function playLevelUp() {
    const ac = ensureAudio();
    if (!ac || isMuted) return;
    const now = ac.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.085;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(g); g.connect(ac.destination);
      osc.start(t); osc.stop(t + 0.23);
    });
  }

  function playCoinChime() {
    const ac = ensureAudio();
    if (!ac || isMuted) return;
    const now = ac.currentTime;
    [880, 1318.5].forEach((freq, i) => {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sine';
      const t = now + i * 0.06;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.13, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(g); g.connect(ac.destination);
      osc.start(t); osc.stop(t + 0.17);
    });
  }

  let W = 0, H = 0, DPR = 1;
  function updateDrakeSize() {
    drake.w = Math.min(130, Math.max(76, W * 0.13));
    drake.h = Math.min(72, Math.max(44, H * 0.09));
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    updateDrakeSize();
    drake.x = Math.max(drake.minX(), Math.min(drake.maxX(), drake.x));
    drake.y = Math.max(drake.minY(), Math.min(drake.maxY(), drake.y));
    if (boss.active) {
      boss.h = H * 0.30;
      boss.baseX = Math.max(W * 0.87, W - 84);
      if (!boss.lunging) boss.x = boss.baseX;
    }
  }

  let state = 'title';
  let activeChapterNum = 1;
  let returnToOnVaultBack = 'title';
  let activeVaultTab = 'vault';
  let activeLoreTab = 'characters';
  let pendingBillingPack = null;
  let pendingStoryStage = 1;
  let storyAutoTimer = 0;
  let storyBookPage = 0;

  let currentStage = 1;
  let score = 0;
  let stageDucks = 0;
  let runDucks = 0;
  let runCoinsEarned = 0;
  let runXpEarned = 0;
  let runCreditsEarned = 0;
  let hp = 3;
  let maxHp = 3;
  let stageDamageTaken = 0;
  let elapsed = 0;
  let scrollSpeed = BASE_L1_SPEED;
  let shakeTime = 0;
  let shakePower = 0;
  let levelBannerTimer = 0;
  let comboStreak = 0;
  let comboTimer = 0;
  let shieldTimer = 0;
  let shieldSpawnTimer = 9.0;

  let windTimer = 2.8, windActive = 0, windForce = 0;
  let lightningTimer = 2.2, lavaLevel = 0, lavaDir = 1;
  let mirrored = false, mirrorCycleTimer = 6.0;
  let tornadoX = 0, tornadoPush = 0, tornadoTimer = 2.5, tornadoActive = 0;
  let finalVoidBossAttackTimer = 2.6, pizzaTimer = 2.2, glitchTimer = 3.5, glitchFlash = 0, laughRushTimer = 0;

  let joyActive = false, joyTouchId = null, joyVecX = 0, joyVecY = 0;
  const JOY_MAX_R = 36, JOY_DEADZONE = 10;
  const keys = { up: false, down: false, left: false, right: false };

  let obstacles = [], projectiles = [], ducks = [], pizzas = [], shields = [], lightnings = [], bubbles = [], voidCrystals = [];
  let particles = [], confetti = [], floatTexts = [], stars = [], skylineFar = [], skylineNear = [], clouds = [], windStreaks = [];
  let obstacleTimer = 1.2, duckTimer = 0.5, lastDuckY = 0;

  const drake = {
    x: 150, y: 250, w: 100, h: 54, vx: 0, vy: 0,
    wingPhase: 0, invuln: 0, staggerTimer: 0, trailTimer: 0,
    dashTimer: 0, dashCooldown: 0, dashDirX: 1, dashDirY: 0,
    tilt: 0, mouthGlow: 0,
    minX() { return W * 0.06; },
    maxX() { return W * 0.88; },
    minY() { return Math.max(76, H * 0.14); },
    maxY() { return H * 0.87; },
    reset() {
      updateDrakeSize();
      this.x = W * 0.24;
      this.y = Math.min(H * 0.48, this.maxY());
      this.vx = 0; this.vy = 0;
      this.wingPhase = 0; this.invuln = 0; this.staggerTimer = 0; this.trailTimer = 0;
      this.dashTimer = 0; this.dashCooldown = 0; this.dashDirX = 1; this.dashDirY = 0;
      this.tilt = 0; this.mouthGlow = 0.35;
    }
  };

  const boss = {
    active: false, type: 'kraken', x: 500, baseX: 500, y: 250, h: 180,
    hp: 100, maxHp: 100, phase: 1, animTime: 0,
    attackTimer: 1.8, specialTimer: 5.0, minionTimer: 5.0,
    burstQueue: 0, burstTimer: 0, burstSpread: false, hitFlash: 0,
    statusText: '', statusTimer: 0, moveTargetY: 250, moveTimer: 1.5,
    lungeWarnTimer: 0, lungeTimer: 0, lunging: false, spinAngle: 0,
    diveState: 'none', diveWarnY: 0, diveTimer: 0, breathWarnTimer: 0, breathGapY: 0,
    tongueWarnTimer: 0, tongueY: 0, tongueActiveTimer: 0,
    enraged50: false, rageMoveTimer: 4.5,
    reset(type, mHp) {
      this.active = true; this.type = type; this.h = H * 0.30;
      this.baseX = Math.max(W * 0.87, W - 84);
      this.x = this.baseX; this.y = H * 0.50;
      this.hp = mHp; this.maxHp = mHp; this.phase = 1; this.animTime = 0;
      this.attackTimer = 1.35; this.specialTimer = 3.8; this.minionTimer = 3.9;
      this.burstQueue = 0; this.burstTimer = 0; this.burstSpread = false; this.hitFlash = 0;
      this.statusText = type === 'kraken' ? 'SHADOW KRAKEN' : type === 'lavagolem' ? 'LAVA GOLEM' : type === 'phoenix' ? 'STORM PHOENIX' : type === 'crystalgolem' ? 'CRYSTAL GOLEM' : 'THE MEME KING';
      this.statusTimer = 2.0; this.moveTargetY = H * 0.50; this.moveTimer = 1.05;
      this.lungeWarnTimer = 0; this.lungeTimer = 0; this.lunging = false; this.spinAngle = 0;
      this.diveState = 'none'; this.diveTimer = 0; this.breathWarnTimer = 0;
      this.tongueWarnTimer = 0; this.tongueActiveTimer = 0;
      this.enraged50 = false; this.rageMoveTimer = 4.5;
    },
    getPhase() {
      const pct = this.hp / this.maxHp;
      return pct > 0.70 ? 1 : pct > 0.40 ? 2 : pct > 0.10 ? 3 : 4;
    }
  };

  window.DHD_BRIDGE = {
    getOwnedCards: () => ownedCards,
    getOwnedPosters: () => ownedPosters,
    getActiveLoreTab: () => activeLoreTab,
    getStoryBookPage: () => storyBookPage,
    setStoryBookPage: (p) => { storyBookPage = p; },
    markLoreRead,
    showToast,
    openLoreScreen: () => {
      hideAllScreens();
      $('lore-screen').classList.remove('hidden');
      if (window.renderLoreBook) window.renderLoreBook();
    }
  };

  function initBackground() {
    stars = []; skylineFar = []; skylineNear = []; clouds = []; windStreaks = []; bubbles = []; voidCrystals = [];
    for (let i = 0; i < 55; i++) {
      stars.push({ x: Math.random() * Math.max(W, 1200), y: Math.random() * Math.max(H * 0.72, 420), r: 0.7 + Math.random() * 1.7, twinkle: Math.random() * Math.PI * 2 });
    }
    let x = 0;
    while (x < 2800) {
      const w = 54 + Math.random() * 76, h = 65 + Math.random() * 135;
      skylineFar.push({ x, w, h, spire: Math.random() > 0.5 });
      x += w + 8;
    }
    x = 0;
    while (x < 2800) {
      const w = 64 + Math.random() * 88, h = 36 + Math.random() * 75;
      skylineNear.push({ x, w, h, neon: Math.random() > 0.25 });
      x += w + 16;
    }
    for (let i = 0; i < 8; i++) {
      clouds.push({ x: Math.random() * Math.max(W, 1200), y: 40 + Math.random() * Math.max(H * 0.45, 220), r: 30 + Math.random() * 35, spd: 18 + Math.random() * 24 });
    }
    for (let i = 0; i < 24; i++) {
      windStreaks.push({ x: Math.random() * Math.max(W, 900), y: Math.random() * Math.max(H, 600), len: 28 + Math.random() * 44 });
    }
    for (let i = 0; i < 26; i++) {
      bubbles.push({ x: Math.random() * Math.max(W, 900), y: Math.random() * Math.max(H, 600), r: 3 + Math.random() * 7, spd: 35 + Math.random() * 45 });
    }
    for (let i = 0; i < 14; i++) {
      voidCrystals.push({ x: Math.random() * Math.max(W, 1000), y: Math.random() * Math.max(H, 600), r: 8 + Math.random() * 14, rot: Math.random() * 6 });
    }
  }

  function saveProgress() {
    localStorage.setItem(KEYS.best, String(bestScore));
    localStorage.setItem(KEYS.hoard, String(hoardCount));
    localStorage.setItem(KEYS.coins, String(duckCoins));
    localStorage.setItem(KEYS.totalCoins, String(totalCoinsEarned));
    localStorage.setItem(KEYS.credits, String(dragonCredits));
    localStorage.setItem(KEYS.xp, String(playerXP));
    localStorage.setItem(KEYS.playerLvl, String(playerLevel));
    localStorage.setItem(KEYS.unlockedStage, String(unlockedStage));
    localStorage.setItem(KEYS.levelStars, JSON.stringify(levelStars));
    localStorage.setItem(KEYS.skinsOwned, JSON.stringify(ownedSkins));
    localStorage.setItem(KEYS.skinEquipped, equippedSkin);
    localStorage.setItem(KEYS.itemsOwned, JSON.stringify(ownedItems));
    localStorage.setItem(KEYS.collectables, JSON.stringify(ownedCollectables));
    localStorage.setItem(KEYS.cardsOwned, JSON.stringify(ownedCards));
    localStorage.setItem(KEYS.postersOwned, JSON.stringify(ownedPosters));
    localStorage.setItem(KEYS.achievements, JSON.stringify(unlockedAchievements));
    localStorage.setItem(KEYS.bossesBeaten, JSON.stringify(bossesBeaten));
    localStorage.setItem(KEYS.loreRead, JSON.stringify(loreReadIds));
    localStorage.setItem(KEYS.booster, has2XBooster ? '1' : '0');
    localStorage.setItem(KEYS.sens, String(sensitivityPct));
    localStorage.setItem(KEYS.diff, difficulty);
  }

  function addCoins(amount) {
    duckCoins += amount;
    totalCoinsEarned += amount;
    runCoinsEarned += amount;
    checkGlobalAchievements();
  }

  function awardXP(amount) {
    playerXP += amount;
    runXpEarned += amount;
    while (playerXP >= 1000) {
      playerXP -= 1000;
      playerLevel += 1;
      addCoins(50);
      dragonCredits += 5;
      runCreditsEarned += 5;
      spawnFloatText(drake.x, drake.y - drake.h, `PLAYER LVL ${playerLevel}! +50🪙 +5💎`, '#24f0ff');
      playLevelUp();
    }
    saveProgress();
  }

  function getComboMult() {
    if (comboTimer <= 0 || comboStreak < 3) return 1;
    if (comboStreak >= 12) return 4;
    if (comboStreak >= 7) return 3;
    return 2;
  }

  function updateDashButtonUI() {
    const btn = $('dash-btn');
    const txt = $('dash-btn-text');
    if (!btn || !txt) return;
    if (drake.dashCooldown > 0) {
      btn.classList.add('cooldown');
      txt.textContent = `${drake.dashCooldown.toFixed(1)}s`;
    } else {
      btn.classList.remove('cooldown');
      txt.textContent = 'DASH';
    }
  }

  function updateHUD() {
    const cfg = STAGES[currentStage] || STAGES[1];
    $('hud-lvl').textContent = cfg.label;
    $('hud-score').textContent = score;
    $('hud-ducks').textContent = cfg.isBoss ? `🦆 ${stageDucks}` : `🦆 ${stageDucks}/${cfg.target}`;
    $('hud-coins').textContent = `🪙 ${duckCoins}`;
    $('hud-credits').textContent = `💎 ${dragonCredits}`;

    const hpWrap = $('hud-hp');
    if (hpWrap.children.length !== maxHp) {
      hpWrap.innerHTML = '';
      for (let i = 0; i < maxHp; i++) {
        const d = document.createElement('div');
        d.className = 'hp-pip';
        hpWrap.appendChild(d);
      }
    }
    Array.from(hpWrap.children).forEach((pip, idx) => pip.classList.toggle('lost', idx >= hp));

    if (boss.active) {
      $('boss-bar-wrap').classList.remove('hidden');
      const pct = Math.max(0, (boss.hp / boss.maxHp) * 100);
      $('boss-hp-text').textContent = `${boss.hp} / ${boss.maxHp} HP`;
      $('boss-hp-fill').style.width = `${pct}%`;
      $('boss-hp-fill').style.background = pct > 60 ? '#22c55e' : pct > 30 ? '#ffd700' : '#ff245b';
      const ph = boss.getPhase();
      const bName = boss.type === 'kraken' ? '🐙 SHADOW KRAKEN' :
        boss.type === 'lavagolem' ? '🌋 LAVA GOLEM' :
        boss.type === 'phoenix' ? '⚡ STORM PHOENIX' :
        boss.type === 'crystalgolem' ? '💎 CRYSTAL GOLEM' : '🐸 THE MEME KING';
      $('boss-phase-label').textContent = ph === 1 ? `${bName} (PHASE 1)` : ph === 2 ? `${bName} (HYPE!)` : ph === 3 ? `${bName} (RAGE!!)` : `${bName} (MELTDOWN!)`;
    } else {
      $('boss-bar-wrap').classList.add('hidden');
    }

    const cm = getComboMult();
    $('combo-pill').classList.toggle('hidden', !(state === 'playing' && comboTimer > 0 && cm > 1));
    if (comboTimer > 0 && cm > 1) $('combo-pill').textContent = `🔥 COMBO x${cm} (${Math.ceil(comboTimer)}s)`;

    $('shield-pill').classList.toggle('hidden', !(state === 'playing' && shieldTimer > 0));
    if (shieldTimer > 0) $('shield-pill').textContent = `🛡️ SHIELD (${Math.ceil(shieldTimer)}s)`;

    $('timer-pill').classList.toggle('hidden', !(state === 'playing' && cfg.timeTrial));
    if (cfg.timeTrial) {
      $('timer-pill').textContent = `⏱ ${elapsed.toFixed(1)}s / 60s`;
      $('timer-pill').style.borderColor = elapsed <= 60 ? '#24f0ff' : '#ff245b';
      $('timer-pill').style.color = elapsed <= 60 ? '#24f0ff' : '#ff9ec0';
    }

    $('mirror-pill').classList.toggle('hidden', !(state === 'playing' && cfg.mirrorMode && mirrored));
    if (mirrored) $('mirror-pill').textContent = `🪞 MIRRORED! (${Math.ceil(mirrorCycleTimer)}s)`;

    $('menu-player-lvl').textContent = `PLAYER LVL ${playerLevel}`;
    $('menu-xp-text').textContent = `${playerXP} / 1000 XP`;
    $('menu-xp-fill').style.width = `${Math.min(100, (playerXP / 1000) * 100)}%`;
    updateDashButtonUI();
  }

  function renderDifficultyBtns() {
    document.querySelectorAll('.diff-btn').forEach((b) => b.classList.toggle('active', b.dataset.diff === difficulty));
  }

  function renderStarsText(c) {
    return '★'.repeat(c) + '☆'.repeat(3 - c);
  }

  function renderStagesHub() {
    const list = $('chapters-list');
    list.innerHTML = '';
    getChapters().forEach((ch) => {
      const firstStageId = ch.levels[0]?.id || 1;
      const unlocked = unlockedStage >= firstStageId;
      const minLvl = ch.levels[0]?.levelNum || 1;
      const maxLvl = ch.levels[ch.levels.length - 1]?.levelNum || minLvl;
      const maxStars = ch.levels.length * 3;
      let earnedStars = 0;
      ch.levels.forEach((lv) => { earnedStars += (levelStars[lv.id] || 0); });
      const pct = maxStars > 0 ? Math.round((earnedStars / maxStars) * 100) : 0;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'chapter-card' + (unlocked ? '' : ' locked');
      card.disabled = !unlocked;
      card.innerHTML = `<div class="chapter-art" style="background:${ch.artBg}"><span>${unlocked ? ch.artEmoji : '🔒'}</span></div><div class="chapter-info"><div class="chapter-name">Chapter ${ch.num}: ${ch.name}</div><div class="chapter-meta"><span>Levels ${minLvl}–${maxLvl}</span><span style="color:var(--gold);">★ ${earnedStars}/${maxStars}</span></div><div class="chapter-bar-track"><div class="chapter-bar-fill" style="width:${pct}%"></div></div></div>`;
      card.addEventListener('click', () => { if (unlocked) openChapterScreen(ch.num); });
      list.appendChild(card);
    });
  }

  function openChapterScreen(chNum) {
    activeChapterNum = chNum;
    const ch = getChapters().find((c) => c.num === chNum);
    if (!ch) return;
    hideAllScreens();
    $('chapter-screen').classList.remove('hidden');
    $('chapter-screen-title').textContent = `CHAPTER ${ch.num}`;
    $('chapter-screen-sub').textContent = ch.name;
    const grid = $('chapter-levels-grid');
    grid.innerHTML = '';
    ch.levels.forEach((lv) => {
      const unlocked = unlockedStage >= lv.id;
      const stars = levelStars[lv.id] || 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-btn' + (unlocked ? '' : ' locked');
      btn.disabled = !unlocked;
      btn.innerHTML = `<span class="stage-btn-title">Level ${lv.levelNum}: ${unlocked ? lv.shortName : 'Locked'}</span><span class="stage-btn-stars">${unlocked ? renderStarsText(stars) : '🔒'}</span>`;
      btn.addEventListener('click', () => { if (unlocked) launchWithStoryCheck(lv.id, true); });
      grid.appendChild(btn);
    });
    if (ch.boss) {
      const bossUnlocked = unlockedStage >= ch.boss.id;
      const bossCleared = unlockedStage > ch.boss.id;
      const bBtn = $('chapter-boss-btn');
      bBtn.className = 'boss-stage-btn' + (bossUnlocked ? '' : ' locked');
      bBtn.disabled = !bossUnlocked;
      bBtn.textContent = bossUnlocked ? `👑 BOSS: ${ch.boss.shortName}${bossCleared ? ' (✓ DEFEATED)' : ''}` : `🔒 BOSS: ${ch.boss.shortName} (BEAT LVL ${ch.levels[ch.levels.length - 1].levelNum})`;
      bBtn.onclick = () => { if (bossUnlocked) startStage(ch.boss.id, true); };
    }
  }

  function hideAllScreens() {
    [
      'title-screen', 'stages-screen', 'chapter-screen', 'lore-screen', 'settings-screen',
      'story-screen', 'pause-screen', 'levelup-screen', 'gameover-screen', 'victory-screen',
      'hoard-screen', 'collectable-modal'
    ].forEach((id) => $(id).classList.add('hidden'));
  }

  function resetJoystickVisual() {
    joyActive = false;
    joyTouchId = null;
    joyVecX = 0;
    joyVecY = 0;
    $('joy-knob').style.transform = 'translate(0px, 0px)';
  }

  function showTitleMenu() {
    state = 'title';
    boss.active = false;
    $('pause-btn').classList.add('hidden');
    $('dash-btn').classList.add('hidden');
    $('wind-banner').classList.add('hidden');
    $('mirror-pill').classList.add('hidden');
    $('joystick-wrap').classList.add('hidden');
    resetJoystickVisual();
    hideAllScreens();
    renderDifficultyBtns();
    updateHUD();
    $('title-screen').classList.remove('hidden');
  }

  function spawnParticles(x, y, color, count, speed = 150) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = (0.25 + Math.random() * 0.9) * speed;
      particles.push({
        x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
        life: 0.32 + Math.random() * 0.34, maxLife: 0.66,
        size: 2.0 + Math.random() * 3.4, color
      });
    }
  }

  function spawnFloatText(x, y, text, color = '#ffd700') {
    floatTexts.push({ x, y, text, color, life: 1.0, maxLife: 1.0 });
  }

  function spawnConfetti() {
    confetti = [];
    const colors = ['#ffd700', '#b829ff', '#24f0ff', '#ff245b', '#ffffff'];
    for (let i = 0; i < 120; i++) {
      confetti.push({
        x: Math.random() * W, y: -20 - Math.random() * H * 0.6,
        vx: (Math.random() - 0.5) * 140, vy: 90 + Math.random() * 170,
        rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 8,
        w: 6 + Math.random() * 7, h: 4 + Math.random() * 6, color: colors[i % colors.length]
      });
    }
  }

  function launchWithStoryCheck(stageNum, resetRunStats) {
    const cfg = STAGES[stageNum];
    if (!cfg) return;
    const isChapterStart = stageNum === 1 || stageNum === 7 || stageNum === 13 || stageNum === 19 || stageNum === 25;
    if (isChapterStart && window.loreData && window.loreData.storybook) {
      const sb = window.loreData.storybook[cfg.ch - 1] || window.loreData.storybook[0];
      state = 'story';
      pendingStoryStage = stageNum;
      storyAutoTimer = 4.0;
      $('story-ch-title').textContent = sb.title;
      $('story-lore-text').textContent = sb.text;
      $('story-boss-note').textContent = `Chapter ${cfg.ch} — Difficulty: ${difficulty.toUpperCase()}`;
      $('story-cutscene-img').innerHTML = sb.img && sb.img !== 'IMAGE_PLACEHOLDER' ? `<img src="${sb.img}" alt="" />` : '<span>🖼️ IMAGE PLACEHOLDER</span>';
      $('story-continue-btn').textContent = 'TAP TO CONTINUE (4s)';
      hideAllScreens();
      $('story-screen').classList.remove('hidden');
      $('story-screen').dataset.resetStats = resetRunStats ? '1' : '0';
      return;
    }
    startStage(stageNum, resetRunStats);
  }

  function startStage(stageNum, resetRunStats = false) {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    ensureAudio();
    currentStage = stageNum;
    const cfg = STAGES[currentStage] || STAGES[1];
    if (resetRunStats) {
      score = 0; runDucks = 0; runCoinsEarned = 0; runXpEarned = 0; runCreditsEarned = 0;
    }
    maxHp = difficulty === 'chill' ? 5 : difficulty === 'hard' ? 1 : 3;
    const speedMult = difficulty === 'chill' ? 0.78 : difficulty === 'hard' ? 1.22 : 1.0;
    state = 'playing';
    stageDucks = 0;
    hp = maxHp;
    stageDamageTaken = 0;
    elapsed = 0;
    scrollSpeed = Math.round(cfg.speed * speedMult);
    levelBannerTimer = 2.0;
    comboStreak = 0; comboTimer = 0;
    shieldTimer = 0; shieldSpawnTimer = 8.0;
    obstacles = []; projectiles = []; ducks = []; pizzas = []; shields = []; lightnings = [];
    particles = []; confetti = []; floatTexts = [];
    obstacleTimer = 0.95; duckTimer = 0.85; lastDuckY = 0;
    windTimer = 2.6; windActive = 0; windForce = 0; lightningTimer = 2.0;
    lavaLevel = cfg.risingLava ? 28 : 0; lavaDir = 1;
    mirrored = false; mirrorCycleTimer = 5.0;
    tornadoTimer = 2.5; tornadoActive = 0; tornadoPush = 0; tornadoX = W * 0.65;
    finalVoidBossAttackTimer = 2.8; pizzaTimer = 2.0; glitchTimer = 3.2; glitchFlash = 0; laughRushTimer = 0;
    keys.up = keys.down = keys.left = keys.right = false;
    resetJoystickVisual();
    drake.reset();
    if (cfg.isBoss) boss.reset(cfg.bossType, cfg.maxHp);
    else boss.active = false;
    hideAllScreens();
    $('pause-btn').classList.remove('hidden');
    $('dash-btn').classList.remove('hidden');
    $('joystick-wrap').classList.remove('hidden');
    $('wind-banner').classList.add('hidden');
    $('mirror-pill').classList.add('hidden');
    updateHUD();
  }

  function triggerDash() {
    if (state !== 'playing' || drake.dashCooldown > 0 || drake.dashTimer > 0) return;
    let dx = joyVecX, dy = joyVecY;
    const kx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const ky = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
    if (kx !== 0 || ky !== 0) { dx = kx; dy = ky; }
    const mag = Math.hypot(dx, dy);
    if (mag > 0.1) { dx /= mag; dy /= mag; }
    else { dx = 1; dy = 0; }
    drake.dashDirX = dx;
    drake.dashDirY = dy;
    drake.dashTimer = 0.22;
    drake.dashCooldown = 2.5;
    drake.invuln = Math.max(drake.invuln, 0.3);
    drake.mouthGlow = 1.0;
    playDash();
    spawnParticles(drake.x, drake.y, '#ff7b00', 18, 220);
    spawnFloatText(drake.x, drake.y - 26, '🔥 DASH!', '#ffae00');
    updateDashButtonUI();
  }

  function spawnSingleEnemy(kind, yOverride = null) {
    const minPlayY = drake.minY();
    const maxPlayY = Math.min(H * 0.80, drake.maxY());
    const activeLasers = obstacles.filter((o) => o.kind === 'laserwall' && o.baseX + o.w > -40);
    const activePillars = obstacles.filter((o) => (o.kind === 'firetower' || o.kind === 'crystal') && o.x + o.w > W * 0.15);

    if (kind === 'toilet') {
      obstacles.push({ kind: 'toilet', x: W + 50, y: yOverride ?? (minPlayY + Math.random() * Math.max(40, maxPlayY - minPlayY)), w: 42, h: 46, rot: 0, speedMult: 1.05 });
    } else if (kind === 'laserwall') {
      const hasTopPillar = activePillars.some((p) => p.fromTop);
      const hasBotPillar = activePillars.some((p) => !p.fromTop);
      if (hasTopPillar && hasBotPillar) {
        spawnSingleEnemy('drone', yOverride);
        return;
      }
      const gapAtTop = hasTopPillar ? false : (hasBotPillar ? true : Math.random() < 0.5);
      const minPlayableGap = Math.max(114, drake.h * 2.1);
      const neededGap = gapAtTop
        ? Math.max(132, drake.minY() + minPlayableGap)
        : Math.max(132, (H - drake.maxY()) + minPlayableGap);
      const gapSize = Math.min(H - 92, Math.max(132, drake.h * 2.3, neededGap));
      obstacles.push({ kind: 'laserwall', x: W + 55, baseX: W + 55, w: 18, gapAtTop, gapSize, oscPhase: Math.random() * Math.PI * 2 });
    } else if (kind === 'drone') {
      obstacles.push({ kind: 'drone', x: W + 45, y: yOverride ?? (minPlayY + Math.random() * Math.max(40, maxPlayY - minPlayY)), r: 21, speedMult: 1.05, rotorPhase: 0 });
    } else if (kind === 'arrow') {
      obstacles.push({ kind: 'arrow', x: W + 24, y: yOverride ?? Math.max(minPlayY, Math.min(maxPlayY, drake.y + (Math.random() - 0.5) * 110)), w: 46, h: 10, warnTime: 0.48, speedMult: 1.8 });
    } else if (kind === 'rocket') {
      obstacles.push({ kind: 'rocket', x: W + 55, y: yOverride ?? (minPlayY + Math.random() * Math.max(40, maxPlayY - minPlayY)), w: 62, h: 24, speedMult: 1.18 });
    } else if (kind === 'firetower') {
      const hasTopGapLaser = activeLasers.some((l) => l.gapAtTop);
      const hasBotGapLaser = activeLasers.some((l) => !l.gapAtTop);
      if (hasTopGapLaser && hasBotGapLaser) {
        spawnSingleEnemy('drone', yOverride);
        return;
      }
      const fromTop = hasTopGapLaser ? false : (hasBotGapLaser ? true : Math.random() < 0.45);
      const minGap = Math.max(156, drake.h * 2.7);
      let maxTowerH = Math.max(70, Math.min(H * 0.35, H - minGap - 75));
      if (hasTopGapLaser) {
        const maxGap = Math.max(...activeLasers.filter((l) => l.gapAtTop).map((l) => l.gapSize));
        maxTowerH = Math.min(maxTowerH, Math.max(0, H - maxGap - 16));
      } else if (hasBotGapLaser) {
        const maxGap = Math.max(...activeLasers.filter((l) => !l.gapAtTop).map((l) => l.gapSize));
        maxTowerH = Math.min(maxTowerH, Math.max(0, H - maxGap - 16));
      }
      if (maxTowerH < 56) {
        spawnSingleEnemy('drone', yOverride);
        return;
      }
      const towerH = Math.max(56, Math.min(maxTowerH, 92 + Math.random() * 76));
      obstacles.push({ kind: 'firetower', x: W + 65, y: fromTop ? 0 : H - towerH, w: 58, h: towerH, fromTop, fireTimer: 1.25 });
    } else if (kind === 'lavaball') {
      obstacles.push({ kind: 'lavaball', x: W * (0.55 + Math.random() * 0.42), y: -25, vx: -scrollSpeed * 0.85, vy: 140, r: 20 });
    } else if (kind === 'iceshard') {
      const fh = Math.random() < 0.5;
      obstacles.push({ kind: 'iceshard', x: W + 45, y: fh ? minPlayY : maxPlayY, vx: -scrollSpeed * 1.12, vy: fh ? 130 : -130, r: 20, rot: 0 });
    } else if (kind === 'bat') {
      const by = minPlayY + Math.random() * Math.max(40, maxPlayY - minPlayY);
      obstacles.push({ kind: 'bat', x: W + 45, baseY: by, y: by, r: 19, phase: Math.random() * Math.PI * 2, amp: Math.min(76, (maxPlayY - minPlayY) * 0.28), speedMult: 1.08 });
    } else if (kind === 'crystal') {
      if (activeLasers.length > 0) {
        const hasTopGapLaser = activeLasers.some((l) => l.gapAtTop);
        const hasBotGapLaser = activeLasers.some((l) => !l.gapAtTop);
        if (hasTopGapLaser && hasBotGapLaser) {
          spawnSingleEnemy('iceshard', yOverride);
          return;
        }
        const maxGap = Math.max(...activeLasers.map((l) => l.gapSize));
        const maxSpireH = Math.min(H * 0.36, H - maxGap - 16);
        if (maxSpireH < 52) {
          spawnSingleEnemy('iceshard', yOverride);
          return;
        }
        const spireH = Math.max(52, Math.min(maxSpireH, 70 + Math.random() * Math.max(20, maxSpireH - 70)));
        if (hasTopGapLaser) {
          obstacles.push({ kind: 'crystal', x: W + 60, y: H - spireH, w: 50, h: spireH, fromTop: false });
        } else {
          obstacles.push({ kind: 'crystal', x: W + 60, y: 0, w: 50, h: spireH, fromTop: true });
        }
        return;
      }
      const minGap = Math.max(drake.h * 2.3, 130);
      const avail = H - minGap - 70;
      const topH = Math.max(55, Math.min(avail - 55, 65 + Math.random() * Math.max(40, avail - 90)));
      const botH = Math.max(55, avail - topH);
      obstacles.push({ kind: 'crystal', x: W + 60, y: 0, w: 50, h: topH, fromTop: true });
      obstacles.push({ kind: 'crystal', x: W + 60, y: H - botH, w: 50, h: botH, fromTop: false });
    } else if (kind === 'spikecloud') {
      obstacles.push({ kind: 'spikecloud', x: W + 50, y: yOverride ?? (minPlayY + 24 + Math.random() * Math.max(40, maxPlayY - minPlayY - 48)), r: 26, speedMult: 0.92, stationary: false });
    }
  }

  function spawnObstacle() {
    const cfg = STAGES[currentStage] || STAGES[1];
    const kind = cfg.pool[Math.floor(Math.random() * cfg.pool.length)];
    spawnSingleEnemy(kind);
    if (cfg.doubleEnemies && (kind === 'arrow' || kind === 'drone' || kind === 'bat' || kind === 'toilet')) {
      const last = obstacles[obstacles.length - 1];
      spawnSingleEnemy(kind, last.y > H * 0.5 ? Math.max(drake.minY(), last.y - 115) : Math.min(H * 0.80, last.y + 115));
    }
  }

  function isPointBlockedByObstacle(px, py) {
    const pad = 34;
    for (const o of obstacles) {
      if (o.kind === 'firetower' || o.kind === 'crystal') {
        if (px > o.x - pad && px < o.x + o.w + pad && py > o.y - pad && py < o.y + o.h + pad) return true;
      } else if (o.kind === 'laserwall') {
        if (Math.abs(px - o.x) < 48) return true;
      } else if (o.r) {
        if (Math.hypot(px - o.x, py - o.y) < o.r + pad) return true;
      }
    }
    return boss.active && px >= W * 0.72;
  }

  function spawnDuckLine() {
    const cfg = STAGES[currentStage] || STAGES[1];
    const minPlayY = drake.minY() + 18;
    const maxPlayY = Math.min(H * 0.78, (cfg.risingLava ? H - lavaLevel - 45 : drake.maxY() - 14));
    const safeMaxY = Math.max(minPlayY + 48, maxPlayY);
    const spanY = safeMaxY - minPlayY;
    const minLaneSep = Math.max(52, spanY * 0.28);

    const pickSpreadY = () => {
      let bestY = minPlayY + (0.12 + Math.random() * 0.76) * spanY;
      for (let attempt = 0; attempt < 6; attempt++) {
        const cand = minPlayY + (0.10 + Math.random() * 0.80) * spanY;
        if (!lastDuckY || Math.abs(cand - lastDuckY) >= minLaneSep) {
          bestY = cand;
          break;
        }
      }
      return bestY;
    };

    if (cfg.isBoss) {
      if (ducks.length >= 3) return;
      for (let attempt = 0; attempt < 6; attempt++) {
        const dx = W * (0.34 + Math.random() * 0.36);
        const dy = pickSpreadY();
        const tooClose = ducks.some((d) => Math.hypot(dx - d.x, dy - d.baseY) < 125);
        if (!tooClose && !isPointBlockedByObstacle(dx, dy)) {
          lastDuckY = dy;
          ducks.push({ x: dx, baseY: dy, y: dy, r: 17, phase: Math.random() * Math.PI * 2, shades: Math.random() < 0.45, bossDrift: true });
          return;
        }
      }
      return;
    }

    const minHorizGap = Math.max(150, scrollSpeed * 0.70);
    let dx = W + 52;
    for (const d of ducks) {
      if (Math.abs(dx - d.x) < minHorizGap) dx = Math.max(dx, d.x + minHorizGap);
    }
    dx = Math.min(dx, W + 240);

    let dy = pickSpreadY();
    if (isPointBlockedByObstacle(dx, dy)) {
      const altY = dy > (minPlayY + safeMaxY) * 0.5 ? minPlayY + spanY * 0.18 : safeMaxY - spanY * 0.18;
      if (!isPointBlockedByObstacle(dx, altY)) dy = altY;
    }
    if (!isPointBlockedByObstacle(dx, dy)) {
      lastDuckY = dy;
      ducks.push({ x: dx, baseY: dy, y: dy, r: 17, phase: Math.random() * Math.PI * 2, shades: Math.random() < 0.35 });
      if (obstacleTimer > 0.75) obstacleTimer = 0.55;
    }
  }

  function awardNearMiss(entity) {
    if (entity.nearMissed || drake.invuln > 0) return;
    entity.nearMissed = true;
    score += 25;
    addCoins(2);
    comboStreak += 1;
    if (comboStreak >= 3) comboTimer = Math.max(comboTimer, 8.0);
    if (score > bestScore) bestScore = score;
    spawnParticles(drake.x, drake.y, '#24f0ff', 10, 180);
    spawnFloatText(drake.x, drake.y - 28, '⚡ NEAR MISS! +25', '#24f0ff');
    playCoinChime();
    updateHUD();
  }

  function hitDrake() {
    if (drake.invuln > 0 || state !== 'playing') return;
    if (shieldTimer > 0) {
      shieldTimer = 0;
      drake.invuln = 0.9;
      shakeTime = 0.18;
      shakePower = 6;
      spawnParticles(drake.x, drake.y, '#38bdf8', 22, 240);
      spawnFloatText(drake.x, drake.y - 24, 'SHIELD BLOCKED!', '#38bdf8');
      playCoinChime();
      updateHUD();
      return;
    }
    hp -= 1;
    stageDamageTaken += 1;
    comboStreak = 0;
    comboTimer = 0;
    updateHUD();
    playHit();
    $('damage-flash').style.opacity = '1';
    setTimeout(() => { $('damage-flash').style.opacity = '0'; }, 140);
    drake.invuln = 1.35;
    drake.staggerTimer = 0.35;
    shakeTime = 0.3;
    shakePower = 9;
    spawnParticles(drake.x, drake.y, '#ff245b', 18, 220);
    spawnFloatText(drake.x, drake.y - 24, 'OUCH!', '#ff245b');
    if (hp <= 0) endGame();
  }

  function triggerLevelUp() {
    state = 'levelup';
    $('pause-btn').classList.add('hidden');
    $('dash-btn').classList.add('hidden');
    $('joystick-wrap').classList.add('hidden');
    resetJoystickVisual();
    $('wind-banner').classList.add('hidden');
    $('mirror-pill').classList.add('hidden');
    playLevelUp();

    const clearedCfg = STAGES[currentStage];
    const earnedStars = stageDamageTaken === 0 ? 3 : (stageDamageTaken === 1 ? 2 : 1);
    levelStars[currentStage] = Math.max(levelStars[currentStage] || 0, earnedStars);
    $('levelup-stars').textContent = renderStarsText(earnedStars);

    let bonusCoins = 0;
    const bonusBox = $('levelup-bonuses');
    bonusBox.innerHTML = '';
    if (stageDamageTaken === 0) {
      bonusCoins += 100;
      bonusBox.innerHTML += '<span class="bonus-tag">✨ FLAWLESS! +100 🪙</span>';
      unlockAchievement('untouchable');
    }
    if (clearedCfg.timeTrial && elapsed <= 60) {
      bonusCoins += 200;
      bonusBox.innerHTML += `<span class="bonus-tag">⏱ UNDER 60s (${elapsed.toFixed(1)}s)! +200 🪙</span>`;
    }
    if (currentStage === 1) unlockAchievement('first_flight');
    if (currentStage === 29) unlockAchievement('wavelord_legend');
    addCoins(bonusCoins);
    dragonCredits += 5;
    runCreditsEarned += 5;
    awardXP(100);
    if (currentStage + 1 > unlockedStage && currentStage < TOTAL_STAGES) unlockedStage = currentStage + 1;
    saveProgress();
    updateHUD();

    $('levelup-subtitle').textContent = `${clearedCfg.title} Cleared!`;
    const nextCfg = STAGES[currentStage + 1];
    if (nextCfg) {
      $('levelup-desc').textContent = `+5 Credits & +100 XP! Next: ${nextCfg.title}`;
      $('next-level-btn').textContent = nextCfg.isBoss ? `FIGHT ${nextCfg.shortName.toUpperCase()}!` : 'NEXT LEVEL';
      $('next-level-btn').classList.remove('hidden');
    } else {
      $('levelup-desc').textContent = '+5 Credits & +100 XP!';
      $('next-level-btn').classList.add('hidden');
    }
    $('levelup-screen').classList.remove('hidden');
  }

  function triggerVictory() {
    state = 'victory';
    const bossType = boss.type;
    const cfg = STAGES[currentStage];
    boss.active = false;
    $('pause-btn').classList.add('hidden');
    $('dash-btn').classList.add('hidden');
    $('joystick-wrap').classList.add('hidden');
    resetJoystickVisual();
    $('boss-bar-wrap').classList.add('hidden');

    if (currentStage + 1 > unlockedStage && currentStage < TOTAL_STAGES) unlockedStage = currentStage + 1;
    if (!bossesBeaten.includes(bossType)) bossesBeaten.push(bossType);
    if (cfg.cardId && !ownedCards.includes(cfg.cardId)) ownedCards.push(cfg.cardId);
    const posterId = 'p' + cfg.ch;
    if (!ownedPosters.includes(posterId)) ownedPosters.push(posterId);
    const droppedCol = (cfg.colId && window.COLLECTABLES) ? window.COLLECTABLES[cfg.colId] : null;
    if (droppedCol && !ownedCollectables.includes(droppedCol.id)) ownedCollectables.push(droppedCol.id);

    if (bossType === 'kraken') {
      addCoins(500); dragonCredits += 20; runCreditsEarned += 20; awardXP(500);
      $('victory-headline').textContent = 'YOU BEAT SHADOW KRAKEN! +500 Duck Coins';
      $('victory-sub').textContent = 'Unlocked: Shadow Kraken Card, Farm Poster & Chapter 2!';
      $('victory-next-btn').textContent = 'PLAY CHAPTER 2';
      $('victory-next-btn').dataset.next = '7';
    } else if (bossType === 'lavagolem') {
      addCoins(1000); dragonCredits += 50; runCreditsEarned += 50;
      if (!ownedSkins.includes('golden')) ownedSkins.push('golden');
      equippedSkin = 'golden';
      awardXP(1000);
      $('victory-headline').textContent = 'YOU BEAT LAVA GOLEM! +1000 Duck Coins';
      $('victory-sub').textContent = 'Unlocked: Lava Golem Card, Forge Poster, Obsidian Gold Skin & Chapter 3!';
      $('victory-next-btn').textContent = 'PLAY CHAPTER 3';
      $('victory-next-btn').dataset.next = '13';
    } else if (bossType === 'phoenix') {
      addCoins(1500); dragonCredits += 75; runCreditsEarned += 75;
      if (!ownedSkins.includes('phoenix')) ownedSkins.push('phoenix');
      equippedSkin = 'phoenix';
      awardXP(1500);
      $('victory-headline').textContent = 'YOU BEAT STORM PHOENIX! +1500 Duck Coins';
      $('victory-sub').textContent = 'Unlocked: Storm Phoenix Card, Sky Poster, Phoenix Skin & Chapter 4!';
      $('victory-next-btn').textContent = 'PLAY CHAPTER 4';
      $('victory-next-btn').dataset.next = '19';
    } else if (bossType === 'crystalgolem') {
      addCoins(2000); dragonCredits += 100; runCreditsEarned += 100;
      if (!ownedSkins.includes('voiddragon')) ownedSkins.push('voiddragon');
      equippedSkin = 'voiddragon';
      awardXP(2000);
      $('victory-headline').textContent = 'YOU BEAT CRYSTAL GOLEM! +2000 Duck Coins';
      $('victory-sub').textContent = 'Unlocked: Crystal Golem Card, Rift Poster, Crystal Wyrm Skin & Chapter 5!';
      $('victory-next-btn').textContent = 'PLAY CHAPTER 5';
      $('victory-next-btn').dataset.next = '25';
    } else {
      addCoins(2500); dragonCredits += 120; runCreditsEarned += 120; awardXP(2500);
      $('victory-headline').textContent = 'YOU BEAT THE MEME KING! +2500 Duck Coins';
      $('victory-sub').textContent = 'Bonus: +120 Credits, +2500 XP, Meme King Card & Chaos Swamp Poster!';
      $('victory-next-btn').textContent = 'REMATCH MEME KING';
      $('victory-next-btn').dataset.next = '30';
    }

    checkGlobalAchievements();
    saveProgress();
    updateHUD();
    playLevelUp();
    spawnConfetti();
    for (let i = 0; i < 12; i++) {
      ducks.push({ x: boss.x + (Math.random() - 0.5) * 90, baseY: boss.y + (Math.random() - 0.5) * 90, y: boss.y, r: 16, phase: i, shades: true });
    }
    if (droppedCol) {
      $('col-popup-icon').textContent = droppedCol.icon;
      $('col-popup-name').textContent = droppedCol.name;
      $('col-popup-lore').textContent = `"${droppedCol.lore}"`;
      $('collectable-modal').classList.remove('hidden');
    } else {
      $('victory-screen').classList.remove('hidden');
    }
  }

  function endGame() {
    state = 'gameover';
    keys.up = keys.down = keys.left = keys.right = false;
    $('pause-btn').classList.add('hidden');
    $('dash-btn').classList.add('hidden');
    $('joystick-wrap').classList.add('hidden');
    resetJoystickVisual();
    $('wind-banner').classList.add('hidden');
    $('mirror-pill').classList.add('hidden');
    if (score > bestScore) bestScore = score;
    saveProgress();
    $('go-score').textContent = score;
    $('go-ducks').textContent = runDucks;
    $('go-coins').textContent = `+${runCoinsEarned}`;
    $('go-xp').textContent = `+${runXpEarned}`;
    $('go-credits').textContent = `+${runCreditsEarned}`;
    $('go-best').textContent = bestScore;
    $('gameover-screen').classList.remove('hidden');
  }

  function getHoardRank(count) {
    if (count === 0) return 'BROKE WYRM';
    if (count < 20) return 'ALLEY QUACKER';
    if (count < 50) return 'NEON DUCK THIEF';
    if (count < 120) return 'ANTI-GOLD MENACE';
    if (count < 250) return 'CERTIFIED DUCK LORD';
    return 'SUPREME RUBBER OVERLORD';
  }

  function openVault(fromScreen) {
    returnToOnVaultBack = fromScreen;
    hideAllScreens();
    $('hoard-screen').classList.remove('hidden');
    renderVaultUI();
  }

  function renderVaultUI() {
    $('hoard-rank').textContent = `RANK: ${getHoardRank(hoardCount)}`;
    $('vault-coins').textContent = `🪙 ${duckCoins}`;
    $('vault-credits').textContent = `💎 ${dragonCredits}`;
    drawHoardVault();
    document.querySelectorAll('.vault-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === activeVaultTab));
    const grid = $('vault-grid');
    grid.innerHTML = '';

    if (activeVaultTab === 'vault') {
      Object.values(SKINS).filter((s) => s.currency === 'coins').forEach((sk) => {
        const owned = ownedSkins.includes(sk.id), equipped = equippedSkin === sk.id;
        const card = document.createElement('div');
        card.className = 'vault-card' + (equipped ? ' equipped' : '');
        card.innerHTML = `<div class="vault-head"><span class="skin-swatch" style="background:linear-gradient(135deg,${sk.body},${sk.glow})"></span><span>${sk.name}</span></div><div class="vault-desc">${sk.desc}</div>`;
        const btn = document.createElement('button');
        btn.type = 'button';
        if (equipped) {
          btn.className = 'vault-btn active'; btn.textContent = 'EQUIPPED';
        } else if (owned) {
          btn.className = 'vault-btn'; btn.textContent = 'EQUIP';
          btn.onclick = () => { equippedSkin = sk.id; saveProgress(); playCoinChime(); renderVaultUI(); };
        } else {
          btn.className = 'vault-btn buy'; btn.textContent = `BUY (${sk.cost} 🪙)`; btn.disabled = duckCoins < sk.cost;
          btn.onclick = () => {
            if (duckCoins < sk.cost) return;
            duckCoins -= sk.cost; ownedSkins.push(sk.id); equippedSkin = sk.id;
            saveProgress(); updateHUD(); playLevelUp(); renderVaultUI();
          };
        }
        card.appendChild(btn);
        grid.appendChild(card);
      });
    } else if (activeVaultTab === 'premium') {
      Object.values(SKINS).filter((s) => s.currency !== 'coins').forEach((sk) => {
        const owned = ownedSkins.includes(sk.id), equipped = equippedSkin === sk.id;
        const card = document.createElement('div');
        card.className = 'vault-card' + (equipped ? ' equipped' : '');
        card.innerHTML = `<div class="vault-head"><span class="skin-swatch" style="background:linear-gradient(135deg,${sk.body},${sk.glow})"></span><span>${sk.name}</span></div><div class="vault-desc">${sk.desc}</div>`;
        const btn = document.createElement('button');
        btn.type = 'button';
        if (equipped) {
          btn.className = 'vault-btn active'; btn.textContent = 'EQUIPPED';
        } else if (owned) {
          btn.className = 'vault-btn'; btn.textContent = 'EQUIP';
          btn.onclick = () => { equippedSkin = sk.id; saveProgress(); playCoinChime(); renderVaultUI(); };
        } else if (sk.currency === 'boss3' || sk.currency === 'boss4') {
          btn.className = 'vault-btn'; btn.textContent = sk.currency === 'boss3' ? 'BEAT BOSS 3' : 'BEAT BOSS 4'; btn.disabled = true;
        } else {
          btn.className = 'vault-btn credit-buy'; btn.textContent = `BUY (${sk.cost} 💎)`; btn.disabled = dragonCredits < sk.cost;
          btn.onclick = () => {
            if (dragonCredits < sk.cost) return;
            dragonCredits -= sk.cost; ownedSkins.push(sk.id); equippedSkin = sk.id;
            saveProgress(); updateHUD(); playLevelUp(); renderVaultUI();
          };
        }
        card.appendChild(btn);
        grid.appendChild(card);
      });
      const bCard = document.createElement('div');
      bCard.className = 'vault-card' + (has2XBooster ? ' equipped' : '');
      bCard.style.gridColumn = 'span 2';
      bCard.innerHTML = `<div class="vault-head"><span>⚡ 2X Duck Coins &amp; XP Booster</span></div><div class="vault-desc">Doubles Duck Coins and XP permanently!</div>`;
      const bBtn = document.createElement('button');
      bBtn.type = 'button';
      if (has2XBooster) {
        bBtn.className = 'vault-btn active'; bBtn.textContent = 'ACTIVE (2X)';
      } else {
        bBtn.className = 'vault-btn credit-buy'; bBtn.textContent = 'BUY (100 💎)'; bBtn.disabled = dragonCredits < 100;
        bBtn.onclick = () => {
          if (dragonCredits < 100) return;
          dragonCredits -= 100; has2XBooster = true; saveProgress(); updateHUD(); playLevelUp(); renderVaultUI();
        };
      }
      bCard.appendChild(bBtn);
      grid.appendChild(bCard);
    } else if (activeVaultTab === 'cards') {
      (window.loreData ? window.loreData.cards : []).forEach((c) => {
        const unlocked = ownedCards.includes(c.id);
        const card = document.createElement('div');
        card.className = 'vault-card' + (unlocked ? ' equipped' : '');
        card.innerHTML = `<div class="vault-head"><span>${unlocked ? '🃏 ' + c.name : '🔒 ???'}</span></div><div class="vault-desc">${unlocked ? `${c.rarity} | HP ${c.hp} | PWR ${c.power}` : c.unlockHint}</div>`;
        if (unlocked && window.openCardModal) {
          card.style.cursor = 'pointer';
          card.onclick = () => window.openCardModal(c);
        }
        grid.appendChild(card);
      });
    } else if (activeVaultTab === 'achievements') {
      ACHIEVEMENTS.forEach((a) => {
        const done = unlockedAchievements.includes(a.id);
        const card = document.createElement('div');
        card.className = 'vault-card' + (done ? ' equipped' : '');
        card.innerHTML = `<div class="vault-head"><span>${done ? '🏆 ' + a.name : '🔒 ???'}</span></div><div class="vault-desc">${a.desc}</div>`;
        grid.appendChild(card);
      });
    } else {
      const note = document.createElement('div');
      note.className = 'sim-note';
      note.textContent = 'Simulated Purchase - Demo, No Real Money';
      grid.appendChild(note);
      BILLING_PACKS.forEach((pack) => {
        const row = document.createElement('div');
        row.className = 'billing-card';
        row.innerHTML = `<div><div style="font-weight:900; color:var(--cyan); font-size:0.9rem;">💎 ${pack.label}</div><div style="font-size:0.72rem; color:var(--muted);">Dragon Credits Bundle</div></div>`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vault-btn credit-buy';
        btn.style.padding = '8px 12px';
        btn.textContent = pack.price;
        btn.onclick = () => {
          pendingBillingPack = pack;
          $('checkout-title').textContent = `Buy ${pack.label}`;
          $('checkout-price').textContent = pack.price;
          $('checkout-modal').classList.remove('hidden');
        };
        row.appendChild(btn);
        grid.appendChild(row);
      });
    }
  }

  function drawHoardVault() {
    const rect = hoardCanvas.getBoundingClientRect();
    const cw = Math.max(250, rect.width), ch = Math.max(64, rect.height);
    hoardCanvas.width = Math.floor(cw * DPR);
    hoardCanvas.height = Math.floor(ch * DPR);
    hoardCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
    hoardCtx.clearRect(0, 0, cw, ch);
    hoardCtx.fillStyle = '#120822';
    hoardCtx.fillRect(0, ch - 18, cw, 18);
    hoardCtx.strokeStyle = 'rgba(184, 41, 255, 0.6)';
    hoardCtx.lineWidth = 2;
    hoardCtx.beginPath();
    hoardCtx.moveTo(0, ch - 18);
    hoardCtx.lineTo(cw, ch - 18);
    hoardCtx.stroke();
    if (hoardCount === 0) {
      hoardCtx.fillStyle = '#a699c2';
      hoardCtx.font = '700 12px Trebuchet MS, sans-serif';
      hoardCtx.textAlign = 'center';
      hoardCtx.fillText('Vault empty — collect ducks!', cw / 2, ch / 2);
      return;
    }
    const visualCount = Math.min(hoardCount, 42);
    for (let i = 0; i < visualCount; i++) {
      const row = Math.floor(i / 14), col = i % 14, rowW = Math.min(14, visualCount - row * 14);
      const sp = Math.min(28, (cw - 36) / 14), startX = cw / 2 - ((rowW - 1) * sp) / 2;
      drawRubberDuck(hoardCtx, startX + col * sp + (row % 2) * 5, ch - 24 - row * 15, 9, i % 3 === 0, 0);
    }
    hoardCtx.fillStyle = '#ffd700';
    hoardCtx.font = '800 11px Trebuchet MS, sans-serif';
    hoardCtx.textAlign = 'right';
    hoardCtx.fillText(`Total Hoard: ${hoardCount} 🦆`, cw - 10, 15);
  }

  function getDrakeVisualScale() {
    const sx = drake.w / 100;
    return { sx, sy: Math.min(drake.h / 54, sx * 1.18) };
  }

  function getDrakeHitbox() {
    const { sx, sy } = getDrakeVisualScale();
    return { rx: (28 * sx) * 0.65, ry: (16 * sy) * 0.65 };
  }

  function ellipseHitsCircle(ex, ey, rx, ry, cx, cy, cr) {
    const dx = (cx - ex) / (rx + cr), dy = (cy - ey) / (ry + cr);
    return dx * dx + dy * dy < 1;
  }

  function ellipseHitsRect(ex, ey, rx, ry, rx0, ry0, rw, rh) {
    const cx = Math.max(rx0, Math.min(ex, rx0 + rw));
    const cy = Math.max(ry0, Math.min(ey, ry0 + rh));
    const dx = (ex - cx) / rx, dy = (ey - cy) / ry;
    return dx * dx + dy * dy < 1;
  }

  function updateBoss(dt) {
    if (!boss.active) return;
    const cfg = STAGES[currentStage] || STAGES[6];
    const baseSpeedMult = Math.max(1.0, (cfg.speed || 175) / 165);
    const memeBoost = boss.type === 'memeking' ? 1.22 : 1.0;

    if (!boss.enraged50 && boss.hp <= boss.maxHp * 0.5) {
      boss.enraged50 = true;
      boss.rageMoveTimer = 0.25;
      boss.statusTimer = 2.4;
      boss.statusText = '⚡ 50% ENRAGE!';
      shakeTime = 0.28; shakePower = 7;
      spawnParticles(boss.x, boss.y, '#ff245b', 22, 230);
      spawnFloatText(boss.x - 10, boss.y - boss.h * 0.65, '🔥 50% ENRAGED!', '#ff245b');
      playHit();
    }

    const rageBoost = boss.enraged50 ? 1.22 : 1.0;
    const bossMoveMult = baseSpeedMult * memeBoost * rageBoost;
    const cdMult = boss.enraged50 ? 0.86 : 1.0;

    boss.animTime += dt;
    if (boss.hitFlash > 0) boss.hitFlash = Math.max(0, boss.hitFlash - dt);
    if (boss.statusTimer > 0) boss.statusTimer = Math.max(0, boss.statusTimer - dt);
    const prevPhase = boss.phase;
    boss.phase = boss.getPhase();
    if (boss.phase !== prevPhase) {
      boss.statusTimer = 2.2;
      boss.statusText = boss.phase === 2 ? 'GETTING HYPE!' : boss.phase === 3 ? 'RAGE MODE!!' : 'FINAL MELTDOWN!';
      spawnFloatText(boss.x, boss.y - boss.h * 0.65, boss.statusText, '#ffd700');
      updateHUD();
    }

    const minBossY = Math.max(H * 0.24, drake.minY() + boss.h * 0.22);
    const maxBossY = Math.min(H * 0.76, H * 0.85 - boss.h * 0.22);
    const minBossX = W * 0.78;

    if (boss.phase === 1) {
      boss.x = boss.baseX;
      boss.y = H * 0.50 + Math.sin(boss.animTime * 2.25 * bossMoveMult) * 20;
      boss.spinAngle = 0;
    } else if (boss.phase === 2) {
      boss.x = boss.baseX;
      boss.y = H * 0.50 + Math.sin(boss.animTime * 3.55 * bossMoveMult) * (H * 0.22);
      boss.spinAngle = Math.sin(boss.animTime * 3.8) * 0.09;
    } else if (boss.phase === 3) {
      boss.moveTimer -= dt;
      if (boss.moveTimer <= 0 && !boss.lunging && boss.lungeWarnTimer <= 0) {
        boss.moveTargetY = minBossY + Math.random() * Math.max(40, maxBossY - minBossY);
        boss.moveTimer = (0.62 + Math.random() * 0.42) / rageBoost;
        if (Math.random() < 0.62) boss.lungeWarnTimer = 0.34 / memeBoost;
        else { shakeTime = 0.14; shakePower = 4; }
      }
      boss.y += (boss.moveTargetY - boss.y) * Math.min(1, dt * 11 * bossMoveMult);
      if (boss.lungeWarnTimer > 0) {
        boss.lungeWarnTimer -= dt;
        if (boss.lungeWarnTimer <= 0) { boss.lunging = true; boss.lungeTimer = 0.30; shakeTime = 0.2; shakePower = 6; }
      } else if (boss.lunging) {
        boss.lungeTimer -= dt;
        const lx = Math.max(minBossX + 8, boss.baseX - W * 0.11);
        boss.x += ((boss.lungeTimer > 0.15 ? lx : boss.baseX) - boss.x) * Math.min(1, dt * 21 * rageBoost);
        if (boss.lungeTimer <= 0) { boss.lunging = false; boss.x = boss.baseX; }
      } else {
        boss.x += (boss.baseX - boss.x) * Math.min(1, dt * 13 * memeBoost);
      }
      boss.spinAngle = Math.sin(boss.animTime * 8) * 0.15;
    } else {
      boss.moveTimer -= dt;
      if (boss.moveTimer <= 0) {
        boss.y = minBossY + Math.random() * Math.max(40, maxBossY - minBossY);
        boss.x = Math.max(minBossX + 8, boss.baseX - Math.random() * (W * 0.08));
        boss.moveTimer = 0.36 / rageBoost;
        shakeTime = 0.12; shakePower = 3.5;
        spawnParticles(boss.x, boss.y, '#ffd700', 8, 130);
      }
      boss.spinAngle = Math.sin(boss.animTime * 12) * 0.24;
    }

    boss.x = Math.max(minBossX, Math.min(W - 36, boss.x));
    boss.y = Math.max(minBossY, Math.min(maxBossY, boss.y));

    if (boss.enraged50) {
      boss.rageMoveTimer -= dt;
      if (boss.rageMoveTimer <= 0) {
        boss.rageMoveTimer = boss.type === 'memeking' ? 4.2 : 5.0;
        if (boss.type === 'kraken') {
          boss.statusText = '⚡ ABYSS CROSSFIRE!';
          boss.statusTimer = 1.2;
          for (let k = -1; k <= 1; k++) {
            const ang = Math.atan2(drake.y - boss.y, drake.x - boss.x) + k * 0.22;
            projectiles.push({ kind: 'note', x: boss.x - 42, y: boss.y, vx: Math.cos(ang) * 320, vy: Math.sin(ang) * 320, r: 13 });
          }
        } else if (boss.type === 'lavagolem') {
          boss.statusText = '🌋 MAGMA VOLLEY!';
          boss.statusTimer = 1.2;
          projectiles.push({ kind: 'egg', x: boss.x - 36, y: boss.y - 12, vx: -255, vy: 65, r: 16, life: 4.5 });
          projectiles.push({ kind: 'egg', x: boss.x - 36, y: boss.y + 22, vx: -215, vy: 115, r: 16, life: 4.5 });
        } else if (boss.type === 'phoenix') {
          boss.statusText = '🔥 SKY INFERNO!';
          boss.statusTimer = 1.2;
          for (let f = 0; f < 4; f++) {
            projectiles.push({ kind: 'firefeather', x: W * (0.18 + f * 0.18), y: -20, vx: -55, vy: 185, r: 12 });
          }
        } else if (boss.type === 'crystalgolem') {
          boss.statusText = '💎 PRISM CROSSCUT!';
          boss.statusTimer = 1.2;
          for (let s = -1; s <= 1; s += 2) {
            const ang = Math.atan2(drake.y - boss.y, drake.x - boss.x) + s * 0.18;
            obstacles.push({ kind: 'iceshard', x: boss.x - 36, y: boss.y, vx: Math.cos(ang) * 280, vy: Math.sin(ang) * 240, r: 19, rot: 0 });
          }
        } else {
          boss.statusText = '🐸 MEME OVERDRIVE!';
          boss.statusTimer = 1.2;
          projectiles.push({ kind: 'memebomb', x: boss.x - 40, y: Math.max(drake.minY() + 26, Math.min(H * 0.78, drake.y)), vx: -245, vy: 0, r: 23 });
          obstacles.push({ kind: 'toilet', x: boss.x - 36, y: drake.minY() + 36, w: 40, h: 44, rot: 0, speedMult: 1.38 });
        }
      }
    }

    if (boss.type === 'memeking') {
      if (boss.tongueWarnTimer > 0) {
        boss.tongueWarnTimer -= dt;
        if (boss.tongueWarnTimer <= 0) boss.tongueActiveTimer = 0.38;
      } else if (boss.tongueActiveTimer > 0) {
        boss.tongueActiveTimer -= dt;
        const hb = getDrakeHitbox();
        if (ellipseHitsRect(drake.x, drake.y, hb.rx, hb.ry, 0, boss.tongueY - 12, boss.x, 24)) hitDrake();
      }
    }

    if (boss.type === 'phoenix' && boss.diveState !== 'none') {
      boss.diveTimer -= dt;
      if (boss.diveState === 'warn' && boss.diveTimer <= 0) {
        boss.diveState = 'none';
        projectiles.push({ kind: 'divephoenix', x: boss.x - 30, y: boss.diveWarnY, vx: -550, vy: 0, r: 22 });
      }
    }

    if (boss.type === 'crystalgolem' && boss.breathWarnTimer > 0) {
      boss.breathWarnTimer -= dt;
      if (boss.breathWarnTimer <= 0) {
        const gapH = Math.max(138, drake.h * 2.45);
        const topH = Math.max(0, boss.breathGapY - gapH / 2);
        const botY = boss.breathGapY + gapH / 2;
        if (topH > 20) projectiles.push({ kind: 'voidbreath', x: boss.x - 40, y: topH / 2, vx: -420, w: 46, h: topH });
        if (botY < H - 20) projectiles.push({ kind: 'voidbreath', x: boss.x - 40, y: botY + (H - botY) / 2, vx: -420, w: 46, h: H - botY });
      }
    }

    if (boss.burstQueue > 0) {
      boss.burstTimer -= dt;
      if (boss.burstTimer <= 0) {
        boss.burstQueue -= 1;
        boss.burstTimer = boss.phase >= 3 ? 0.12 : 0.18;
        const shotSpd = 305 * rageBoost;
        const ang = Math.atan2(drake.y - boss.y, drake.x - boss.x) + (boss.burstSpread ? ((boss.burstQueue - 2) * 0.13) : 0);
        projectiles.push({
          kind: boss.type === 'kraken' ? 'note' : 'feather',
          x: boss.x - 42, y: boss.y,
          vx: Math.cos(ang) * shotSpd, vy: Math.sin(ang) * shotSpd,
          r: boss.type === 'kraken' ? 13 : 10, rot: ang
        });
      }
    }

    boss.attackTimer -= dt;
    if (boss.attackTimer <= 0) {
      if (boss.type === 'kraken') {
        boss.statusText = 'SONIC DROP!';
        boss.statusTimer = 1.1;
        boss.burstQueue = boss.phase === 1 ? 1 : boss.phase === 2 ? 3 : 4;
        boss.burstSpread = boss.phase >= 3;
        boss.burstTimer = 0.01;
        boss.attackTimer = (boss.phase === 1 ? 1.8 : boss.phase === 2 ? 1.38 : 1.2) * cdMult;
      } else if (boss.type === 'lavagolem') {
        boss.statusText = Math.random() < 0.5 ? 'MAGMA BOULDER!' : 'EMBER BURST!';
        boss.statusTimer = 1.1;
        if (Math.random() < 0.5) projectiles.push({ kind: 'egg', x: boss.x - 36, y: boss.y + 18, vx: -245, vy: 80, r: 16, life: 4.5 });
        else { boss.burstQueue = boss.phase === 1 ? 2 : 4; boss.burstSpread = boss.phase >= 2; boss.burstTimer = 0.01; }
        boss.attackTimer = (boss.phase === 1 ? 1.72 : 1.25) * cdMult;
      } else if (boss.type === 'phoenix') {
        if (Math.random() < 0.45 && boss.diveState === 'none') {
          boss.statusText = 'STORM DIVE!';
          boss.statusTimer = 1.0;
          boss.diveState = 'warn'; boss.diveTimer = 0.44;
          boss.diveWarnY = Math.max(drake.minY() + 20, Math.min(H * 0.80, drake.y));
          boss.attackTimer = 1.88 * cdMult;
        } else {
          boss.statusText = 'FIRE FEATHER RAIN!';
          boss.statusTimer = 1.0;
          const drops = boss.phase === 1 ? 3 : 5;
          for (let f = 0; f < drops; f++) {
            projectiles.push({ kind: 'firefeather', x: W * (0.14 + (f / drops) * 0.62), y: -20 - f * 24, vx: -28, vy: 155 + boss.phase * 18, r: 12 });
          }
          boss.attackTimer = 1.55 * cdMult;
        }
      } else if (boss.type === 'crystalgolem') {
        if (Math.random() < 0.42 && boss.breathWarnTimer <= 0) {
          boss.statusText = 'PRISM BEAM!';
          boss.statusTimer = 1.0;
          boss.breathWarnTimer = 0.44;
          boss.breathGapY = H * (0.28 + Math.random() * 0.44);
          boss.attackTimer = 1.95 * cdMult;
        } else {
          boss.statusText = 'SHARD SWEEP!';
          boss.statusTimer = 0.95;
          const swipeH = Math.min(110, H * 0.20);
          projectiles.push({ kind: 'tailswipe', x: boss.x - 44, y: Math.max(drake.minY() + swipeH * 0.5, Math.min(H * 0.80 - swipeH * 0.5, drake.y)), vx: -335, w: 38, h: swipeH });
          boss.attackTimer = 1.42 * cdMult;
        }
      } else {
        const r = Math.random();
        if (r < 0.40) {
          boss.statusText = 'CHAOS BOMB!';
          boss.statusTimer = 1.0;
          projectiles.push({ kind: 'memebomb', x: boss.x - 40, y: Math.max(drake.minY() + 30, Math.min(H * 0.78, drake.y)), vx: -220, vy: 0, r: 24 });
          boss.attackTimer = 1.58 * cdMult;
        } else if (r < 0.75 && boss.tongueWarnTimer <= 0 && boss.tongueActiveTimer <= 0) {
          boss.statusText = 'FROG WHIP!';
          boss.statusTimer = 1.0;
          boss.tongueY = Math.max(drake.minY() + 20, Math.min(H * 0.80, drake.y));
          boss.tongueWarnTimer = 0.42;
          boss.attackTimer = 1.75 * cdMult;
        } else {
          boss.statusText = 'HAHAHA! SWAMP RUSH!';
          boss.statusTimer = 1.4;
          laughRushTimer = 5.0;
          shakeTime = 0.4; shakePower = 6;
          boss.attackTimer = 2.05 * cdMult;
        }
      }
    }

    if (boss.phase >= 2 || boss.type === 'phoenix') {
      boss.specialTimer -= dt;
      if (boss.specialTimer <= 0) {
        if (boss.type === 'phoenix') {
          const gapH = Math.max(138, drake.h * 2.5);
          const gapCenter = H * (0.28 + Math.random() * 0.44);
          const topH = Math.max(0, gapCenter - gapH / 2), botY = gapCenter + gapH / 2;
          if (topH > 20) projectiles.push({ kind: 'flamewall', x: boss.x - 45, y: topH / 2, vx: -245, w: 30, h: topH });
          if (botY < H - 20) projectiles.push({ kind: 'flamewall', x: boss.x - 45, y: botY + (H - botY) / 2, vx: -245, w: 30, h: H - botY });
          boss.specialTimer = 3.85 * cdMult;
        } else if (boss.type === 'crystalgolem') {
          for (let b = 0; b < 2; b++) {
            const by = drake.minY() + 30 + Math.random() * Math.max(40, H * 0.72 - drake.minY());
            obstacles.push({ kind: 'iceshard', x: boss.x - 36, y: by, vx: -scrollSpeed * 1.25, vy: b === 0 ? 125 : -125, r: 19, rot: 0 });
          }
          boss.specialTimer = 3.6 * cdMult;
        } else {
          const waveH = Math.min(100, H * 0.18);
          const safeCenter = Math.max(drake.minY() + waveH, Math.min(H * 0.80 - waveH, boss.y));
          projectiles.push({ kind: boss.type === 'kraken' ? 'basswave' : 'screamwave', x: boss.x - 48, y: safeCenter, vx: -275, w: 32, h: waveH });
          boss.specialTimer = 4.1 * cdMult;
        }
      }
    }

    if (boss.phase >= 3 || laughRushTimer > 0) {
      boss.minionTimer -= dt;
      if (boss.minionTimer <= 0) {
        const minPlayY = drake.minY() + 25, maxPlayY = Math.min(H * 0.78, drake.maxY() - 25);
        if (boss.type === 'phoenix') {
          obstacles.push({ kind: 'spikecloud', x: W * (0.35 + Math.random() * 0.35), y: minPlayY + Math.random() * Math.max(40, maxPlayY - minPlayY), r: 24, stationary: true, life: 5.5 });
        } else {
          obstacles.push({
            kind: boss.type === 'memeking' ? 'toilet' : boss.type === 'kraken' ? 'drone' : 'bat',
            x: boss.x - 36,
            baseY: minPlayY + Math.random() * Math.max(40, maxPlayY - minPlayY),
            y: minPlayY + Math.random() * Math.max(40, maxPlayY - minPlayY),
            w: 40, h: 44, r: 19, rot: 0, phase: 0, amp: 55,
            speedMult: laughRushTimer > 0 ? 1.48 : 1.15, rotorPhase: 0
          });
        }
        boss.minionTimer = laughRushTimer > 0 ? 0.98 : 3.7;
      }
    }
  }

  function update(dt) {
    if (state === 'story') {
      storyAutoTimer -= dt;
      $('story-continue-btn').textContent = `TAP TO CONTINUE (${Math.max(1, Math.ceil(storyAutoTimer))}s)`;
      if (storyAutoTimer <= 0) startStage(pendingStoryStage, $('story-screen').dataset.resetStats === '1');
      return;
    }
    if (state === 'victory') {
      for (const c of confetti) {
        c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt;
        if (c.y > H + 20) { c.y = -20; c.x = Math.random() * W; }
      }
      return;
    }
    if (state === 'paused') return;

    const cfg = STAGES[currentStage] || STAGES[1];
    const bgSpeed = (state === 'playing' ? scrollSpeed : 65) * (cfg.fastBuildings ? 1.55 : 1.0);
    for (const s of stars) s.twinkle += dt * 2.5;
    for (const c of clouds) { c.x -= (bgSpeed * 0.14 + c.spd) * dt; if (c.x < -90) { c.x = W + 90; c.y = 40 + Math.random() * Math.max(H * 0.45, 220); } }
    for (const b of skylineFar) { b.x -= bgSpeed * 0.20 * dt; if (b.x + b.w < -40) b.x += 2800; }
    for (const b of skylineNear) { b.x -= bgSpeed * 0.55 * dt; if (b.x + b.w < -40) b.x += 2800; }
    for (const ws of windStreaks) {
      ws.x -= (bgSpeed * 1.4 + Math.abs(windForce) * 0.5) * dt;
      ws.y += windForce * 0.25 * dt;
      if (ws.x < -60) { ws.x = W + 20; ws.y = Math.random() * H; }
      if (ws.y < 0) ws.y = H;
      if (ws.y > H) ws.y = 0;
    }
    for (const bb of bubbles) {
      bb.y -= (cfg.swamp ? bb.spd * 0.45 : bb.spd) * dt;
      bb.x -= bgSpeed * 0.25 * dt;
      if (bb.y < -15) { bb.y = H + 15; bb.x = Math.random() * W; }
      if (bb.x < -15) bb.x = W + 15;
    }
    for (const vc of voidCrystals) {
      vc.x -= bgSpeed * 0.35 * dt; vc.rot += dt * 0.8;
      if (vc.x < -25) { vc.x = W + 25; vc.y = Math.random() * H; }
    }

    if (state !== 'playing') {
      if (state === 'title') {
        drake.wingPhase += dt;
        drake.y = H * 0.48 + Math.sin(performance.now() * 0.003) * 10;
        drake.tilt = Math.sin(performance.now() * 0.003) * 0.06;
      }
      return;
    }

    elapsed += dt;
    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);
    if (levelBannerTimer > 0) levelBannerTimer = Math.max(0, levelBannerTimer - dt);
    if (laughRushTimer > 0) laughRushTimer = Math.max(0, laughRushTimer - dt);
    if (glitchFlash > 0) glitchFlash = Math.max(0, glitchFlash - dt);
    if (drake.mouthGlow > 0.35) drake.mouthGlow = Math.max(0.35, drake.mouthGlow - dt * 1.2);

    let hudDirty = cfg.timeTrial || cfg.mirrorMode || drake.dashCooldown > 0;
    if (comboTimer > 0) { comboTimer = Math.max(0, comboTimer - dt); if (comboTimer <= 0) comboStreak = 0; hudDirty = true; }
    if (shieldTimer > 0) { shieldTimer = Math.max(0, shieldTimer - dt); hudDirty = true; }
    if (drake.dashCooldown > 0) { drake.dashCooldown = Math.max(0, drake.dashCooldown - dt); hudDirty = true; }
    if (drake.dashTimer > 0) drake.dashTimer = Math.max(0, drake.dashTimer - dt);

    if (cfg.mirrorMode) {
      mirrorCycleTimer -= dt;
      if (mirrorCycleTimer <= 0) {
        mirrored = !mirrored;
        mirrorCycleTimer = mirrored ? 10.0 : 8.0;
        spawnFloatText(drake.x, drake.y - 34, mirrored ? '🪞 MIRRORED!' : 'CONTROLS NORMAL!', mirrored ? '#f43f5e' : '#22c55e');
        if (mirrored) playHit();
      }
    }
    if (cfg.lightning) {
      lightningTimer -= dt;
      if (lightningTimer <= 0) {
        lightningTimer = 2.2 + Math.random() * 1.1;
        lightnings.push({ x: W * (0.22 + Math.random() * 0.65), warnTime: 0.4, maxWarnTime: 0.4, strikeTime: 0.28 });
        playLightningWarn();
      }
    }
    if (cfg.risingLava) {
      lavaLevel += lavaDir * 14 * dt;
      const maxLava = H * 0.32;
      if (lavaLevel >= maxLava) { lavaLevel = maxLava; lavaDir = -1; }
      if (lavaLevel <= H * 0.10) { lavaLevel = H * 0.10; lavaDir = 1; }
      if (drake.y + drake.h * 0.3 > H - lavaLevel) {
        hitDrake();
        drake.y = Math.max(drake.minY(), H - lavaLevel - drake.h * 0.7);
      }
    }
    if (cfg.tornado) {
      tornadoTimer -= dt;
      if (tornadoTimer <= 0 && tornadoActive <= 0) {
        tornadoActive = 2.6;
        tornadoPush = Math.random() < 0.5 ? -60 : 60;
        tornadoX = tornadoPush > 0 ? W * 0.25 : W * 0.75;
        $('wind-banner').textContent = tornadoPush < 0 ? '🌪️ TORNADO PUSH ◄' : '🌪️ TORNADO PUSH ►';
        $('wind-banner').classList.remove('hidden');
      }
      if (tornadoActive > 0) {
        tornadoActive -= dt;
        tornadoX += tornadoPush * 0.45 * dt;
        if (tornadoActive <= 0) { tornadoPush = 0; tornadoTimer = 2.4 + Math.random() * 1.4; $('wind-banner').classList.add('hidden'); }
      }
    }
    if (cfg.wind) {
      windTimer -= dt;
      if (windTimer <= 0 && windActive <= 0) {
        windActive = 1.8;
        windForce = Math.random() < 0.5 ? -50 : 50;
        $('wind-banner').textContent = windForce < 0 ? '⚡ STORM WIND GUST ▲' : '⚡ STORM WIND GUST ▼';
        $('wind-banner').classList.remove('hidden');
      }
      if (windActive > 0) {
        windActive -= dt;
        if (windActive <= 0) { windForce = 0; windTimer = 2.8 + Math.random() * 1.8; $('wind-banner').classList.add('hidden'); }
      }
    }
    if (cfg.finalVoid) {
      finalVoidBossAttackTimer -= dt;
      if (finalVoidBossAttackTimer <= 0) {
        finalVoidBossAttackTimer = 2.8;
        const r = Math.random();
        if (r < 0.34) {
          const ang = Math.atan2(drake.y - H * 0.5, drake.x - W);
          projectiles.push({ kind: 'note', x: W - 20, y: H * 0.5, vx: Math.cos(ang) * 240, vy: Math.sin(ang) * 240, r: 13 });
        } else if (r < 0.68) {
          projectiles.push({ kind: 'egg', x: W - 20, y: H * 0.35, vx: -210, vy: 60, r: 16, life: 4.5 });
        } else {
          projectiles.push({ kind: 'firefeather', x: W * (0.25 + Math.random() * 0.5), y: -20, vx: -25, vy: 155, r: 12 });
        }
      }
    }
    if (cfg.pizzaRain) {
      pizzaTimer -= dt;
      if (pizzaTimer <= 0) {
        pizzaTimer = 1.8 + Math.random() * 1.2;
        pizzas.push({ x: W * (0.2 + Math.random() * 0.65), y: -20, vx: -scrollSpeed * 0.4, vy: 125, r: 16 });
      }
    }
    if (cfg.glitchMode) {
      glitchTimer -= dt;
      if (glitchTimer <= 0) {
        glitchTimer = 2.8 + Math.random() * 1.8;
        glitchFlash = 0.25;
        obstacles.forEach((o) => {
          if (o.y !== undefined && o.kind !== 'firetower' && o.kind !== 'crystal' && o.kind !== 'laserwall') {
            o.y = Math.max(drake.minY(), Math.min(H * 0.80, o.y + (Math.random() - 0.5) * 80));
          }
        });
      }
    }
    if (hudDirty) updateHUD();

    shieldSpawnTimer -= dt;
    if (shieldSpawnTimer <= 0) {
      shieldSpawnTimer = 14 + Math.random() * 10;
      shields.push({ x: cfg.isBoss ? W * 0.52 : W + 40, y: drake.minY() + Math.random() * Math.max(40, drake.maxY() - drake.minY()), r: 18, phase: 0 });
    }

    // SMOOTH SENSITIVITY-DRIVEN CONTROLS (JOYSTICK + KEYBOARD)
    if (drake.invuln > 0) drake.invuln = Math.max(0, drake.invuln - dt);
    if (drake.staggerTimer > 0) drake.staggerTimer = Math.max(0, drake.staggerTimer - dt);

    let ix = joyVecX, iy = joyVecY;
    const kx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const ky = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
    if (kx !== 0 || ky !== 0) { ix = kx; iy = ky; }
    if (cfg.mirrorMode && mirrored) { ix = -ix; iy = -iy; }
    const mag = Math.hypot(ix, iy);
    if (mag > 1) { ix /= mag; iy /= mag; }

    const sensNorm = (sensitivityPct - 15) / 85; // 0.0 at 15%, ~0.29 at 40%, 1.0 at 100%
    const baseSpeed = 140 + sensNorm * 240;      // 140..380 px/s noticeably affected by slider
    const diffSpeedMult = difficulty === 'chill' ? 0.90 : difficulty === 'hard' ? 1.15 : 1.0;
    const speedCap = baseSpeed * diffSpeedMult * (cfg.underwater ? 0.78 : 1.0);
    const responsiveness = 0.22 + sensNorm * 0.42;

    if (drake.dashTimer > 0) {
      const dashSpd = Math.max(460, speedCap * 2.1);
      drake.vx = drake.dashDirX * dashSpd;
      drake.vy = drake.dashDirY * dashSpd;
      drake.wingPhase += dt * 1.9;
    } else if (mag > 0.01) {
      const targetVx = ix * speedCap + tornadoPush * 0.30;
      const targetVy = iy * speedCap + windForce * 0.15;
      const lerpAlpha = 1 - Math.pow(1 - responsiveness, dt * 60);
      drake.vx += (targetVx - drake.vx) * lerpAlpha;
      drake.vy += (targetVy - drake.vy) * lerpAlpha;
      drake.wingPhase += dt * 1.25;
    } else {
      const decel = Math.exp(-(7 + sensNorm * 5) * dt);
      drake.vx = drake.vx * decel + tornadoPush * 0.30 * (1 - decel);
      drake.vy = drake.vy * decel + (windForce * 0.15) * (1 - decel);
      if (Math.abs(drake.vx) < 2) drake.vx = 0;
      if (Math.abs(drake.vy) < 2) drake.vy = 0;
      drake.wingPhase += dt * 0.95;
    }

    const targetTilt = Math.max(-0.24, Math.min(0.24, drake.vy * 0.00085));
    drake.tilt += (targetTilt - drake.tilt) * Math.min(1, dt * 12);

    drake.x = Math.max(drake.minX(), Math.min(drake.maxX(), drake.x + drake.vx * dt));
    drake.y = Math.max(drake.minY(), Math.min(drake.maxY(), drake.y + drake.vy * dt));

    const skin = SKINS[equippedSkin] || SKINS.shadow;
    drake.trailTimer -= dt;
    if (drake.trailTimer <= 0) {
      drake.trailTimer = drake.dashTimer > 0 ? 0.02 : 0.05;
      particles.push({
        x: drake.x - drake.w * 0.42,
        y: drake.y + (Math.random() - 0.5) * (drake.h * 0.24),
        vx: -95 - Math.random() * 55,
        vy: (Math.random() - 0.5) * 24,
        life: 0.28, maxLife: 0.28,
        size: drake.dashTimer > 0 ? 3.8 + Math.random() * 3.2 : 2.3 + Math.random() * 2.5,
        color: skin.trail[Math.floor(Math.random() * skin.trail.length)]
      });
    }

    if (!cfg.isBoss) {
      obstacleTimer -= dt;
      if (obstacleTimer <= 0) {
        spawnObstacle();
        obstacleTimer = cfg.spawnInt + Math.random() * 0.45;
      }
    } else {
      updateBoss(dt);
    }

    duckTimer -= dt;
    if (duckTimer <= 0) {
      spawnDuckLine();
      duckTimer = cfg.duckInt + Math.random() * 0.28;
    }

    const hb = getDrakeHitbox();
    for (let i = lightnings.length - 1; i >= 0; i--) {
      const lt = lightnings[i];
      if (lt.warnTime > 0) lt.warnTime -= dt;
      else {
        lt.strikeTime -= dt;
        if (Math.abs(drake.x - lt.x) < hb.rx * 0.72 + 6) hitDrake();
        if (lt.strikeTime <= 0) lightnings.splice(i, 1);
      }
    }

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const o = obstacles[i];
      let hit = false;
      let near = false;

      if (o.kind === 'toilet') {
        o.x -= scrollSpeed * o.speedMult * dt;
        o.rot += dt * 4.5;
        hit = ellipseHitsRect(drake.x, drake.y, hb.rx, hb.ry, o.x - o.w * 0.4, o.y - o.h * 0.4, o.w * 0.8, o.h * 0.8);
        near = !hit && ellipseHitsRect(drake.x, drake.y, hb.rx + 20, hb.ry + 20, o.x - o.w * 0.4, o.y - o.h * 0.4, o.w * 0.8, o.h * 0.8);
        if (hit) hitDrake();
        else if (near && o.x < drake.x) awardNearMiss(o);
        if (o.x < -70) obstacles.splice(i, 1);
      } else if (o.kind === 'laserwall') {
        o.oscPhase += dt * 2.2;
        o.baseX -= scrollSpeed * 0.72 * dt;
        o.x = o.baseX + Math.sin(o.oscPhase) * 36;
        hit = ellipseHitsRect(drake.x, drake.y, hb.rx, hb.ry, o.x - o.w * 0.40, o.gapAtTop ? o.gapSize : 0, o.w * 0.80, H - o.gapSize);
        if (hit) hitDrake();
        if (o.baseX < -80) obstacles.splice(i, 1);
      } else if (o.kind === 'spikecloud') {
        if (o.stationary) { o.life -= dt; if (o.life <= 0) { obstacles.splice(i, 1); continue; } }
        else { o.x -= scrollSpeed * o.speedMult * dt; if (o.x < -70) { obstacles.splice(i, 1); continue; } }
        hit = ellipseHitsCircle(drake.x, drake.y, hb.rx, hb.ry, o.x, o.y, o.r * 0.78);
        near = !hit && ellipseHitsCircle(drake.x, drake.y, hb.rx + 20, hb.ry + 20, o.x, o.y, o.r);
        if (hit) hitDrake();
        else if (near && o.x < drake.x) awardNearMiss(o);
      } else if (o.kind === 'firetower' || o.kind === 'crystal') {
        o.x -= scrollSpeed * dt;
        if (o.kind === 'firetower') {
          o.fireTimer -= dt;
          if (o.fireTimer <= 0 && o.x < W - 12 && o.x > drake.x + 40) {
            o.fireTimer = 3.0;
            const mouthY = o.fromTop ? o.y + o.h - 14 : o.y + 14;
            const ang = Math.atan2(drake.y - mouthY, drake.x - o.x);
            const ca = Math.max(Math.PI * 0.72, Math.min(Math.PI * 1.28, ang < 0 ? ang + Math.PI * 2 : ang));
            projectiles.push({ kind: 'fireball', x: o.x, y: mouthY, vx: Math.cos(ca) * (scrollSpeed + 120), vy: Math.sin(ca) * 200, r: 12 });
            spawnParticles(o.x, mouthY, '#ff6600', 10, 120);
          }
        }
        if (ellipseHitsRect(drake.x, drake.y, hb.rx, hb.ry, o.x + o.w * 0.10, o.y + o.h * 0.10, o.w * 0.80, o.h * 0.80)) hitDrake();
        if (o.x + o.w < -70) obstacles.splice(i, 1);
      } else if (o.kind === 'drone') {
        o.x -= scrollSpeed * o.speedMult * dt;
        o.rotorPhase += dt * 22;
        hit = ellipseHitsCircle(drake.x, drake.y, hb.rx, hb.ry, o.x, o.y, o.r * 0.78);
        near = !hit && ellipseHitsCircle(drake.x, drake.y, hb.rx + 20, hb.ry + 20, o.x, o.y, o.r);
        if (hit) hitDrake();
        else if (near && o.x < drake.x) awardNearMiss(o);
        if (o.x < -70) obstacles.splice(i, 1);
      } else if (o.kind === 'rocket') {
        o.x -= scrollSpeed * o.speedMult * dt;
        if (Math.random() < 0.5) particles.push({ x: o.x + o.w * 0.48, y: o.y + (Math.random() - 0.5) * 8, vx: 90, vy: (Math.random() - 0.5) * 35, life: 0.22, maxLife: 0.22, size: 4.5, color: Math.random() > 0.4 ? '#ff6a00' : '#ffd700' });
        hit = ellipseHitsRect(drake.x, drake.y, hb.rx, hb.ry, o.x - o.w * 0.40, o.y - o.h * 0.40, o.w * 0.80, o.h * 0.80);
        near = !hit && ellipseHitsRect(drake.x, drake.y, hb.rx + 20, hb.ry + 20, o.x - o.w * 0.40, o.y - o.h * 0.40, o.w * 0.80, o.h * 0.80);
        if (hit) hitDrake();
        else if (near && o.x < drake.x) awardNearMiss(o);
        if (o.x < -90) obstacles.splice(i, 1);
      } else if (o.kind === 'arrow') {
        if (o.warnTime > 0) o.warnTime -= dt;
        else {
          o.x -= scrollSpeed * o.speedMult * dt;
          hit = ellipseHitsRect(drake.x, drake.y, hb.rx, hb.ry, o.x - o.w * 0.40, o.y - o.h * 0.40, o.w * 0.80, o.h * 0.80);
          near = !hit && ellipseHitsRect(drake.x, drake.y, hb.rx + 18, hb.ry + 18, o.x - o.w * 0.40, o.y - o.h * 0.40, o.w * 0.80, o.h * 0.80);
          if (hit) hitDrake();
          else if (near && o.x < drake.x) awardNearMiss(o);
        }
        if (o.x < -80) obstacles.splice(i, 1);
      } else if (o.kind === 'lavaball') {
        o.x += o.vx * dt; o.vy += 640 * dt; o.y += o.vy * dt;
        if (o.y > H - o.r - 12) { o.y = H - o.r - 12; o.vy = -Math.max(320, Math.abs(o.vy) * 0.88); spawnParticles(o.x, o.y + o.r, '#ff6a00', 8, 120); }
        hit = ellipseHitsCircle(drake.x, drake.y, hb.rx, hb.ry, o.x, o.y, o.r * 0.78);
        near = !hit && ellipseHitsCircle(drake.x, drake.y, hb.rx + 20, hb.ry + 20, o.x, o.y, o.r);
        if (hit) hitDrake();
        else if (near && o.x < drake.x) awardNearMiss(o);
        if (o.x < -60) obstacles.splice(i, 1);
      } else if (o.kind === 'iceshard') {
        o.x += o.vx * dt; o.y += o.vy * dt; o.rot += dt * 7;
        if (o.y < drake.minY() - 10 || o.y > H - 20) o.vy *= -1;
        hit = ellipseHitsCircle(drake.x, drake.y, hb.rx, hb.ry, o.x, o.y, o.r * 0.78);
        near = !hit && ellipseHitsCircle(drake.x, drake.y, hb.rx + 20, hb.ry + 20, o.x, o.y, o.r);
        if (hit) hitDrake();
        else if (near && o.x < drake.x) awardNearMiss(o);
        if (o.x < -60) obstacles.splice(i, 1);
      } else if (o.kind === 'bat') {
        o.x -= scrollSpeed * o.speedMult * dt; o.phase += dt * 5.0; o.y = o.baseY + Math.sin(o.phase) * o.amp;
        hit = ellipseHitsCircle(drake.x, drake.y, hb.rx, hb.ry, o.x, o.y, o.r * 0.78);
        near = !hit && ellipseHitsCircle(drake.x, drake.y, hb.rx + 20, hb.ry + 20, o.x, o.y, o.r);
        if (hit) hitDrake();
        else if (near && o.x < drake.x) awardNearMiss(o);
        if (o.x < -60) obstacles.splice(i, 1);
      }
    }

    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i];
      if (p.kind === 'duckbolt') {
        const dx = boss.x - p.x, dy = boss.y - p.y, dist = Math.hypot(dx, dy);
        if (dist < 36) {
          boss.hp = Math.max(0, boss.hp - 10);
          boss.hitFlash = 0.16; shakeTime = 0.14; shakePower = 5;
          spawnParticles(boss.x, boss.y, '#ffd700', 14, 190);
          spawnFloatText(boss.x - 20, boss.y - 45, '-10 HP!', '#ffd700');
          updateHUD();
          projectiles.splice(i, 1);
          if (boss.hp <= 0) { triggerVictory(); return; }
          continue;
        }
        p.x += (dx / dist) * 760 * dt;
        p.y += (dy / dist) * 760 * dt;
        continue;
      }
      if (p.kind === 'egg') {
        p.x += p.vx * dt; p.vy += 580 * dt; p.y += p.vy * dt; p.life -= dt;
        if (p.y > H - p.r - 16) { p.y = H - p.r - 16; p.vy = -210; }
        if (ellipseHitsCircle(drake.x, drake.y, hb.rx, hb.ry, p.x, p.y, p.r * 0.80)) {
          hitDrake(); spawnParticles(p.x, p.y, '#ff4500', 16, 200); projectiles.splice(i, 1); continue;
        }
        if (p.life <= 0 || p.x < -50) { spawnParticles(p.x, p.y, '#ff8800', 12, 160); projectiles.splice(i, 1); continue; }
      } else if (p.kind === 'basswave' || p.kind === 'screamwave' || p.kind === 'flamewall' || p.kind === 'voidbreath' || p.kind === 'tailswipe') {
        p.x += p.vx * dt;
        if (ellipseHitsRect(drake.x, drake.y, hb.rx, hb.ry, p.x - p.w * 0.40, p.y - p.h * 0.40, p.w * 0.80, p.h * 0.80)) hitDrake();
        if (p.x < -100) projectiles.splice(i, 1);
      } else {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (ellipseHitsCircle(drake.x, drake.y, hb.rx, hb.ry, p.x, p.y, p.r * 0.80)) {
          hitDrake(); projectiles.splice(i, 1); continue;
        }
        if (p.x < -70 || p.y < -70 || p.y > H + 70) projectiles.splice(i, 1);
      }
    }

    for (let i = pizzas.length - 1; i >= 0; i--) {
      const pz = pizzas[i];
      pz.x += pz.vx * dt; pz.y += pz.vy * dt;
      if (ellipseHitsCircle(drake.x, drake.y, hb.rx + 14, hb.ry + 14, pz.x, pz.y, pz.r)) {
        addCoins(5); playCoinChime(); saveProgress(); updateHUD();
        spawnParticles(pz.x, pz.y, '#facc15', 10, 140);
        spawnFloatText(pz.x, pz.y - 14, '+5 🪙 PIZZA!', '#facc15');
        pizzas.splice(i, 1); continue;
      }
      if (pz.y > H + 30 || pz.x < -30) pizzas.splice(i, 1);
    }

    for (let i = shields.length - 1; i >= 0; i--) {
      const sh = shields[i];
      if (!cfg.isBoss) sh.x -= scrollSpeed * dt;
      sh.phase += dt * 4;
      sh.y += Math.sin(sh.phase) * 28 * dt;
      if (ellipseHitsCircle(drake.x, drake.y, hb.rx + 14, hb.ry + 14, sh.x, sh.y, sh.r)) {
        shieldTimer = 10.0; playCoinChime();
        spawnParticles(sh.x, sh.y, '#38bdf8', 16, 180);
        spawnFloatText(drake.x, drake.y - 24, '🛡️ SHIELD ON!', '#38bdf8');
        shields.splice(i, 1); updateHUD(); continue;
      }
      if (sh.x < -50) shields.splice(i, 1);
    }

    const boosterMult = has2XBooster ? 2 : 1;
    for (let i = ducks.length - 1; i >= 0; i--) {
      const d = ducks[i];
      d.x -= (d.bossDrift ? 75 : scrollSpeed) * dt;
      d.phase += dt * 4.2;
      d.y = d.baseY + Math.sin(d.phase) * 8;
      // Gentle magnetic pull when close
      const ddx = drake.x - d.x, ddy = drake.y - d.y, dist = Math.hypot(ddx, ddy);
      if (dist < 95 && dist > 1) {
        d.x += (ddx / dist) * 180 * dt;
        d.baseY += (ddy / dist) * 180 * dt;
      }
      if (ellipseHitsCircle(drake.x, drake.y, hb.rx + 16, hb.ry + 16, d.x, d.y, d.r)) {
        comboStreak += 1;
        if (comboStreak >= 3) comboTimer = 8.5;
        const comboMult = getComboMult();
        const coinGain = 1 * boosterMult * comboMult;
        const xpGain = 10 * boosterMult;
        score += 10 * comboMult;
        runDucks += 1;
        stageDucks += 1;
        hoardCount += 1;
        addCoins(coinGain);
        if (score > bestScore) bestScore = score;
        drake.mouthGlow = 0.85;
        awardXP(xpGain);
        updateHUD();
        playQuack();
        spawnParticles(d.x, d.y, '#ffd700', 12, 165);
        spawnFloatText(d.x, d.y - 16, coinGain > 1 ? `+${10 * comboMult} 🦆 (+${coinGain}🪙)` : '+10 🦆', '#ffd700');
        if (cfg.isBoss && boss.active) projectiles.push({ kind: 'duckbolt', x: d.x, y: d.y });
        ducks.splice(i, 1);
        if (!cfg.isBoss && stageDucks >= cfg.target) { triggerLevelUp(); return; }
        continue;
      }
      if (d.x < -50) ducks.splice(i, 1);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.y -= 48 * dt; ft.life -= dt;
      if (ft.life <= 0) floatTexts.splice(i, 1);
    }
  }

  function drawBackground() {
    const cfg = STAGES[currentStage] || STAGES[1];
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, cfg.skyTop);
    sky.addColorStop(1, cfg.skyBot);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    for (const s of stars) {
      ctx.fillStyle = `rgba(255, 248, 225, ${0.35 + 0.55 * Math.abs(Math.sin(s.twinkle))})`;
      ctx.beginPath();
      ctx.arc(s.x % W, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Smooth drifting parallax clouds
    for (const c of clouds) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.arc(c.x + c.r * 0.75, c.y + 6, c.r * 0.72, 0, Math.PI * 2);
      ctx.arc(c.x - c.r * 0.7, c.y + 8, c.r * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    if (cfg.voidSpace || cfg.finalVoid) {
      for (const vc of voidCrystals) {
        ctx.save();
        ctx.translate(vc.x, vc.y);
        ctx.rotate(vc.rot);
        ctx.fillStyle = 'rgba(217, 70, 239, 0.25)';
        ctx.strokeStyle = 'rgba(240, 171, 252, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -vc.r);
        ctx.lineTo(vc.r * 0.6, 0);
        ctx.lineTo(0, vc.r);
        ctx.lineTo(-vc.r * 0.6, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    if (cfg.skyPalace) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.20)';
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 260 - (elapsed * 40)) % (W + 200) + W + 200) % (W + 200) - 100;
        const cy = 90 + (i % 3) * 85;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.arc(cx + 28, cy + 6, 26, 0, Math.PI * 2);
        ctx.arc(cx - 26, cy + 8, 24, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const moonX = W * 0.78, moonY = H * 0.22;
    const grad = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 140);
    grad.addColorStop(0, cfg.neon + '66');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 140, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(12, 8, 24, 0.85)';
    for (const b of skylineFar) {
      if (b.x > W + 50 || b.x + b.w < -50) continue;
      const by = H - b.h;
      ctx.fillRect(b.x, by, b.w, b.h);
      if (b.spire) {
        ctx.beginPath();
        ctx.moveTo(b.x + b.w * 0.2, by);
        ctx.lineTo(b.x + b.w * 0.5, by - 30);
        ctx.lineTo(b.x + b.w * 0.8, by);
        ctx.fill();
      }
    }

    for (const b of skylineNear) {
      if (b.x > W + 60 || b.x + b.w < -60) continue;
      const by = H - b.h;
      ctx.fillStyle = cfg.city;
      ctx.fillRect(b.x, by, b.w, b.h);
      if (b.neon) { ctx.fillStyle = cfg.neon + '77'; ctx.fillRect(b.x, by, b.w, 3); }
      if (cfg.skyPalace) { ctx.strokeStyle = 'rgba(255, 215, 0, 0.55)'; ctx.lineWidth = 2; ctx.strokeRect(b.x + 8, by + 8, b.w - 16, b.h - 8); }
    }

    if (cfg.underwater || cfg.swamp) {
      ctx.strokeStyle = cfg.swamp ? 'rgba(74, 222, 128, 0.55)' : 'rgba(125, 211, 252, 0.55)';
      ctx.fillStyle = cfg.swamp ? 'rgba(74, 222, 128, 0.16)' : 'rgba(186, 230, 253, 0.14)';
      ctx.lineWidth = 1.5;
      for (const bb of bubbles) { ctx.beginPath(); ctx.arc(bb.x, bb.y, bb.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    }

    if (cfg.tornado && tornadoActive > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.4)';
      ctx.lineWidth = 4;
      for (let r = 0; r < 10; r++) {
        const ty = H * 0.1 + r * (H * 0.08), tw = 70 - r * 5, wobble = Math.sin(elapsed * 12 + r) * 14;
        ctx.beginPath();
        ctx.ellipse(tornadoX + wobble, ty, tw, 10, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (cfg.wind && windActive > 0) {
      ctx.strokeStyle = 'rgba(36, 240, 255, 0.35)';
      ctx.lineWidth = 2;
      for (const ws of windStreaks) {
        ctx.beginPath();
        ctx.moveTo(ws.x, ws.y);
        ctx.lineTo(ws.x + ws.len, ws.y - windForce * 0.04);
        ctx.stroke();
      }
    }

    if (cfg.darkMode) {
      ctx.fillStyle = 'rgba(0, 0, 5, 0.70)';
      ctx.fillRect(0, 0, W, H);
    }
  }

  function drawRubberDuck(c, x, y, r, shades = false, phase = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(Math.sin(phase) * 0.08);
    c.shadowColor = '#ffd700';
    c.shadowBlur = 12;
    c.fillStyle = '#ffe135';
    c.strokeStyle = '#110a1c';
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(0, r * 0.25, r * 0.92, r * 0.66, 0, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(-r * 0.72, r * 0.12);
    c.quadraticCurveTo(-r * 1.12, -r * 0.15, -r * 0.48, -r * 0.05);
    c.closePath();
    c.fill();
    c.stroke();
    c.beginPath();
    c.arc(r * 0.35, -r * 0.42, r * 0.56, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.shadowBlur = 0;
    c.fillStyle = '#ff7b00';
    c.beginPath();
    c.ellipse(r * 0.95, -r * 0.38, r * 0.38, r * 0.19, 0.08, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    if (shades) {
      c.fillStyle = '#090610';
      c.fillRect(r * 0.12, -r * 0.62, r * 0.68, r * 0.25);
      c.fillStyle = '#b829ff';
      c.fillRect(r * 0.18, -r * 0.58, r * 0.24, r * 0.09);
    } else {
      c.fillStyle = '#090610';
      c.beginPath();
      c.arc(r * 0.52, -r * 0.52, r * 0.11, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  function drawDrake() {
    const skin = SKINS[equippedSkin] || SKINS.shadow;
    const t = performance.now() * 0.001;
    const bobY = Math.sin(t * 5.2) * 2.2;
    const flap = Math.sin(drake.wingPhase * 8.2);
    const wingLift = flap * 14;
    const wingSweep = flap * 4;
    const tailSway = Math.sin(t * 4.6) * 5.5;

    if (drake.invuln > 0 && Math.floor(drake.invuln * 18) % 2 === 0) ctx.globalAlpha = 0.35;
    ctx.save();
    ctx.translate(drake.x, drake.y + bobY);
    ctx.rotate(drake.tilt);

    if (shieldTimer > 0) {
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.6;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.ellipse(0, 0, drake.w * 0.58, Math.max(drake.h * 0.65, drake.w * 0.36), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const { sx, sy } = getDrakeVisualScale();
    ctx.scale(sx, sy);

    // Soft shadow under dragon body
    ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
    ctx.beginPath();
    ctx.ellipse(-2, 23, 24, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Back bat wing (smooth curved membrane + curved finger)
    ctx.save();
    ctx.fillStyle = skin.wingBack;
    ctx.strokeStyle = skin.wingStroke;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-2, -6);
    ctx.bezierCurveTo(-12, -24 + wingLift * 0.75, -28, -28 + wingLift, -39 + wingSweep * 0.4, -18 + wingLift * 0.9);
    ctx.quadraticCurveTo(-29, -8 + wingLift * 0.45, -24, -4 + wingLift * 0.35);
    ctx.quadraticCurveTo(-15, -2 + wingLift * 0.2, -10, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Smooth curved tail swaying gently with curved arrow tip
    ctx.save();
    ctx.strokeStyle = '#08040d';
    ctx.lineWidth = 6.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, 4);
    ctx.bezierCurveTo(-33, 9 + tailSway * 0.4, -42, -3 + tailSway * 0.85, -51, 2 + tailSway);
    ctx.stroke();

    ctx.strokeStyle = skin.body;
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(-20, 4);
    ctx.bezierCurveTo(-33, 9 + tailSway * 0.4, -42, -3 + tailSway * 0.85, -51, 2 + tailSway);
    ctx.stroke();

    // Curved spade/arrow tip on tail
    ctx.fillStyle = skin.head;
    ctx.strokeStyle = '#08040d';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-49, 2 + tailSway);
    ctx.quadraticCurveTo(-55, -5 + tailSway, -60, 2 + tailSway);
    ctx.quadraticCurveTo(-55, 9 + tailSway, -49, 2 + tailSway);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Small curved tucked-in hind leg + tiny claws
    ctx.fillStyle = skin.wingBack;
    ctx.strokeStyle = '#08040d';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-14, 10);
    ctx.bezierCurveTo(-18, 17, -11, 21, -5, 19);
    ctx.quadraticCurveTo(-8, 15, -7, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = skin.horn;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(-4.5, 19.2, 1.8, Math.PI * 0.8, Math.PI * 1.8);
    ctx.arc(-2.5, 18.6, 1.6, Math.PI * 0.8, Math.PI * 1.8);
    ctx.stroke();

    // Smooth curved torso & arched neck
    ctx.shadowColor = skin.glow;
    ctx.shadowBlur = 9;
    ctx.fillStyle = skin.body;
    ctx.strokeStyle = '#08040d';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-22, 3);
    ctx.bezierCurveTo(-22, -10, -4, -14, 10, -9);
    ctx.bezierCurveTo(18, -7, 22, -12, 26, -13);
    ctx.bezierCurveTo(30, -8, 28, 3, 18, 9);
    ctx.bezierCurveTo(6, 17, -18, 17, -22, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Curved armored belly plates
    ctx.fillStyle = skin.belly;
    ctx.beginPath();
    ctx.ellipse(-2, 10.5, 18, 5.2, -0.05, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let sxOff = -12; sxOff <= 10; sxOff += 5.5) {
      ctx.beginPath();
      ctx.arc(sxOff, 9.5, 3.5, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }

    // Soft curved scale texture arcs along flank & back
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.lineWidth = 1.1;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(-11 + i * 6.5, -1 + (i % 2) * 2.5, 4.2, Math.PI * 0.2, Math.PI * 0.85);
      ctx.stroke();
    }

    // Small curved tucked-in foreleg + tiny claws
    ctx.fillStyle = skin.body;
    ctx.strokeStyle = '#08040d';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(8, 8);
    ctx.bezierCurveTo(6, 15, 12, 19, 17, 17);
    ctx.quadraticCurveTo(14, 13, 14, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = skin.horn;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(17.5, 17.2, 1.7, Math.PI * 0.8, Math.PI * 1.8);
    ctx.arc(19.2, 16.4, 1.5, Math.PI * 0.8, Math.PI * 1.8);
    ctx.stroke();

    // Smooth curved dragon head & snout
    ctx.fillStyle = skin.head;
    ctx.strokeStyle = '#08040d';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(19, -13);
    ctx.bezierCurveTo(27, -18, 37, -16, 44, -10);
    ctx.bezierCurveTo(47, -7, 46, -4, 42, -3.5);
    ctx.quadraticCurveTo(34, -3, 30, -2.5);
    ctx.quadraticCurveTo(37, 0.5, 41, 1.5);
    ctx.bezierCurveTo(36, 5.5, 25, 5.5, 19, 0.5);
    ctx.bezierCurveTo(16, -4, 16, -9, 19, -13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Subtle fire glow inside parted mouth
    const glowAmt = Math.min(1, 0.35 + drake.mouthGlow * 0.55 + (drake.dashTimer > 0 ? 0.3 : 0));
    const mg = ctx.createRadialGradient(38, -1.5, 1, 38, -1.5, 7);
    mg.addColorStop(0, `rgba(255, 235, 110, ${glowAmt})`);
    mg.addColorStop(0.55, `rgba(255, 95, 0, ${glowAmt * 0.75})`);
    mg.addColorStop(1, 'rgba(255, 40, 0, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.ellipse(38, -1.3, 6.5, 2.5, 0.05, 0, Math.PI * 2);
    ctx.fill();

    // Curved nostril arc
    ctx.strokeStyle = '#08040d';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(41.5, -7.2, 1.4, Math.PI * 0.1, Math.PI * 1.1);
    ctx.stroke();

    // Curved ear fin
    ctx.fillStyle = skin.wingTop;
    ctx.strokeStyle = '#08040d';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(20, -10);
    ctx.quadraticCurveTo(12, -14, 11, -9);
    ctx.quadraticCurveTo(15, -7, 20, -7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Two smooth swept-back curved horns
    ctx.fillStyle = skin.horn;
    ctx.strokeStyle = '#08040d';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(23, -14);
    ctx.bezierCurveTo(17, -23, 8, -26, 3, -24);
    ctx.bezierCurveTo(10, -21, 17, -18, 21, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(20, -12);
    ctx.bezierCurveTo(13, -18, 6, -20, 2, -17);
    ctx.bezierCurveTo(8, -15, 14, -13, 18, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing orange eye (circle + highlight)
    ctx.save();
    ctx.shadowColor = skin.eye;
    ctx.shadowBlur = 9;
    ctx.fillStyle = skin.eye;
    ctx.beginPath();
    ctx.arc(29.5, -9.8, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#fff7cc';
    ctx.beginPath();
    ctx.arc(30.4, -10.7, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Front smooth curved bat wing with curved fingers & scalloped edge
    ctx.save();
    ctx.translate(-3, -3);
    ctx.fillStyle = skin.wingTop;
    ctx.strokeStyle = skin.wingStroke;
    ctx.lineWidth = 1.7;
    ctx.shadowColor = skin.glow;
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(4, 1);
    ctx.bezierCurveTo(-5, -18 + wingLift * 0.7, -24, -27 + wingLift, -38 + wingSweep * 0.45, -17 + wingLift);
    ctx.quadraticCurveTo(-29, -8 + wingLift * 0.5, -24, -2 + wingLift * 0.4);
    ctx.quadraticCurveTo(-18, -6 + wingLift * 0.25, -13, 2 + wingLift * 0.2);
    ctx.quadraticCurveTo(-7, -3, 4, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Curved wing finger bones
    ctx.strokeStyle = skin.horn;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.quadraticCurveTo(-14, -20 + wingLift * 0.75, -36 + wingSweep * 0.4, -16 + wingLift);
    ctx.moveTo(-2, -1);
    ctx.quadraticCurveTo(-14, -10 + wingLift * 0.45, -24, -2 + wingLift * 0.4);
    ctx.moveTo(-2, 0);
    ctx.quadraticCurveTo(-8, -4 + wingLift * 0.2, -13, 2 + wingLift * 0.2);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function drawObstacles() {
    for (const o of obstacles) {
      if (o.kind === 'toilet') {
        ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot);
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-14, -18, 12, 24, 4); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(4, 2, 16, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.ellipse(4, 2, 10, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (o.kind === 'laserwall') {
        ctx.save();
        const beamY = o.gapAtTop ? o.gapSize : 0, beamH = H - o.gapSize;
        ctx.fillStyle = 'rgba(255, 20, 68, 0.84)'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
        ctx.shadowColor = '#ff245b'; ctx.shadowBlur = 20;
        ctx.fillRect(o.x - o.w / 2, beamY, o.w, beamH);
        ctx.fillStyle = '#ffe4e6'; ctx.fillRect(o.x - 3, beamY, 6, beamH);
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#ffd700';
        ctx.fillRect(o.x - 14, beamY, 28, 12); ctx.strokeRect(o.x - 14, beamY, 28, 12);
        ctx.fillRect(o.x - 14, beamY + beamH - 12, 28, 12); ctx.strokeRect(o.x - 14, beamY + beamH - 12, 28, 12);
        ctx.restore();
      } else if (o.kind === 'spikecloud') {
        ctx.save(); ctx.translate(o.x, o.y);
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
          ctx.beginPath();
          ctx.moveTo(Math.cos(a - 0.18) * (o.r - 4), Math.sin(a - 0.18) * (o.r - 4));
          ctx.lineTo(Math.cos(a) * (o.r + 12), Math.sin(a) * (o.r + 12));
          ctx.lineTo(Math.cos(a + 0.18) * (o.r - 4), Math.sin(a + 0.18) * (o.r - 4));
          ctx.closePath();
          ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.6;
          ctx.fill(); ctx.stroke();
        }
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(0, 0, o.r * 0.78, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(-4, 0, 5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (o.kind === 'firetower') {
        ctx.save();
        const sg = ctx.createLinearGradient(o.x, o.y, o.x + o.w, o.y);
        sg.addColorStop(0, '#2a2438'); sg.addColorStop(0.5, '#1b1626'); sg.addColorStop(1, '#120e1a');
        ctx.fillStyle = sg; ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 2.2;
        ctx.fillRect(o.x, o.y, o.w, o.h); ctx.strokeRect(o.x, o.y, o.w, o.h);
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.24)'; ctx.lineWidth = 1.2;
        for (let by = o.y + 18; by < o.y + o.h - 14; by += 18) {
          ctx.beginPath(); ctx.moveTo(o.x + 2, by); ctx.lineTo(o.x + o.w - 2, by); ctx.stroke();
        }
        ctx.fillStyle = '#ffd700';
        const trimY = o.fromTop ? o.y + o.h - 8 : o.y;
        for (let bx = o.x + 4; bx < o.x + o.w - 6; bx += 14) ctx.fillRect(bx, trimY, 9, 8);
        const mouthY = o.fromTop ? o.y + o.h - 12 : o.y + 12, charging = o.fireTimer < 0.55;
        ctx.fillStyle = '#09060d'; ctx.strokeStyle = charging ? '#fff34d' : '#ff5500'; ctx.lineWidth = 2.5;
        ctx.shadowColor = '#ff5500'; ctx.shadowBlur = charging ? 18 : 8;
        ctx.beginPath(); ctx.ellipse(o.x + 10, mouthY, 9, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = charging ? '#fff56b' : '#ff4500';
        ctx.beginPath(); ctx.ellipse(o.x + 8, mouthY, charging ? 5 : 3, charging ? 8 : 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (o.kind === 'crystal') {
        ctx.save();
        const cg = ctx.createLinearGradient(o.x, o.y, o.x + o.w, o.y);
        cg.addColorStop(0, '#a855f7'); cg.addColorStop(1, '#581c87');
        ctx.fillStyle = cg; ctx.strokeStyle = '#f0abfc'; ctx.lineWidth = 2;
        ctx.shadowColor = '#e879f9'; ctx.shadowBlur = 12;
        ctx.beginPath();
        if (o.fromTop) {
          ctx.moveTo(o.x, 0); ctx.lineTo(o.x + o.w, 0);
          ctx.lineTo(o.x + o.w * 0.78, o.h * 0.8); ctx.lineTo(o.x + o.w * 0.48, o.h); ctx.lineTo(o.x + o.w * 0.18, o.h * 0.78);
        } else {
          ctx.moveTo(o.x, H); ctx.lineTo(o.x + o.w, H);
          ctx.lineTo(o.x + o.w * 0.82, o.y + o.h * 0.22); ctx.lineTo(o.x + o.w * 0.5, o.y); ctx.lineTo(o.x + o.w * 0.2, o.y + o.h * 0.2);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      } else if (o.kind === 'drone') {
        ctx.save(); ctx.translate(o.x, o.y);
        const propW = 10 + Math.abs(Math.sin(o.rotorPhase)) * 22;
        ctx.strokeStyle = '#24f0ff'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-propW, -o.r - 5); ctx.lineTo(propW, -o.r - 5); ctx.stroke();
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(-3, -o.r - 5, 6, 7);
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#24f0ff'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-o.r, 0); ctx.lineTo(-o.r * 0.5, -o.r * 0.85); ctx.lineTo(o.r * 0.65, -o.r * 0.85);
        ctx.lineTo(o.r, 0); ctx.lineTo(o.r * 0.65, o.r * 0.85); ctx.lineTo(-o.r * 0.5, o.r * 0.85);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ff245b'; ctx.shadowColor = '#ff245b'; ctx.shadowBlur = 10;
        ctx.fillRect(-14, -4, 14, 6);
        ctx.restore();
      } else if (o.kind === 'rocket') {
        ctx.save(); ctx.translate(o.x, o.y);
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        ctx.moveTo(14, -10); ctx.lineTo(28, -19); ctx.lineTo(28, -8); ctx.closePath();
        ctx.moveTo(14, 10); ctx.lineTo(28, 19); ctx.lineTo(28, 8); ctx.closePath();
        ctx.fill();
        const rg = ctx.createLinearGradient(0, -12, 0, 12);
        rg.addColorStop(0, '#ff4d6d'); rg.addColorStop(1, '#990024');
        ctx.fillStyle = rg; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-30, 0); ctx.quadraticCurveTo(-18, -13, 4, -11);
        ctx.lineTo(26, -10); ctx.lineTo(26, 10); ctx.lineTo(4, 11);
        ctx.quadraticCurveTo(-18, 13, -30, 0); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffd700'; ctx.fillRect(0, -10, 7, 20);
        ctx.restore();
      } else if (o.kind === 'arrow') {
        if (o.warnTime > 0) {
          ctx.save(); ctx.strokeStyle = 'rgba(255, 36, 91, 0.55)'; ctx.setLineDash([7, 7]); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(0, o.y); ctx.lineTo(W, o.y); ctx.stroke();
          ctx.fillStyle = '#ff245b'; ctx.font = '900 16px Impact, sans-serif'; ctx.textAlign = 'right';
          ctx.fillText('<!>', W - 12, o.y + 6);
          ctx.restore();
        } else {
          ctx.save(); ctx.translate(o.x, o.y);
          ctx.fillStyle = '#ff245b'; ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 1.4;
          ctx.shadowColor = '#ff245b'; ctx.shadowBlur = 10;
          ctx.fillRect(-16, -2.5, 34, 5); ctx.strokeRect(-16, -2.5, 34, 5);
          ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-12, -7); ctx.lineTo(-12, 7); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      } else if (o.kind === 'lavaball') {
        ctx.save(); ctx.translate(o.x, o.y);
        ctx.fillStyle = '#9a3412'; ctx.strokeStyle = '#ff8800'; ctx.lineWidth = 2.2;
        ctx.shadowColor = '#ff3300'; ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.arc(0, 0, o.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-o.r * 0.5, -4); ctx.lineTo(2, 3); ctx.lineTo(o.r * 0.45, -6); ctx.stroke();
        ctx.restore();
      } else if (o.kind === 'iceshard') {
        ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot);
        ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
        ctx.shadowColor = '#6be8ff'; ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.moveTo(0, -o.r); ctx.lineTo(o.r * 0.65, 0); ctx.lineTo(0, o.r); ctx.lineTo(-o.r * 0.65, 0);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      } else if (o.kind === 'bat') {
        ctx.save(); ctx.translate(o.x, o.y);
        const flap = Math.sin(o.phase * 2.2) * 10;
        ctx.fillStyle = '#2e0854'; ctx.strokeStyle = '#c026d3'; ctx.lineWidth = 2;
        ctx.shadowColor = '#d946ef'; ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(0, -4); ctx.quadraticCurveTo(-14, -18 + flap, -24, -4 + flap);
        ctx.quadraticCurveTo(-12, 6, 0, 8); ctx.quadraticCurveTo(12, 6, 24, -4 + flap);
        ctx.quadraticCurveTo(14, -18 + flap, 0, -4); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ff245b';
        ctx.beginPath(); ctx.arc(-5, 0, 2.5, 0, Math.PI * 2); ctx.arc(5, 0, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
  }

  function drawHazards() {
    for (const lt of lightnings) {
      ctx.save();
      if (lt.warnTime > 0) {
        const totalWarn = lt.maxWarnTime || 0.4;
        const progress = 1 - Math.max(0, Math.min(1, lt.warnTime / totalWarn));
        const pulse = 0.55 + 0.45 * Math.sin(progress * Math.PI * 6);
        const beamGrad = ctx.createLinearGradient(lt.x - 20, 0, lt.x + 20, 0);
        beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        beamGrad.addColorStop(0.5, `rgba(56, 189, 248, ${(0.22 + 0.34 * progress) * pulse})`);
        beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(lt.x - 20, 0, 40, H);
        ctx.strokeStyle = `rgba(253, 224, 71, ${0.35 + 0.55 * progress})`;
        ctx.lineWidth = 1.5 + progress * 2;
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.moveTo(lt.x, 0);
        ctx.lineTo(lt.x, H);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 14 + progress * 12;
        ctx.fillStyle = '#fde047';
        ctx.font = '900 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚡', lt.x, H * 0.18);
      } else {
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 22;
        ctx.beginPath(); ctx.moveTo(lt.x, 0);
        for (let y = 40; y < H; y += 50) ctx.lineTo(lt.x + (Math.random() - 0.5) * 20, y);
        ctx.lineTo(lt.x, H); ctx.stroke();
      }
      ctx.restore();
    }
    const cfg = STAGES[currentStage];
    if (cfg && cfg.risingLava && lavaLevel > 0) {
      ctx.save();
      const lg = ctx.createLinearGradient(0, H - lavaLevel, 0, H);
      lg.addColorStop(0, '#ff8800'); lg.addColorStop(0.25, '#ea580c'); lg.addColorStop(1, '#7c2d12');
      ctx.fillStyle = lg; ctx.shadowColor = '#ff5500'; ctx.shadowBlur = 18;
      ctx.fillRect(0, H - lavaLevel, W, lavaLevel);
      ctx.fillStyle = '#fef08a'; ctx.fillRect(0, H - lavaLevel, W, 4);
      ctx.restore();
    }
    for (const pz of pizzas) {
      ctx.save(); ctx.translate(pz.x, pz.y);
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(-12, -12); ctx.lineTo(12, -12); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(0, -3, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  function drawShields() {
    for (const sh of shields) {
      ctx.save(); ctx.translate(sh.x, sh.y);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
      ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(0, 0, sh.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e0f2fe'; ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🛡️', 0, 1);
      ctx.restore();
    }
  }

  function drawProjectiles() {
    for (const p of projectiles) {
      ctx.save();
      if (p.kind === 'memebomb') {
        ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 3; ctx.shadowColor = '#4ade80'; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#052e16'; ctx.font = '900 12px Impact, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('LOL', p.x, p.y);
      } else if (p.kind === 'fireball' || p.kind === 'firefeather') {
        ctx.fillStyle = '#ff6a00'; ctx.shadowColor = '#ff3300'; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff56b'; ctx.beginPath(); ctx.arc(p.x - 2, p.y, p.r * 0.52, 0, Math.PI * 2); ctx.fill();
      } else if (p.kind === 'divephoenix') {
        ctx.fillStyle = '#ff245b'; ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 3; ctx.shadowColor = '#ff5500'; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.moveTo(p.x - 28, p.y); ctx.lineTo(p.x + 22, p.y - 18); ctx.lineTo(p.x + 12, p.y); ctx.lineTo(p.x + 22, p.y + 18); ctx.closePath();
        ctx.fill(); ctx.stroke();
      } else if (p.kind === 'note') {
        ctx.fillStyle = '#24f0ff'; ctx.shadowColor = '#24f0ff'; ctx.shadowBlur = 12;
        ctx.font = '900 28px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('♫', p.x, p.y);
      } else if (p.kind === 'feather') {
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = '#ffd700'; ctx.strokeStyle = '#ff8800'; ctx.lineWidth = 1.5; ctx.shadowColor = '#ffd700'; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.ellipse(0, 0, 12, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (p.kind === 'egg') {
        ctx.fillStyle = '#9a3412'; ctx.strokeStyle = '#ff8800'; ctx.lineWidth = 3; ctx.shadowColor = '#ff4500'; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (p.kind === 'basswave' || p.kind === 'screamwave' || p.kind === 'flamewall' || p.kind === 'voidbreath' || p.kind === 'tailswipe') {
        ctx.fillStyle = p.kind === 'basswave' ? 'rgba(184, 41, 255, 0.85)' :
          p.kind === 'screamwave' ? 'rgba(255, 110, 0, 0.85)' :
          p.kind === 'voidbreath' ? 'rgba(139, 92, 246, 0.92)' :
          p.kind === 'tailswipe' ? 'rgba(168, 85, 247, 0.88)' : 'rgba(255, 68, 0, 0.88)';
        ctx.strokeStyle = p.kind === 'voidbreath' ? '#24f0ff' : p.kind === 'flamewall' ? '#fef08a' : '#ffd700';
        ctx.lineWidth = 3; ctx.shadowColor = p.kind === 'voidbreath' ? '#a855f7' : '#ff5500'; ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.roundRect(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, 12); ctx.fill(); ctx.stroke();
      } else if (p.kind === 'duckbolt') {
        ctx.fillStyle = '#ffd700'; ctx.shadowColor = '#ffd700'; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawBoss() {
    if (!boss.active) return;
    if (boss.type === 'phoenix' && boss.diveState === 'warn') {
      ctx.save(); ctx.strokeStyle = 'rgba(255, 85, 0, 0.75)'; ctx.setLineDash([10, 8]); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, boss.diveWarnY); ctx.lineTo(W, boss.diveWarnY); ctx.stroke(); ctx.restore();
    }
    if (boss.type === 'crystalgolem' && boss.breathWarnTimer > 0) {
      ctx.save();
      const gapH = Math.max(138, drake.h * 2.45);
      ctx.fillStyle = 'rgba(168, 85, 247, 0.25)';
      ctx.fillRect(0, 0, W, Math.max(0, boss.breathGapY - gapH / 2));
      ctx.fillRect(0, boss.breathGapY + gapH / 2, W, H);
      ctx.restore();
    }
    if (boss.type === 'memeking') {
      if (boss.tongueWarnTimer > 0) {
        ctx.save(); ctx.strokeStyle = 'rgba(244, 114, 182, 0.7)'; ctx.setLineDash([8, 6]); ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, boss.tongueY); ctx.lineTo(boss.x, boss.tongueY); ctx.stroke(); ctx.restore();
      } else if (boss.tongueActiveTimer > 0) {
        ctx.save(); ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#be185d'; ctx.lineWidth = 3;
        ctx.fillRect(0, boss.tongueY - 11, boss.x - 20, 22); ctx.strokeRect(0, boss.tongueY - 11, boss.x - 20, 22); ctx.restore();
      }
    }

    ctx.save();
    ctx.translate(boss.x, boss.y);
    ctx.rotate(boss.spinAngle);
    const s = (H * 0.30) / 140;
    ctx.scale(s, s);
    const flashWhite = boss.hitFlash > 0 || (boss.lungeWarnTimer > 0 && Math.floor(boss.lungeWarnTimer * 16) % 2 === 0) || (boss.diveState === 'warn' && Math.floor(boss.diveTimer * 16) % 2 === 0);

    if (boss.type === 'kraken') {
      // SHADOW KRAKEN
      const glowCol = boss.phase >= 3 ? '#ff245b' : '#b829ff';
      const headCol = flashWhite ? '#ffffff' : '#2b0947';
      ctx.strokeStyle = flashWhite ? '#ffffff' : glowCol; ctx.lineWidth = 8; ctx.lineCap = 'round';
      for (const side of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
          const yBase = -10 + i * 14, wave = Math.sin(boss.animTime * (boss.phase >= 3 ? 9 : 4) + i + side) * 14;
          ctx.beginPath(); ctx.moveTo(side * 22, yBase);
          ctx.quadraticCurveTo(side * 52, yBase + wave, side * 68, yBase + 16 - wave * 0.5);
          ctx.stroke();
        }
      }
      ctx.fillStyle = headCol; ctx.strokeStyle = '#24f0ff'; ctx.lineWidth = 3;
      ctx.shadowColor = glowCol; ctx.shadowBlur = 22;
      ctx.beginPath(); ctx.ellipse(0, -10, 40, 44, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ff245b';
      ctx.beginPath(); ctx.ellipse(-15, -14, 9, 5, 0.25, 0, Math.PI * 2); ctx.ellipse(15, -14, 9, 5, -0.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#120b21'; ctx.strokeStyle = '#24f0ff'; ctx.lineWidth = 2.5;
      ctx.fillRect(-52, 26, 104, 30); ctx.strokeRect(-52, 26, 104, 30);
    } else if (boss.type === 'lavagolem') {
      // LAVA GOLEM
      const rockCol = flashWhite ? '#ffffff' : '#291512';
      const floatFist = Math.sin(boss.animTime * 4) * 10;
      ctx.shadowColor = '#ff5500'; ctx.shadowBlur = 24;
      // Floating molten fists
      ctx.fillStyle = rockCol; ctx.strokeStyle = '#ff7b00'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(-72, -16 + floatFist, 28, 34, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(42, -16 - floatFist, 28, 34, 8); ctx.fill(); ctx.stroke();
      // Jagged basalt shoulders & torso
      ctx.beginPath();
      ctx.moveTo(-46, -24); ctx.lineTo(-22, -52); ctx.lineTo(22, -52); ctx.lineTo(46, -24);
      ctx.lineTo(38, 42); ctx.lineTo(-38, 42); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Glowing magma chest core & cracks
      ctx.fillStyle = '#ff6a00';
      ctx.beginPath(); ctx.arc(0, 6, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(0, 6, 7, 0, Math.PI * 2); ctx.fill();
      // Glowing visor eyes
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-20, -34, 14, 7); ctx.fillRect(6, -34, 14, 7);
      ctx.shadowBlur = 0;
    } else if (boss.type === 'phoenix') {
      // STORM PHOENIX
      const bodyCol = flashWhite ? '#ffffff' : '#2a0845';
      const wf = Math.sin(boss.animTime * 9) * 20;
      ctx.shadowColor = '#ff5500'; ctx.shadowBlur = 24;
      ctx.fillStyle = '#ff5500'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.quadraticCurveTo(20, -64 + wf, 58, -48 + wf); ctx.quadraticCurveTo(38, -14, 10, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 12); ctx.quadraticCurveTo(22, 62 - wf, 56, 46 - wf); ctx.quadraticCurveTo(36, 16, 10, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = bodyCol; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(-4, 4, 34, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-28, -16, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffd700';
      ctx.beginPath(); ctx.moveTo(-46, -18); ctx.lineTo(-68, -10); ctx.lineTo(-42, -5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(-34, -20, 5, 0, Math.PI * 2); ctx.fill();
    } else if (boss.type === 'crystalgolem') {
      // CRYSTAL GOLEM
      const bodyCol = flashWhite ? '#ffffff' : '#1e0b36';
      const floatShard = Math.sin(boss.animTime * 4.5) * 9;
      ctx.shadowColor = '#d946ef'; ctx.shadowBlur = 24;
      ctx.fillStyle = '#a855f7'; ctx.strokeStyle = '#24f0ff'; ctx.lineWidth = 2.5;
      // Orbiting crystal shoulders
      ctx.beginPath(); ctx.moveTo(-64, -10 + floatShard); ctx.lineTo(-50, -34 + floatShard); ctx.lineTo(-36, -10 + floatShard); ctx.lineTo(-50, 16 + floatShard); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(36, -10 - floatShard); ctx.lineTo(50, -34 - floatShard); ctx.lineTo(64, -10 - floatShard); ctx.lineTo(50, 16 - floatShard); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Main faceted golem monolith
      ctx.fillStyle = bodyCol; ctx.strokeStyle = '#f0abfc'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -62); ctx.lineTo(38, -28); ctx.lineTo(30, 44); ctx.lineTo(0, 56); ctx.lineTo(-30, 44); ctx.lineTo(-38, -28);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Prism core & cyclops slit
      ctx.fillStyle = '#24f0ff';
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(14, 8); ctx.lineTo(0, 26); ctx.lineTo(-14, 8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ff245b'; ctx.fillRect(-16, -34, 32, 7);
      ctx.shadowBlur = 0;
    } else {
      // THE MEME KING
      const bodyCol = flashWhite ? '#ffffff' : '#16a34a';
      ctx.shadowColor = '#4ade80'; ctx.shadowBlur = 20;
      ctx.fillStyle = bodyCol; ctx.strokeStyle = '#052e16'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 12, 46, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-20, -24, 14, 0, Math.PI * 2); ctx.arc(14, -24, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#090610'; ctx.fillRect(-38, -28, 62, 14);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(-32, -25, 10, 4); ctx.fillRect(4, -25, 10, 4);
      ctx.fillStyle = '#ffd700'; ctx.strokeStyle = '#b829ff'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-24, -36); ctx.lineTo(-26, -56); ctx.lineTo(-14, -44); ctx.lineTo(-4, -60);
      ctx.lineTo(6, -44); ctx.lineTo(18, -56); ctx.lineTo(14, -36); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    if (boss.statusTimer > 0 && boss.statusText) {
      ctx.save();
      ctx.font = '900 17px Impact, Arial Black, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4; ctx.strokeStyle = '#090610';
      const ty = boss.y - boss.h * 0.56;
      ctx.strokeText(boss.statusText, boss.x, ty);
      ctx.fillStyle = boss.phase >= 3 ? '#ff245b' : '#ffd700';
      ctx.fillText(boss.statusText, boss.x, ty);
      ctx.restore();
    }
  }

  function drawLevelBanner() {
    if (levelBannerTimer <= 0 || state !== 'playing') return;
    const cfg = STAGES[currentStage] || STAGES[1];
    ctx.save();
    ctx.globalAlpha = Math.min(1, levelBannerTimer * 1.4);
    ctx.textAlign = 'center';
    ctx.font = `900 ${Math.min(44, Math.max(24, W * 0.06))}px Impact, Arial Black, sans-serif`;
    ctx.lineWidth = 6; ctx.strokeStyle = '#090610';
    ctx.strokeText(cfg.title, W / 2, H * 0.32);
    ctx.fillStyle = '#ffd700'; ctx.shadowColor = '#b829ff'; ctx.shadowBlur = 18;
    ctx.fillText(cfg.title, W / 2, H * 0.32);
    ctx.restore();
  }

  function draw() {
    ctx.save();
    if (shakeTime > 0) ctx.translate((Math.random() - 0.5) * shakePower * 2, (Math.random() - 0.5) * shakePower * 2);
    if (glitchFlash > 0) ctx.translate((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10);
    ctx.clearRect(-20, -20, W + 40, H + 40);
    drawBackground();
    drawHazards();
    for (const d of ducks) drawRubberDuck(ctx, d.x, d.y, d.r, d.shades, d.phase);
    drawShields();
    drawObstacles();
    drawProjectiles();
    drawBoss();
    drawDrake();
    drawLevelBanner();
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const ft of floatTexts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.font = '900 15px Impact, Arial Black, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3; ctx.strokeStyle = '#090610';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
    if (glitchFlash > 0) {
      ctx.fillStyle = 'rgba(36, 240, 255, 0.16)';
      ctx.fillRect(0, Math.random() * H, W, 24);
    }
    if (state === 'victory') {
      for (const c of confetti) {
        ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
        ctx.fillStyle = c.color; ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  function updateJoystickFromPointer(clientX, clientY) {
    const base = $('joy-base'), knob = $('joy-knob');
    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const rawDx = clientX - cx, rawDy = clientY - cy, dist = Math.hypot(rawDx, rawDy);
    let knobDx = rawDx, knobDy = rawDy;
    if (dist > JOY_MAX_R) { knobDx = (rawDx / dist) * JOY_MAX_R; knobDy = (rawDy / dist) * JOY_MAX_R; }
    knob.style.transform = `translate(${knobDx}px, ${knobDy}px)`;
    if (dist <= JOY_DEADZONE) {
      joyVecX = 0; joyVecY = 0;
    } else {
      const push = Math.min(1, (dist - JOY_DEADZONE) / (JOY_MAX_R - JOY_DEADZONE));
      joyVecX = (rawDx / dist) * push;
      joyVecY = (rawDy / dist) * push;
    }
  }

  $('joy-base').addEventListener('mousedown', (e) => {
    if (e.button !== 0 || state !== 'playing') return;
    e.preventDefault(); ensureAudio(); joyActive = true;
    updateJoystickFromPointer(e.clientX, e.clientY);
  });
  window.addEventListener('mousemove', (e) => { if (joyActive && joyTouchId === null && state === 'playing') updateJoystickFromPointer(e.clientX, e.clientY); });
  window.addEventListener('mouseup', () => { if (joyActive && joyTouchId === null) resetJoystickVisual(); });

  $('joy-base').addEventListener('touchstart', (e) => {
    if (state !== 'playing') return;
    e.preventDefault(); ensureAudio();
    const t = e.changedTouches[0];
    joyActive = true; joyTouchId = t.identifier;
    updateJoystickFromPointer(t.clientX, t.clientY);
  }, { passive: false });

  window.addEventListener('touchmove', (e) => {
    if (!joyActive || joyTouchId === null || state !== 'playing') return;
    for (const t of e.changedTouches) {
      if (t.identifier === joyTouchId) {
        e.preventDefault();
        updateJoystickFromPointer(t.clientX, t.clientY);
        break;
      }
    }
  }, { passive: false });

  function handleTouchEnd(e) {
    if (!joyActive || joyTouchId === null) return;
    for (const t of e.changedTouches) {
      if (t.identifier === joyTouchId) { resetJoystickVisual(); break; }
    }
  }
  window.addEventListener('touchend', handleTouchEnd, { passive: false });
  window.addEventListener('touchcancel', handleTouchEnd, { passive: false });

  $('dash-btn').addEventListener('click', (e) => { e.preventDefault(); ensureAudio(); triggerDash(); });
  $('dash-btn').addEventListener('touchstart', (e) => { e.preventDefault(); ensureAudio(); triggerDash(); }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); keys.up = true; }
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); keys.down = true; }
    else if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); keys.left = true; }
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); keys.right = true; }
    else if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyE') {
      if (state === 'playing') { e.preventDefault(); triggerDash(); }
    } else if (e.code === 'Escape' || e.code === 'KeyP') {
      if (state === 'playing' || state === 'paused') togglePause();
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = false;
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = false;
    else if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
  });

  function togglePause() {
    if (state === 'playing') {
      state = 'paused';
      keys.up = keys.down = keys.left = keys.right = false;
      resetJoystickVisual();
      $('pause-screen').classList.remove('hidden');
    } else if (state === 'paused') {
      state = 'playing';
      $('pause-screen').classList.add('hidden');
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    localStorage.setItem(KEYS.muted, isMuted ? '1' : '0');
    updateSettingsUI();
    if (!isMuted) playCoinChime();
  }

  function updateSettingsUI() {
    $('settings-mute-btn').textContent = isMuted ? '🔇 OFF' : '🔊 ON';
    $('mute-btn').textContent = isMuted ? '🔇' : '🔊';
    $('sens-slider').value = String(sensitivityPct);
    const sv = $('sens-value');
    if (sv) sv.textContent = `${sensitivityPct}%`;
    const today = new Date().toDateString();
    if (localStorage.getItem(KEYS.dailyDate) === today) {
      $('daily-btn').classList.add('claimed');
      $('daily-btn').textContent = 'CLAIMED';
    } else {
      $('daily-btn').classList.remove('claimed');
      $('daily-btn').textContent = 'CLAIM +50 🪙';
    }
    updateHUD();
  }

  $('pause-btn').addEventListener('click', togglePause);
  $('mute-btn').addEventListener('click', toggleMute);
  $('settings-mute-btn').addEventListener('click', toggleMute);
  $('sens-slider').addEventListener('input', (e) => {
    sensitivityPct = parseInt(e.target.value, 10) || 40;
    const sv = $('sens-value');
    if (sv) sv.textContent = `${sensitivityPct}%`;
    saveProgress();
  });

  document.querySelectorAll('.diff-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      difficulty = btn.dataset.diff;
      saveProgress();
      renderDifficultyBtns();
    });
  });

  $('home-play-btn').addEventListener('click', () => launchWithStoryCheck(unlockedStage, true));
  $('home-stages-btn').addEventListener('click', () => { hideAllScreens(); renderStagesHub(); $('stages-screen').classList.remove('hidden'); });
  $('home-lore-btn').addEventListener('click', () => { hideAllScreens(); $('lore-screen').classList.remove('hidden'); if (window.renderLoreBook) window.renderLoreBook(); });
  $('home-vault-btn').addEventListener('click', () => openVault('title'));
  $('home-settings-btn').addEventListener('click', () => { hideAllScreens(); updateSettingsUI(); $('settings-screen').classList.remove('hidden'); });

  $('stages-back-btn').addEventListener('click', showTitleMenu);
  $('chapter-back-btn').addEventListener('click', () => { hideAllScreens(); renderStagesHub(); $('stages-screen').classList.remove('hidden'); });
  $('lore-back-btn').addEventListener('click', showTitleMenu);
  $('settings-back-btn').addEventListener('click', showTitleMenu);

  document.querySelectorAll('.lore-tabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => { activeLoreTab = btn.dataset.ltab; if (window.renderLoreBook) window.renderLoreBook(); });
  });

  $('daily-btn').addEventListener('click', () => {
    const today = new Date().toDateString();
    if (localStorage.getItem(KEYS.dailyDate) === today) return;
    addCoins(50);
    localStorage.setItem(KEYS.dailyDate, today);
    saveProgress();
    updateSettingsUI();
    playLevelUp();
    showToast('🎁 +50 Duck Coins Claimed!');
  });

  $('story-continue-btn').addEventListener('click', () => {
    if (state === 'story') startStage(pendingStoryStage, $('story-screen').dataset.resetStats === '1');
  });
  $('col-popup-btn').addEventListener('click', () => {
    $('collectable-modal').classList.add('hidden');
    $('victory-screen').classList.remove('hidden');
  });

  $('resume-btn').addEventListener('click', togglePause);
  if ($('pause-restart-btn')) $('pause-restart-btn').addEventListener('click', () => startStage(currentStage, true));
  $('pause-menu-btn').addEventListener('click', showTitleMenu);
  $('next-level-btn').addEventListener('click', () => launchWithStoryCheck(Math.min(TOTAL_STAGES, currentStage + 1), false));
  $('levelup-menu-btn').addEventListener('click', showTitleMenu);
  $('restart-btn').addEventListener('click', () => startStage(currentStage, true));
  $('hoard-btn').addEventListener('click', () => openVault('gameover'));
  $('go-menu-btn').addEventListener('click', showTitleMenu);

  $('victory-next-btn').addEventListener('click', () => launchWithStoryCheck(parseInt($('victory-next-btn').dataset.next || '7', 10), false));
  $('victory-vault-btn').addEventListener('click', () => openVault('victory'));
  $('victory-menu-btn').addEventListener('click', showTitleMenu);

  document.querySelectorAll('.vault-tabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => { activeVaultTab = btn.dataset.tab; renderVaultUI(); });
  });
  $('back-btn').addEventListener('click', () => {
    $('hoard-screen').classList.add('hidden');
    if (returnToOnVaultBack === 'gameover') $('gameover-screen').classList.remove('hidden');
    else if (returnToOnVaultBack === 'victory') $('victory-screen').classList.remove('hidden');
    else showTitleMenu();
  });

  $('checkout-confirm').addEventListener('click', () => {
    if (!pendingBillingPack) return;
    dragonCredits += pendingBillingPack.credits;
    saveProgress();
    updateHUD();
    playLevelUp();
    $('checkout-modal').classList.add('hidden');
    pendingBillingPack = null;
    renderVaultUI();
  });
  $('checkout-cancel').addEventListener('click', () => { $('checkout-modal').classList.add('hidden'); pendingBillingPack = null; });

  window.addEventListener('resize', () => {
    resize();
    if (!$('hoard-screen').classList.contains('hidden')) drawHoardVault();
  });

  if (window.initAdminUI) window.initAdminUI(showToast);
  resize();
  initBackground();
  drake.reset();
  updateSettingsUI();
  showTitleMenu();
  requestAnimationFrame(loop);
})();
