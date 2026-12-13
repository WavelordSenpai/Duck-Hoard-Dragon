// FILE 5/5 - admin.js - DUCK HOARD DRAGON
(() => {
  const ADMIN_PIN = "FROM_ADMIN_ONLY";
  let IS_ADMIN = sessionStorage.getItem('admin') === '1';
  let currentEditCallback = null;
  let toastFn = () => {};

  function syncAdminBodyClass() {
    document.body.classList.toggle('is-admin', IS_ADMIN);
  }

  function requireAdmin() {
    return IS_ADMIN === true && sessionStorage.getItem('admin') === '1';
  }

  function openEditModal(title, fieldsHtml, onSave) {
    if (!requireAdmin()) return;
    document.getElementById('edit-modal-title').textContent = title;
    document.getElementById('edit-modal-fields').innerHTML = fieldsHtml;
    currentEditCallback = onSave;
    document.getElementById('edit-modal').classList.remove('hidden');
  }

  function escAttr(str) {
    return String(str || '').replace(/"/g, '&quot;');
  }

  function editLore(id) {
    if (!requireAdmin()) return;
    const ch = window.loreData.characters.find((c) => c.id === id);
    if (ch) {
      openEditModal(
        `Edit Character: ${ch.name}`,
        `<label style="font-size:0.72rem;color:var(--gold);">Name</label>
         <input class="edit-field" id="ef-name" value="${escAttr(ch.name)}" />
         <label style="font-size:0.72rem;color:var(--gold);">Bio</label>
         <textarea class="edit-field" id="ef-bio" rows="3">${ch.bio || ''}</textarea>
         <label style="font-size:0.72rem;color:var(--gold);">Dialogue Lines (1 per line)</label>
         <textarea class="edit-field" id="ef-quotes" rows="3">${(ch.quotes || []).join('\n')}</textarea>
         <label style="font-size:0.72rem;color:var(--gold);">Image URL Placeholder</label>
         <input class="edit-field" id="ef-img" value="${escAttr(ch.img || 'CARD_IMAGE_URL')}" />`,
        () => saveLore(id)
      );
      return;
    }

    const sb = window.loreData.storybook.find((s) => s.id === id);
    if (sb) {
      openEditModal(
        `Edit Story: ${sb.title}`,
        `<label style="font-size:0.72rem;color:var(--gold);">Title</label>
         <input class="edit-field" id="ef-name" value="${escAttr(sb.title)}" />
         <label style="font-size:0.72rem;color:var(--gold);">Story Text</label>
         <textarea class="edit-field" id="ef-bio" rows="4">${sb.text || ''}</textarea>
         <label style="font-size:0.72rem;color:var(--gold);">Image URL Placeholder</label>
         <input class="edit-field" id="ef-img" value="${escAttr(sb.img || 'IMAGE_PLACEHOLDER')}" />`,
        () => saveLore(id)
      );
      return;
    }

    const wl = window.loreData.worlds.find((w) => w.id === id);
    if (wl) {
      openEditModal(
        `Edit World: ${wl.name}`,
        `<label style="font-size:0.72rem;color:var(--gold);">World Name</label>
         <input class="edit-field" id="ef-name" value="${escAttr(wl.name)}" />
         <label style="font-size:0.72rem;color:var(--gold);">World Lore</label>
         <textarea class="edit-field" id="ef-bio" rows="3">${wl.lore || ''}</textarea>`,
        () => saveLore(id)
      );
    }
  }

  function saveLore(id) {
    if (!requireAdmin()) return;
    const ch = window.loreData.characters.find((c) => c.id === id);
    if (ch) {
      ch.name = document.getElementById('ef-name').value.trim() || ch.name;
      ch.bio = document.getElementById('ef-bio').value.trim();
      ch.quotes = document.getElementById('ef-quotes').value.split('\n').map((s) => s.trim()).filter(Boolean);
      ch.img = document.getElementById('ef-img').value.trim() || 'CARD_IMAGE_URL';
    }
    const sb = window.loreData.storybook.find((s) => s.id === id);
    if (sb) {
      sb.title = document.getElementById('ef-name').value.trim() || sb.title;
      sb.text = document.getElementById('ef-bio').value.trim();
      sb.img = document.getElementById('ef-img').value.trim() || 'IMAGE_PLACEHOLDER';
    }
    const wl = window.loreData.worlds.find((w) => w.id === id);
    if (wl) {
      wl.name = document.getElementById('ef-name').value.trim() || wl.name;
      wl.lore = document.getElementById('ef-bio').value.trim();
    }
    window.saveLoreData();
    if (window.renderLoreBook) window.renderLoreBook();
  }

  function delLore(id) {
    if (!requireAdmin()) return;
    window.loreData.characters = window.loreData.characters.filter((c) => c.id !== id);
    window.loreData.storybook = window.loreData.storybook.filter((s) => s.id !== id);
    window.loreData.worlds = window.loreData.worlds.filter((w) => w.id !== id);
    window.saveLoreData();
    if (window.renderLoreBook) window.renderLoreBook();
  }

  function addLore() {
    if (!requireAdmin()) return;
    openEditModal(
      'Add New Character Lore',
      `<label style="font-size:0.72rem;color:var(--gold);">Character Name</label>
       <input class="edit-field" id="ef-name" value="New Duck Legend" />
       <label style="font-size:0.72rem;color:var(--gold);">Bio</label>
       <textarea class="edit-field" id="ef-bio" rows="3">Fresh lore entry.</textarea>
       <label style="font-size:0.72rem;color:var(--gold);">Dialogue Lines</label>
       <textarea class="edit-field" id="ef-quotes" rows="2">Quack.\nNo gold.</textarea>
       <label style="font-size:0.72rem;color:var(--gold);">Image URL Placeholder</label>
       <input class="edit-field" id="ef-img" value="CARD_IMAGE_URL" />`,
      () => saveSpot()
    );
  }

  function editCard(id) {
    if (!requireAdmin()) return;
    const card = window.loreData.cards.find((c) => c.id === id);
    if (!card) return;
    openEditModal(
      `Edit Card: ${card.name}`,
      `<label style="font-size:0.72rem;color:var(--gold);">Card Name</label>
       <input class="edit-field" id="ef-name" value="${escAttr(card.name)}" />
       <label style="font-size:0.72rem;color:var(--gold);">Rarity (Common/Rare/Epic/Legendary)</label>
       <input class="edit-field" id="ef-rarity" value="${escAttr(card.rarity)}" />
       <label style="font-size:0.72rem;color:var(--gold);">Quote</label>
       <textarea class="edit-field" id="ef-bio" rows="2">${card.quote || ''}</textarea>
       <label style="font-size:0.72rem;color:var(--gold);">Image URL Placeholder</label>
       <input class="edit-field" id="ef-img" value="${escAttr(card.img || 'CARD_IMAGE_URL')}" />`,
      () => saveCard(id)
    );
  }

  function saveCard(id) {
    if (!requireAdmin()) return;
    const card = window.loreData.cards.find((c) => c.id === id);
    if (!card) return;
    card.name = document.getElementById('ef-name').value.trim() || card.name;
    card.rarity = document.getElementById('ef-rarity').value.trim() || card.rarity;
    card.quote = document.getElementById('ef-bio').value.trim();
    card.img = document.getElementById('ef-img').value.trim() || 'CARD_IMAGE_URL';
    window.saveLoreData();
    if (window.renderLoreBook) window.renderLoreBook();
  }

  function delCard(id) {
    if (!requireAdmin()) return;
    window.loreData.cards = window.loreData.cards.filter((c) => c.id !== id);
    window.saveLoreData();
    if (window.renderLoreBook) window.renderLoreBook();
  }

  function editPoster(id) {
    if (!requireAdmin()) return;
    const p = window.loreData.posters.find((x) => x.id === id);
    if (!p) return;
    openEditModal(
      `Edit Poster: ${p.title}`,
      `<label style="font-size:0.72rem;color:var(--gold);">Poster Title</label>
       <input class="edit-field" id="ef-name" value="${escAttr(p.title)}" />
       <label style="font-size:0.72rem;color:var(--gold);">Tagline</label>
       <textarea class="edit-field" id="ef-bio" rows="2">${p.tagline || ''}</textarea>
       <label style="font-size:0.72rem;color:var(--gold);">Image URL Placeholder</label>
       <input class="edit-field" id="ef-img" value="${escAttr(p.img || 'CARD_IMAGE_URL')}" />`,
      () => savePoster(id)
    );
  }

  function savePoster(id) {
    if (!requireAdmin()) return;
    const p = window.loreData.posters.find((x) => x.id === id);
    if (!p) return;
    p.title = document.getElementById('ef-name').value.trim() || p.title;
    p.tagline = document.getElementById('ef-bio').value.trim();
    p.img = document.getElementById('ef-img').value.trim() || 'CARD_IMAGE_URL';
    window.saveLoreData();
    if (window.renderLoreBook) window.renderLoreBook();
  }

  // Master P3 aliases
  function openAdd() {
    if (!requireAdmin()) return;
    addLore();
  }

  function saveSpot() {
    if (!requireAdmin()) return;
    window.loreData.characters.push({
      id: 'char_' + Date.now(),
      name: document.getElementById('ef-name').value.trim() || 'New Legend',
      bio: document.getElementById('ef-bio').value.trim(),
      quotes: document.getElementById('ef-quotes').value.split('\n').map((s) => s.trim()).filter(Boolean),
      img: document.getElementById('ef-img').value.trim() || 'CARD_IMAGE_URL'
    });
    window.saveLoreData();
    if (window.renderLoreBook) window.renderLoreBook();
  }

  function edit(id) {
    if (!requireAdmin()) return;
    editLore(id);
  }

  function del(id) {
    if (!requireAdmin()) return;
    delLore(id);
  }

  function clearAll() {
    if (!requireAdmin()) return;
    resetLoreToDefault();
  }

  function resetLoreToDefault() {
    if (!requireAdmin()) return;
    localStorage.removeItem(window.LORE_STORAGE_KEY);
    window.loreData = window.getDefaultLore();
    if (window.renderLoreBook) window.renderLoreBook();
    toastFn('Lore reset to default.');
  }

  function lockAdmin() {
    IS_ADMIN = false;
    sessionStorage.removeItem('admin');
    syncAdminBodyClass();
    if (window.renderLoreBook) window.renderLoreBook();
  }

  function initAdminUI(onToast) {
    if (typeof onToast === 'function') toastFn = onToast;
    syncAdminBodyClass();

    const openBtn = document.getElementById('open-admin-btn');
    const adminModal = document.getElementById('admin-modal');
    const pinInput = document.getElementById('admin-pin-input');
    const pinMsg = document.getElementById('admin-pin-msg');
    const pinSubmit = document.getElementById('admin-pin-submit');
    const pinCancel = document.getElementById('admin-pin-cancel');

    const lockBtn = document.getElementById('admin-lock-btn');
    const editLoreBtn = document.getElementById('admin-edit-lore-btn');
    const resetLoreBtn = document.getElementById('admin-reset-lore-btn');
    const loreAddBtn = document.getElementById('lore-add-btn');

    const editModal = document.getElementById('edit-modal');
    const editSaveBtn = document.getElementById('edit-save-btn');
    const editCancelBtn = document.getElementById('edit-cancel-btn');

    openBtn.addEventListener('click', () => {
      pinInput.value = '';
      pinMsg.textContent = '';
      adminModal.classList.remove('hidden');
      pinInput.focus();
    });

    pinCancel.addEventListener('click', () => adminModal.classList.add('hidden'));

    pinSubmit.addEventListener('click', () => {
      if (pinInput.value === ADMIN_PIN) {
        IS_ADMIN = true;
        sessionStorage.setItem('admin', '1');
        syncAdminBodyClass();
        pinMsg.style.color = 'var(--green)';
        pinMsg.textContent = 'Admin Unlocked';
        setTimeout(() => {
          adminModal.classList.add('hidden');
          toastFn('Admin Unlocked');
        }, 400);
      } else {
        pinMsg.style.color = 'var(--danger)';
        pinMsg.textContent = 'Incorrect';
      }
    });

    lockBtn.addEventListener('click', () => {
      lockAdmin();
      toastFn('Admin Locked');
    });

    editLoreBtn.addEventListener('click', () => {
      if (!requireAdmin()) return;
      if (window.DHD_BRIDGE && window.DHD_BRIDGE.openLoreScreen) {
        window.DHD_BRIDGE.openLoreScreen();
      }
    });

    resetLoreBtn.addEventListener('click', () => resetLoreToDefault());
    loreAddBtn.addEventListener('click', () => addLore());

    editSaveBtn.addEventListener('click', () => {
      if (!requireAdmin()) return;
      if (typeof currentEditCallback === 'function') currentEditCallback();
      editModal.classList.add('hidden');
      currentEditCallback = null;
    });

    editCancelBtn.addEventListener('click', () => {
      editModal.classList.add('hidden');
      currentEditCallback = null;
    });
  }

  window.requireAdmin = requireAdmin;
  window.editLore = editLore;
  window.saveLore = saveLore;
  window.delLore = delLore;
  window.addLore = addLore;
  window.editCard = editCard;
  window.saveCard = saveCard;
  window.delCard = delCard;
  window.editPoster = editPoster;
  window.savePoster = savePoster;
  window.openAdd = openAdd;
  window.saveSpot = saveSpot;
  window.edit = edit;
  window.del = del;
  window.clearAll = clearAll;
  window.resetLoreToDefault = resetLoreToDefault;
  window.initAdminUI = initAdminUI;
})();
