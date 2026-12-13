// FILE 4/5 - lore.js - DUCK HOARD DRAGON
(() => {
  window.LORE_STORAGE_KEY = 'wavelord_duckhoard_lore_v2';

  window.CHAPTER_META = {
    1: { name: 'The Sunken Farm', artEmoji: '🐙', artBg: 'linear-gradient(135deg, #1b0a33, #4c1d95)' },
    2: { name: 'The Molten Forge', artEmoji: '🌋', artBg: 'linear-gradient(135deg, #450a0a, #ea580c)' },
    3: { name: 'The Storm Sky', artEmoji: '⚡', artBg: 'linear-gradient(135deg, #1e1b4b, #7c3aed)' },
    4: { name: 'The Crystal Rift', artEmoji: '💎', artBg: 'linear-gradient(135deg, #1e0538, #c026d3)' },
    5: { name: 'The Chaos Swamp', artEmoji: '🐸', artBg: 'linear-gradient(135deg, #064e3b, #22c55e)' }
  };

  window.COLLECTABLES = {
    kraken_headphones: { id: 'kraken_headphones', icon: '🎧', name: 'Abyssal Sub-Core', lore: 'Shadow Kraken used stolen ducks as floating bass buoys.' },
    golden_egg: { id: 'golden_egg', icon: '🌋', name: 'Molten Magma Heart', lore: 'Lava Golem forged armored vaults to melt every squeak.' },
    phoenix_feather: { id: 'phoenix_feather', icon: '🪶', name: 'Storm-Forged Plume', lore: 'Crackles with eternal lightning and phoenix embers.' },
    void_crown: { id: 'void_crown', icon: '💎', name: 'Prism Shatter Crown', lore: 'Crystal Golem tried to trap the hoard in refracted glass.' },
    meme_shades: { id: 'meme_shades', icon: '🕶️', name: 'Chaos Swamp Shades', lore: 'Forged in pure swamp absurdity. Wavelord approved.' }
  };

  window.getDefaultLore = function () {
    return {
      characters: [
        {
          id: 'wavelord_dragon',
          name: 'Ignis, The Duck Hoard Dragon',
          img: 'CARD_IMAGE_URL',
          bio: 'Every dragon sleeps on cold, lifeless gold. Ignis burned his treasure room after realizing gold never squeaks back. One day he rescued a scarred rubber duck from a flooded tavern—its fearless squeak echoed louder than thunder. Now he hoards rubber ducks as living trophies of chaos and joy, scorching any tyrant who dares touch them.',
          quotes: [
            'Gold is cold trash. Ducks have soul.',
            'Touch one yellow squeaker and taste dragonfire.',
            'My hoard echoes louder than your kingdom.'
          ]
        },
        {
          id: 'kraken_dj',
          name: 'Shadow Kraken',
          img: 'CARD_IMAGE_URL',
          bio: 'A deep-sea acoustic titan who crawled ashore when bass vibrations from the surface woke him up. Shadow Kraken steals ducks to line his sunken rave trench as sonar buoys, hating anyone who hoards more noise than his sub-bass tentacles.',
          quotes: [
            'DROP THE BASS... AND HAND OVER THE DUCKS.',
            'Eight arms, zero mercy, deafening depths.',
            'Your dragon fire cannot drown out the abyss.'
          ]
        },
        {
          id: 'goose_queen',
          name: 'Lava Golem',
          img: 'CARD_IMAGE_URL',
          bio: 'Born in the deepest magma vents of the Molten Forge, Lava Golem despises anything soft, bright, or cheerful. He raided the dragon’s border vaults to bury the rubber ducks beneath volcanic obsidian—only to discover they refused to melt.',
          quotes: [
            'EVERYTHING BURNS. WHY DO THESE YELLOW THINGS SQUEAK?!',
            'Magma obeys silence. Bow to the Forge.',
            'I will crush that red wyrm into ash.'
          ]
        },
        {
          id: 'shadow_phoenix',
          name: 'Storm Phoenix',
          img: 'CARD_IMAGE_URL',
          bio: 'An immortal tempest bird woven from thunderclouds and wildfire. Storm Phoenix believes only creatures of pure sky lightning deserve to rule the clouds, so he hijacked the dragon’s aerial duck routes to fuel his storm throne.',
          quotes: [
            'The sky belongs to lightning, not some lizard!',
            'Catch a hurricane of burning feathers!',
            'Every duck in the clouds feeds my storm.'
          ]
        },
        {
          id: 'void_king',
          name: 'Crystal Golem',
          img: 'CARD_IMAGE_URL',
          bio: 'An ancient sentinel of living amethyst and obsidian mirrors. Crystal Golem hoards ducks inside refracting prism cages because their absurd bright yellow chaos is the only thing that makes his cold stone heart glow.',
          quotes: [
            'Order demands containment. The ducks stay in the prisms.',
            'A thousand lasers guard my silent sanctuary.',
            'You cannot shatter perfection, dragon.'
          ]
        },
        {
          id: 'meme_king',
          name: 'The Meme King',
          img: 'CARD_IMAGE_URL',
          bio: 'Warlord of the Chaos Swamp at the edge of the map. He steals rubber ducks purely to crown them in bizarre swamp shrines and drive trespassers insane with flying toilets and rainstorms of pizza.',
          quotes: [
            'I AM THE CHAOS. THE CHAOS IS ME.',
            'Try dodging a flying toilet while laughing!',
            'Wavelord built the swamp, I just run the madness.'
          ]
        }
      ],
      storybook: [
        {
          id: 'ch1',
          chapter: 1,
          title: 'Chapter 1: The Sunken Farm',
          img: 'IMAGE_PLACEHOLDER',
          text: 'Under Wavelord skies, the crimson dragon Ignis woke to an empty nest—his prized rubber ducks had been dragged to the coast by Shadow Kraken. Taking flight, Ignis dives through drones and firetowers to reclaim the first flock.'
        },
        {
          id: 'ch2',
          chapter: 2,
          title: 'Chapter 2: The Molten Forge',
          img: 'IMAGE_PLACEHOLDER',
          text: 'The trail leads into blistering volcanic spires where the Lava Golem locked thousands of ducks inside basalt vaults. Ignis must brave rising magma and ice-storm crosswinds before the hoard is sealed forever.'
        },
        {
          id: 'ch3',
          chapter: 3,
          title: 'Chapter 3: The Storm Sky',
          img: 'IMAGE_PLACEHOLDER',
          text: 'High above the ash, Storm Phoenix tore open the atmosphere with hurricane winds and mirror illusions. Ignis must soar through lightning strikes to break the tempest blockade.'
        },
        {
          id: 'ch4',
          chapter: 4,
          title: 'Chapter 4: The Crystal Rift',
          img: 'IMAGE_PLACEHOLDER',
          text: 'Deep inside a fractured realm of neon cities, flooded trenches, and sky palaces, the towering Crystal Golem guards the rarest ducks behind sweeping laser walls.'
        },
        {
          id: 'ch5',
          chapter: 5,
          title: 'Chapter 5: The Chaos Swamp',
          img: 'IMAGE_PLACEHOLDER',
          text: 'At the edge of the world lies the Chaos Swamp—warped by glitch storms, falling pizza, and flying toilets under the rule of The Meme King. One final flight decides who rules the Duck Hoard.'
        }
      ],
      worlds: [
        { id: 'w1', name: 'The Sunken Farm', lore: 'Flooded coastal barns buzzing with security drones, arrow traps, and Shadow Kraken’s deep-bass shockwaves.' },
        { id: 'w2', name: 'The Molten Forge', lore: 'Volcanic chimneys and frozen storm pockets where Lava Golem smelts stolen treasure into armor.' },
        { id: 'w3', name: 'The Storm Sky', lore: 'Shattered cloud citadels lashed by vertical lightning bolts, tornados, and mind-bending mirror winds.' },
        { id: 'w4', name: 'The Crystal Rift', lore: 'Prism canyons, neon skyline towers, abyssal seas, and golden sky palaces guarded by laser gates.' },
        { id: 'w5', name: 'The Chaos Swamp', lore: 'A reality-warping bog where gravity glitches, pizza rains down, and Wavelord chaos reigns.' }
      ],
      cards: [
        { id: 'wavelord_dragon', name: 'Ignis, Hoard Dragon', rarity: 'Legendary', hp: 180, power: 95, img: 'CARD_IMAGE_URL', quote: 'Gold is trash. Ducks are power.', unlockHint: 'Starter Card' },
        { id: 'kraken_dj', name: 'Shadow Kraken', rarity: 'Rare', hp: 100, power: 72, img: 'CARD_IMAGE_URL', quote: 'DROP THE BASS... AND THE DUCKS.', unlockHint: 'Beat Boss 1 to unlock' },
        { id: 'goose_queen', name: 'Lava Golem', rarity: 'Epic', hp: 150, power: 84, img: 'CARD_IMAGE_URL', quote: 'Magma obeys silence.', unlockHint: 'Beat Boss 2 to unlock' },
        { id: 'shadow_phoenix', name: 'Storm Phoenix', rarity: 'Epic', hp: 200, power: 91, img: 'CARD_IMAGE_URL', quote: 'The sky burns with lightning!', unlockHint: 'Beat Boss 3 to unlock' },
        { id: 'void_king', name: 'Crystal Golem', rarity: 'Legendary', hp: 250, power: 97, img: 'CARD_IMAGE_URL', quote: 'Contained in eternal prism.', unlockHint: 'Beat Boss 4 to unlock' },
        { id: 'meme_king', name: 'The Meme King', rarity: 'Legendary', hp: 300, power: 99, img: 'CARD_IMAGE_URL', quote: 'I AM THE CHAOS. THE CHAOS IS ME.', unlockHint: 'Beat Boss 5 to unlock' }
      ],
      posters: [
        { id: 'p1', ch: 1, title: 'Sunken Farm Poster', tagline: 'Shadow Kraken vs The Crimson Dragon', chars: 'Ignis Dragon, Shadow Kraken', img: 'CARD_IMAGE_URL' },
        { id: 'p2', ch: 2, title: 'Molten Forge Poster', tagline: 'No Gold Allowed. Squeakers Only.', chars: 'Ignis Dragon, Lava Golem', img: 'CARD_IMAGE_URL' },
        { id: 'p3', ch: 3, title: 'Storm Sky Poster', tagline: 'Ruling the Hurricane & Fire', chars: 'Ignis Dragon, Storm Phoenix', img: 'CARD_IMAGE_URL' },
        { id: 'p4', ch: 4, title: 'Crystal Rift Poster', tagline: 'Shatter the Prism Fortress', chars: 'Ignis Dragon, Crystal Golem', img: 'CARD_IMAGE_URL' },
        { id: 'p5', ch: 5, title: 'Chaos Swamp Poster', tagline: 'Flying Toilets. Pizza Rain. Pure Chaos.', chars: 'Ignis Dragon, The Meme King', img: 'CARD_IMAGE_URL' }
      ]
    };
  };

  function loadLoreData() {
    try {
      const raw = localStorage.getItem(window.LORE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.characters && parsed.storybook && parsed.worlds && parsed.cards && parsed.posters) {
          return parsed;
        }
      }
    } catch {}
    return window.getDefaultLore();
  }

  window.loreData = loadLoreData();

  window.saveLoreData = function () {
    localStorage.setItem(window.LORE_STORAGE_KEY, JSON.stringify(window.loreData));
  };

  window.renderImgPlaceholder = function (url, label = 'ADD YOUR IMAGE HERE') {
    const hasReal = url && url !== 'CARD_IMAGE_URL' && url !== 'IMAGE_PLACEHOLDER';
    return `<div class="img-placeholder">${
      hasReal
        ? `<img src="${url}" alt="Lore Art" />`
        : `<img src="${url || 'CARD_IMAGE_URL'}" alt="" style="display:none" /><span>🖼️ ${label}</span>`
    }</div>`;
  };

  window.openCardModal = function (c) {
    if (window.DHD_BRIDGE && window.DHD_BRIDGE.markLoreRead) window.DHD_BRIDGE.markLoreRead(c.id);
    const charInfo = window.loreData.characters.find((x) => x.id === c.id);
    const body = document.getElementById('card-modal-body');
    const modal = document.getElementById('card-modal');
    if (!body || !modal) return;
    body.innerHTML = `
      <div class="tcg-top" style="font-size:1rem; margin-bottom:6px;">
        <span>${c.name}</span>
        <span class="tcg-rarity ${String(c.rarity || 'rare').toLowerCase()}">${c.rarity}</span>
      </div>
      ${window.renderImgPlaceholder(c.img, 'ADD YOUR IMAGE HERE')}
      <div class="tcg-stats" style="font-size:0.86rem; margin:8px 0;"><span>HP: ${c.hp}</span><span>POWER: ${c.power}</span></div>
      <p style="font-size:0.8rem; color:#f3e8ff; text-align:left;">${charInfo ? charInfo.bio : c.quote}</p>
      <p style="font-size:0.74rem; color:var(--cyan); text-align:left;">${charInfo ? (charInfo.quotes || []).map((q) => `• "${q}"`).join('<br>') : ''}</p>
      <button class="street-btn secondary" id="close-card-modal" type="button">CLOSE</button>`;
    modal.classList.remove('hidden');
    document.getElementById('close-card-modal').onclick = () => modal.classList.add('hidden');
  };

  window.renderLoreBook = function () {
    const bridge = window.DHD_BRIDGE || {};
    const activeTab = bridge.getActiveLoreTab ? bridge.getActiveLoreTab() : 'characters';
    const ownedCards = bridge.getOwnedCards ? bridge.getOwnedCards() : ['wavelord_dragon'];
    const ownedPosters = bridge.getOwnedPosters ? bridge.getOwnedPosters() : [];
    const markLoreRead = bridge.markLoreRead || (() => {});

    document.querySelectorAll('.lore-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.ltab === activeTab));
    const box = document.getElementById('lore-content');
    if (!box) return;
    box.innerHTML = '';

    if (activeTab === 'characters') {
      const list = document.createElement('div');
      list.className = 'lore-list';
      window.loreData.characters.forEach((ch) => {
        const card = document.createElement('div');
        card.className = 'lore-card';
        card.innerHTML = `
          <div class="lore-card-head">
            <span>🐉 ${ch.name}</span>
            <div style="display:flex;gap:4px;">
              <button class="mini-btn" data-admin-only data-act="edit-lore" data-id="${ch.id}" type="button">Edit</button>
              <button class="mini-btn danger" data-admin-only data-act="del-lore" data-id="${ch.id}" type="button">Del</button>
            </div>
          </div>
          ${window.renderImgPlaceholder(ch.img, 'ADD CHARACTER IMAGE HERE')}
          <div style="font-size:0.78rem; color:#f3e8ff; line-height:1.35;">${ch.bio}</div>
          <div style="font-size:0.7rem; color:var(--cyan); line-height:1.35;">${(ch.quotes || []).map((q) => `• "${q}"`).join('<br>')}</div>`;
        card.addEventListener('click', (e) => { if (!e.target.closest('button')) markLoreRead(ch.id); });
        list.appendChild(card);
      });
      box.appendChild(list);
    } else if (activeTab === 'storybook') {
      const pages = window.loreData.storybook;
      const curPage = bridge.getStoryBookPage ? bridge.getStoryBookPage() : 0;
      const idx = Math.max(0, Math.min(pages.length - 1, curPage));
      const page = pages[idx];
      if (page) {
        markLoreRead(page.id);
        const wrap = document.createElement('div');
        wrap.className = 'lore-card';
        wrap.style.background = '#050408';
        wrap.innerHTML = `
          <div class="lore-card-head">
            <span>📖 ${page.title}</span>
            <button class="mini-btn" data-admin-only data-act="edit-lore" data-id="${page.id}" type="button">Edit</button>
          </div>
          ${window.renderImgPlaceholder(page.img, 'IMAGE PLACEHOLDER')}
          <p style="font-size:0.86rem; line-height:1.5; color:#ffe97d; margin:4px 0;">${page.text}</p>
          <div class="btn-row">
            <button class="mini-btn" id="sb-prev" type="button">← PREV PAGE</button>
            <span style="font-size:0.74rem; color:var(--muted); align-self:center;">Page ${idx + 1}/${pages.length}</span>
            <button class="mini-btn" id="sb-next" type="button">NEXT PAGE →</button>
          </div>`;
        box.appendChild(wrap);
        document.getElementById('sb-prev').onclick = () => {
          if (bridge.setStoryBookPage) bridge.setStoryBookPage((idx - 1 + pages.length) % pages.length);
          window.renderLoreBook();
        };
        document.getElementById('sb-next').onclick = () => {
          if (bridge.setStoryBookPage) bridge.setStoryBookPage((idx + 1) % pages.length);
          window.renderLoreBook();
        };
      }
    } else if (activeTab === 'world') {
      const list = document.createElement('div');
      list.className = 'lore-list';
      window.loreData.worlds.forEach((w) => {
        const card = document.createElement('div');
        card.className = 'lore-card';
        card.innerHTML = `
          <div class="lore-card-head">
            <span>🌍 ${w.name}</span>
            <button class="mini-btn" data-admin-only data-act="edit-lore" data-id="${w.id}" type="button">Edit</button>
          </div>
          <div style="font-size:0.78rem; color:#e9d5ff;">${w.lore}</div>`;
        card.addEventListener('click', (e) => { if (!e.target.closest('button')) markLoreRead(w.id); });
        list.appendChild(card);
      });
      box.appendChild(list);
    } else if (activeTab === 'cards') {
      const grid = document.createElement('div');
      grid.className = 'cards-grid';
      window.loreData.cards.forEach((c) => {
        const unlocked = ownedCards.includes(c.id);
        const card = document.createElement('div');
        card.className = 'tcg-card' + (unlocked ? '' : ' locked');
        if (unlocked) {
          card.innerHTML = `
            <div class="tcg-top"><span>${c.name}</span><span class="tcg-rarity ${String(c.rarity || 'rare').toLowerCase()}">${c.rarity}</span></div>
            ${window.renderImgPlaceholder(c.img, 'CARD ART')}
            <div class="tcg-stats"><span>HP ${c.hp}</span><span>PWR ${c.power}</span></div>
            <div class="tcg-quote">"${c.quote}"</div>
            <div style="display:flex;gap:4px;" data-admin-only>
              <button class="mini-btn" data-act="edit-card" data-id="${c.id}" type="button">Edit</button>
              <button class="mini-btn danger" data-act="del-card" data-id="${c.id}" type="button">Del</button>
            </div>`;
          card.onclick = (e) => { if (!e.target.closest('button')) window.openCardModal(c); };
        } else {
          card.innerHTML = `
            <div class="tcg-top"><span>???</span><span class="tcg-rarity">${c.rarity}</span></div>
            <div class="img-placeholder"><span>🔒 CARD BACK</span></div>
            <div class="tcg-quote">${c.unlockHint}</div>`;
        }
        grid.appendChild(card);
      });
      box.appendChild(grid);
    } else {
      const list = document.createElement('div');
      list.className = 'lore-list';
      window.loreData.posters.forEach((p) => {
        const unlocked = ownedPosters.includes(p.id);
        const card = document.createElement('div');
        card.className = 'poster-card' + (unlocked ? '' : ' locked');
        card.innerHTML = `
          <div class="lore-card-head">
            <span>🖼️ ${unlocked ? p.title : `Chapter ${p.ch} Poster (Locked)`}</span>
            <button class="mini-btn" data-admin-only data-act="edit-poster" data-id="${p.id}" type="button">Edit</button>
          </div>
          ${window.renderImgPlaceholder(p.img, unlocked ? 'ADD YOUR IMAGE HERE' : `LOCKED — BEAT CHAPTER ${p.ch}`)}
          <div style="font-size:0.76rem; color:#ffe97d; font-weight:800;">${unlocked ? p.tagline : 'Finish this Chapter to unlock poster!'}</div>
          <div style="font-size:0.68rem; color:var(--muted);">Featuring: ${unlocked ? p.chars : '???'}</div>`;
        list.appendChild(card);
      });
      box.appendChild(list);
    }

    box.querySelectorAll('[data-act]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const act = btn.dataset.act, id = btn.dataset.id;
        if (act === 'edit-lore' && window.editLore) window.editLore(id);
        else if (act === 'del-lore' && window.delLore) window.delLore(id);
        else if (act === 'edit-card' && window.editCard) window.editCard(id);
        else if (act === 'del-card' && window.delCard) window.delCard(id);
        else if (act === 'edit-poster' && window.editPoster) window.editPoster(id);
      };
    });
  };
})();
