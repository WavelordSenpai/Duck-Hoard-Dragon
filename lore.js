// FILE 4/5 - lore.js - DUCK HOARD DRAGON
(() => {
  window.LORE_STORAGE_KEY = 'wavelord_duckhoard_lore_v1';

  window.CHAPTER_META = {
    1: { name: 'The Farm Rebellion', artEmoji: '🚜', artBg: 'linear-gradient(135deg, #451a03, #b45309)' },
    2: { name: 'The Golden Kingdom', artEmoji: '👑', artBg: 'linear-gradient(135deg, #713f12, #eab308)' },
    3: { name: 'The Shadow Sky', artEmoji: '🔥', artBg: 'linear-gradient(135deg, #2e064a, #7e22ce)' },
    4: { name: 'The Crystal Void', artEmoji: '💎', artBg: 'linear-gradient(135deg, #1e0538, #c026d3)' },
    5: { name: 'The Meme Swamp', artEmoji: '🐸', artBg: 'linear-gradient(135deg, #064e3b, #22c55e)' }
  };

  window.COLLECTABLES = {
    kraken_headphones: { id: 'kraken_headphones', icon: '🎧', name: "Kraken's Headphones", lore: 'DJ of the Deep. He only plays bass.' },
    golden_egg: { id: 'golden_egg', icon: '🥚', name: 'Golden Egg', lore: 'One egg = 1000 Coins. Queen was greedy.' },
    phoenix_feather: { id: 'phoenix_feather', icon: '🪶', name: 'Phoenix Feather', lore: 'Burns forever. The curse is broken.' },
    void_crown: { id: 'void_crown', icon: '👑', name: 'Void Crown', lore: 'Forged in dark crystal. Bow to the Duck King.' },
    meme_shades: { id: 'meme_shades', icon: '🕶️', name: 'Meme Shades', lore: 'Deal with it. Frog King certified.' }
  };

  window.getDefaultLore = function () {
    return {
      characters: [
        {
          id: 'wavelord_dragon',
          name: 'Wavelord Dragon',
          img: 'CARD_IMAGE_URL',
          bio: 'He hoards ducks. Not gold. Ducks. No one knows why.',
          quotes: [
            'Gold is trash. Ducks are power.',
            'Touch my rubber ducky and catch these wings.',
            'Every vault needs at least 500 squeaky toys.'
          ]
        },
        {
          id: 'kraken_dj',
          name: 'Kraken DJ',
          img: 'CARD_IMAGE_URL',
          bio: 'Hired to DJ a farm party. Stayed to guard ducks. Plays bass too loud.',
          quotes: [
            'DROP THE BASS... AND THE DUCKS.',
            'Eight tentacles, zero chill, max volume.',
            'Farmer Zeke paid me in sardines and glowsticks.'
          ]
        },
        {
          id: 'goose_queen',
          name: 'Golden Goose Queen',
          img: 'CARD_IMAGE_URL',
          bio: 'Turned ducks into gold eggs because she thought gold ducks were prettier. She was wrong.',
          quotes: [
            'Everything looks better dipped in 24k gold!',
            'Bow before the royal feathers, lizard.',
            'Wait—why are you sneezing at my shiny treasure?!'
          ]
        },
        {
          id: 'shadow_phoenix',
          name: 'Shadow Phoenix',
          img: 'CARD_IMAGE_URL',
          bio: 'Burned the sky because someone stole his playlist.',
          quotes: [
            'Who deleted my fire mixtape?!',
            'Scorch the clouds, keep the shadow ducks!',
            'I am literally too heated to negotiate.'
          ]
        },
        {
          id: 'void_king',
          name: 'Void Dragon King',
          img: 'CARD_IMAGE_URL',
          bio: 'Rules the void. Lonely. Collects ducks for company.',
          quotes: [
            'The void is quiet. Ducks make good roommates.',
            'Why leave the rift when we have laser walls?',
            'Wait, are you taking ALL my squeaky friends?!'
          ]
        },
        {
          id: 'meme_king',
          name: 'Meme King',
          img: 'CARD_IMAGE_URL',
          bio: 'King of all memes. Laughs at his own jokes. Everyone is forced to laugh too.',
          quotes: [
            'I AM THE MEME. THE MEME IS ME.',
            'Laugh right now or catch this frog tongue!',
            'Certified swamp royalty, no cap.'
          ]
        }
      ],
      storybook: [
        {
          id: 'ch1',
          chapter: 1,
          title: 'Chapter 1: The Farm Rebellion',
          img: 'IMAGE_PLACEHOLDER',
          text: "Farmer Zeke stole all the ducks and locked them in his vault. Wavelord's dragon took flight to steal them back, facing Kraken DJ at the farm gates."
        },
        {
          id: 'ch2',
          chapter: 2,
          title: 'Chapter 2: The Golden Kingdom',
          img: 'IMAGE_PLACEHOLDER',
          text: 'Ducks escaped to the Golden Kingdom, where the Golden Goose Queen captured them and turned them into gold eggs. Dragon must free them before they turn to gold forever.'
        },
        {
          id: 'ch3',
          chapter: 3,
          title: 'Chapter 3: The Shadow Sky',
          img: 'IMAGE_PLACEHOLDER',
          text: 'Shadow Phoenix burned the sky and cursed the ducks into shadow ducks after losing his playlist. Dragon must break the curse and bring the ducks home to Wave Crystal Universe.'
        },
        {
          id: 'ch4',
          chapter: 4,
          title: 'Chapter 4: The Crystal Void',
          img: 'IMAGE_PLACEHOLDER',
          text: 'Across crystal space, neon cities, oceans, and sky palaces, the lonely Void Dragon King hoarded ducks behind laser walls just to have roommates.'
        },
        {
          id: 'ch5',
          chapter: 5,
          title: 'Chapter 5: The Meme Swamp',
          img: 'IMAGE_PLACEHOLDER',
          text: 'At the edge of the universe lies the Meme Swamp—filled with flying toilets, falling pizza, glitching skies, and the Meme King laughing at his own jokes.'
        }
      ],
      worlds: [
        { id: 'w1', name: 'The Farm', lore: 'Smells like hay, neon bass, and stolen bath toys. Farmer Zeke never stood a chance.' },
        { id: 'w2', name: 'Golden Kingdom', lore: 'Pure 24k trash everywhere. Drake holds his breath so he does not sneeze.' },
        { id: 'w3', name: 'Shadow Sky', lore: 'Lightning strikes, rising lava, and upside-down mirror controls. Watch your wings.' },
        { id: 'w4', name: 'Crystal Void', lore: 'Moving laser walls and purple crystals spanning space, deep oceans, and sky palaces.' },
        { id: 'w5', name: 'Meme Swamp', lore: 'Toxic swamp bubbles, flying toilets, pizza rain, and one frog king ruling the chaos.' }
      ],
      cards: [
        { id: 'wavelord_dragon', name: 'Wavelord Dragon', rarity: 'Legendary', hp: 180, power: 95, img: 'CARD_IMAGE_URL', quote: 'Gold is trash. Ducks are power.', unlockHint: 'Starter Card' },
        { id: 'kraken_dj', name: 'Kraken DJ', rarity: 'Rare', hp: 100, power: 72, img: 'CARD_IMAGE_URL', quote: 'DROP THE BASS... AND THE DUCKS.', unlockHint: 'Beat Boss 1 to unlock' },
        { id: 'goose_queen', name: 'Golden Goose Queen', rarity: 'Epic', hp: 150, power: 84, img: 'CARD_IMAGE_URL', quote: 'Shiny eggs are totally worth it.', unlockHint: 'Beat Boss 2 to unlock' },
        { id: 'shadow_phoenix', name: 'Shadow Phoenix', rarity: 'Epic', hp: 200, power: 91, img: 'CARD_IMAGE_URL', quote: 'Who stole my fire playlist?!', unlockHint: 'Beat Boss 3 to unlock' },
        { id: 'void_king', name: 'Void Dragon King', rarity: 'Legendary', hp: 250, power: 97, img: 'CARD_IMAGE_URL', quote: 'Ducks make the best void roommates.', unlockHint: 'Beat Boss 4 to unlock' },
        { id: 'meme_king', name: 'Meme King', rarity: 'Legendary', hp: 300, power: 99, img: 'CARD_IMAGE_URL', quote: 'I AM THE MEME. THE MEME IS ME.', unlockHint: 'Beat Boss 5 to unlock' }
      ],
      posters: [
        { id: 'p1', ch: 1, title: 'Farm Rebellion Poster', tagline: 'DJ Tentacles vs One Angry Duck Dragon', chars: 'Wavelord Dragon, Kraken DJ, Farmer Zeke', img: 'CARD_IMAGE_URL' },
        { id: 'p2', ch: 2, title: 'Golden Kingdom Poster', tagline: 'No Gold Allowed. Bath Toys Only.', chars: 'Wavelord Dragon, Golden Goose Queen', img: 'CARD_IMAGE_URL' },
        { id: 'p3', ch: 3, title: 'Shadow Sky Poster', tagline: 'Beware the Stolen Mixtape Curse', chars: 'Wavelord Dragon, Shadow Phoenix', img: 'CARD_IMAGE_URL' },
        { id: 'p4', ch: 4, title: 'Crystal Void Poster', tagline: 'Across Space, Ocean & Sky Palaces', chars: 'Wavelord Dragon, Void Dragon King', img: 'CARD_IMAGE_URL' },
        { id: 'p5', ch: 5, title: 'Meme Swamp Poster', tagline: 'Flying Toilets. Pizza Rain. Pure Chaos.', chars: 'Wavelord Dragon, Meme King', img: 'CARD_IMAGE_URL' }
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
      <button class="street-btn secondary" id="close-card-modal">CLOSE</button>`;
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
              <button class="mini-btn" data-admin-only data-act="edit-lore" data-id="${ch.id}">Edit</button>
              <button class="mini-btn danger" data-admin-only data-act="del-lore" data-id="${ch.id}">Del</button>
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
            <button class="mini-btn" data-admin-only data-act="edit-lore" data-id="${page.id}">Edit</button>
          </div>
          ${window.renderImgPlaceholder(page.img, 'IMAGE PLACEHOLDER')}
          <p style="font-size:0.86rem; line-height:1.5; color:#ffe97d; margin:4px 0;">${page.text}</p>
          <div class="btn-row">
            <button class="mini-btn" id="sb-prev">← PREV PAGE</button>
            <span style="font-size:0.74rem; color:var(--muted); align-self:center;">Page ${idx + 1}/${pages.length}</span>
            <button class="mini-btn" id="sb-next">NEXT PAGE →</button>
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
            <button class="mini-btn" data-admin-only data-act="edit-lore" data-id="${w.id}">Edit</button>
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
              <button class="mini-btn" data-act="edit-card" data-id="${c.id}">Edit</button>
              <button class="mini-btn danger" data-act="del-card" data-id="${c.id}">Del</button>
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
            <button class="mini-btn" data-admin-only data-act="edit-poster" data-id="${p.id}">Edit</button>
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
