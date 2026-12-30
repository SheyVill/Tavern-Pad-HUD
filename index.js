const STORAGE_PALETTE_KEY = 'tph_palette';
const STORAGE_START_COCKPIT_KEY = 'tph_start_in_cockpit';
const STORAGE_PORTRAITS_KEY = 'tph_hd_portraits';

const PALETTES = [
    {
        id: 'crimson',
        label: 'Гранат',
        smartVars: {
            '--SmartThemeBodyColor': 'rgba(245, 242, 237, 1)',
            '--SmartThemeEmColor': 'rgba(154, 148, 145, 1)',
            '--SmartThemeQuoteColor': 'rgba(255, 148, 156, 1)',
            '--SmartThemeUnderlineColor': 'rgba(237, 27, 47, 0.85)',
            '--SmartThemeBlurTintColor': 'rgba(16, 11, 14, 0.96)',
            '--SmartThemeChatTintColor': 'rgba(12, 8, 10, 0)',
            '--SmartThemeBorderColor': 'rgba(255, 255, 255, 0.1)',
            '--customThemeColor': '#ed1b2f',
        },
    },
    {
        id: 'violet',
        label: 'Ультрафиолет',
        smartVars: {
            '--SmartThemeBodyColor': 'rgba(243, 240, 255, 1)',
            '--SmartThemeEmColor': 'rgba(163, 158, 194, 1)',
            '--SmartThemeQuoteColor': 'rgba(223, 181, 255, 1)',
            '--SmartThemeUnderlineColor': 'rgba(200, 107, 250, 0.85)',
            '--SmartThemeBlurTintColor': 'rgba(15, 13, 30, 0.96)',
            '--SmartThemeChatTintColor': 'rgba(10, 8, 20, 0)',
            '--SmartThemeBorderColor': 'rgba(220, 205, 255, 0.12)',
            '--customThemeColor': '#c86bfa',
        },
    },
    {
        id: 'emerald',
        label: 'Изумруд',
        smartVars: {
            '--SmartThemeBodyColor': 'rgba(235, 245, 242, 1)',
            '--SmartThemeEmColor': 'rgba(147, 173, 166, 1)',
            '--SmartThemeQuoteColor': 'rgba(126, 242, 205, 1)',
            '--SmartThemeUnderlineColor': 'rgba(57, 217, 169, 0.85)',
            '--SmartThemeBlurTintColor': 'rgba(11, 20, 19, 0.96)',
            '--SmartThemeChatTintColor': 'rgba(7, 14, 13, 0)',
            '--SmartThemeBorderColor': 'rgba(210, 250, 238, 0.12)',
            '--customThemeColor': '#39d9a9',
        },
    },
    {
        id: 'archive',
        label: 'Светлый архив',
        smartVars: {
            '--SmartThemeBodyColor': 'rgba(21, 21, 20, 1)',
            '--SmartThemeEmColor': 'rgba(87, 87, 83, 1)',
            '--SmartThemeQuoteColor': 'rgba(0, 0, 0, 1)',
            '--SmartThemeUnderlineColor': 'rgba(24, 24, 23, 0.85)',
            '--SmartThemeBlurTintColor': 'rgba(244, 244, 240, 0.97)',
            '--SmartThemeChatTintColor': 'rgba(228, 228, 223, 0)',
            '--SmartThemeBorderColor': 'rgba(20, 20, 20, 0.16)',
            '--customThemeColor': '#181817',
        },
    },
];

/* Thin-stroke Iconsax vector glyphs */
const ICONS = {
    chat: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 19H8C4 19 2 18 2 13V8C2 4 4 2 8 2H16C20 2 22 4 22 8V13C22 17 20 19 16 19H15.5C15.19 19 14.89 19.15 14.7 19.4L13.2 21.4C12.54 22.28 11.46 22.28 10.8 21.4L9.3 19.4C9.14 19.18 8.77 19 8.5 19Z"/><path d="M7 8H17"/><path d="M7 13H13"/></svg>`,
    cockpit: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="9.5" rx="2.2"/><rect x="13.5" y="3" width="7.5" height="5.5" rx="2.2"/><rect x="13.5" y="11.5" width="7.5" height="9.5" rx="2.2"/><rect x="3" y="15.5" width="7.5" height="5.5" rx="2.2"/></svg>`,
    characters: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="7.5" r="3.5"/><path d="M3.5 19.5C3.5 16.4 6.1 14 9.5 14C12.9 14 15.5 16.4 15.5 19.5"/><path d="M16.5 4.5C18.2 5 19.3 6.6 19 8.4C18.8 9.8 17.7 10.9 16.3 11.1"/><path d="M18 14.3C19.8 15 21 16.6 21 18.7"/></svg>`,
    lore: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 18V7C3.5 4 5 2.5 8 2.5H16C19 2.5 20.5 4 20.5 7V17.4"/><path d="M6.35 15H20.5V18.5C20.5 20.43 18.93 22 17 22H7C5.07 22 3.5 20.43 3.5 18.5V17.85C3.5 16.28 4.78 15 6.35 15Z"/><path d="M8 7H16"/><path d="M8 10.5H13"/></svg>`,
    scene: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="9" cy="8.5" r="1.8"/><path d="M3.6 18.2L8.4 14.8C9.2 14.2 10.3 14.3 11 14.9L11.4 15.3C12.2 16 13.4 16 14.2 15.3L18.2 11.8C19 11.1 20.1 11.1 20.9 11.8"/></svg>`,
    api: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="3"/><path d="M12 9.5L10.7 11.8C10.5 12.2 10.7 12.5 11.1 12.5H12.9C13.3 12.5 13.5 12.8 13.3 13.2L12 15.5"/><path d="M9.5 3V6M14.5 3V6M9.5 18V21M14.5 18V21M3 9.5H6M3 14.5H6M18 9.5H21M18 14.5H21"/></svg>`,
    settings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15A1.65 1.65 0 0 0 19.73 16.82L19.79 16.88A2 2 0 1 1 16.96 19.71L16.9 19.65A1.65 1.65 0 0 0 15.08 19.32A1.65 1.65 0 0 0 14 20.83V21A2 2 0 1 1 10 21V20.91A1.65 1.65 0 0 0 8.92 19.4A1.65 1.65 0 0 0 7.1 19.73L7.04 19.79A2 2 0 1 1 4.21 16.96L4.27 16.9A1.65 1.65 0 0 0 4.6 15.08A1.65 1.65 0 0 0 3.09 14H3A2 2 0 1 1 3 10H3.09A1.65 1.65 0 0 0 4.6 8.92A1.65 1.65 0 0 0 4.27 7.1L4.21 7.04A2 2 0 1 1 7.04 4.21L7.1 4.27A1.65 1.65 0 0 0 8.92 4.6H9A1.65 1.65 0 0 0 10 3.09V3A2 2 0 1 1 14 3V3.09A1.65 1.65 0 0 0 15.08 4.6A1.65 1.65 0 0 0 16.9 4.27L16.96 4.21A2 2 0 1 1 19.79 7.04L19.73 7.1A1.65 1.65 0 0 0 19.4 8.92V9A1.65 1.65 0 0 0 20.91 10H21A2 2 0 1 1 21 14H20.91A1.65 1.65 0 0 0 19.4 15Z"/></svg>`,
};

const NAV_GROUPS = [
    {
        navKey: 'characters',
        title: 'Персонажи и истории',
        icon: ICONS.characters,
        tabs: [{ id: 'rightNavHolder', label: 'Персонажи' }],
    },
    {
        navKey: 'lore',
        title: 'Мир и Лорбуки',
        icon: ICONS.lore,
        tabs: [{ id: 'WI-SP-button', label: 'Лорбуки' }],
    },
    {
        navKey: 'scene',
        title: 'Персона и сцена',
        icon: ICONS.scene,
        tabs: [
            { id: 'persona-management-button', label: 'Персона игрока' },
            { id: 'backgrounds-button', label: 'Фоны и обои' },
        ],
    },
    {
        navKey: 'api',
        title: 'API и модели',
        icon: ICONS.api,
        tabs: [{ id: 'sys-settings-button', label: 'Подключение API' }],
    },
    {
        navKey: 'settings',
        title: 'Модули и система',
        icon: ICONS.settings,
        tabs: [
            { id: 'extensions-settings-button', label: 'Расширения' },
            { id: 'user-settings-button', label: 'Интерфейс' },
            { id: 'advanced-formatting-button', label: 'Форматирование' },
        ],
    },
];

function getSavedPalette() {
    const saved = localStorage.getItem(STORAGE_PALETTE_KEY);
    return PALETTES.some((p) => p.id === saved) ? saved : 'crimson';
}

function isPortraitsEnabled() {
    return localStorage.getItem(STORAGE_PORTRAITS_KEY) !== 'false';
}

function shouldStartInCockpit() {
    return localStorage.getItem(STORAGE_START_COCKPIT_KEY) !== 'false';
}

function applyPalette(paletteId) {
    const palette = PALETTES.find((p) => p.id === paletteId) || PALETTES[0];
    localStorage.setItem(STORAGE_PALETTE_KEY, palette.id);
    document.body.dataset.tphPalette = palette.id;

    // Sync SillyTavern's native CSS variables so NemoLore, CarrotKernel, NemoRewrite & ST dialogs stay readable
    Object.entries(palette.smartVars).forEach(([prop, val]) => {
        document.documentElement.style.setProperty(prop, val);
    });

    document.querySelectorAll('[data-tph-set-palette]').forEach((chip) => {
        chip.classList.toggle('is-active', chip.dataset.tphSetPalette === palette.id);
    });

    const readout = document.getElementById('tph-current-palette-label');
    if (readout) readout.textContent = palette.label;
}

function getFullAvatarUrl(rawSrc) {
    if (!rawSrc) return '';
    try {
        const url = new URL(rawSrc, window.location.href);
        if (url.pathname === '/thumbnail' && url.searchParams.get('type') === 'avatar') {
            const file = url.searchParams.get('file');
            return file ? `/characters/${encodeURIComponent(file)}` : rawSrc;
        }
    } catch {
        return rawSrc;
    }
    return rawSrc;
}

/* ==========================================================================
   STARTUP LOADING SCREEN (Smooth 000% -> 100%, auto-clears safely)
   ========================================================================== */
function installBootLoader() {
    if (document.getElementById('tph-boot-loader')) return;

    const loader = document.createElement('div');
    loader.id = 'tph-boot-loader';
    loader.setAttribute('aria-hidden', 'true');
    loader.innerHTML = `
        <div class="tph-loader-box">
            <div class="tph-loader-meta">
                <span>TAVERN // PAD HUD</span>
                <span class="tph-loader-pct" id="tph-loader-pct">012%</span>
            </div>
            <div class="tph-loader-track">
                <i class="tph-loader-bar" id="tph-loader-bar"></i>
            </div>
        </div>
    `;
    document.body.append(loader);

    let pct = 12;
    let finished = false;
    const pctEl = loader.querySelector('#tph-loader-pct');
    const barEl = loader.querySelector('#tph-loader-bar');

    const tick = window.setInterval(() => {
        if (finished) return;
        pct = Math.min(94, pct + Math.max(2, Math.round((96 - pct) * 0.18)));
        if (pctEl) pctEl.textContent = `${String(pct).padStart(3, '0')}%`;
        if (barEl) barEl.style.width = `${pct}%`;
    }, 130);

    const finishBoot = () => {
        if (finished) return;
        finished = true;
        window.clearInterval(tick);
        if (pctEl) pctEl.textContent = '100%';
        if (barEl) barEl.style.width = '100%';
        window.setTimeout(() => {
            loader.classList.add('is-done');
            window.setTimeout(() => loader.remove(), 450);
        }, 160);
    };

    // Failsafe so slow mobile networks never trap the screen
    window.setTimeout(finishBoot, 3600);
    return finishBoot;
}

/* ==========================================================================
   HD INLINE PORTRAITS IN CHAT MESSAGES (Mobile-GPU & Streaming Optimized)
   ========================================================================== */
function findFirstStoryInsertionTarget(mesText) {
    const children = Array.from(mesText.children);
    for (const child of children) {
        if (child.classList.contains('tph-message-portrait')) continue;
        const tag = child.tagName;
        // Skip reasoning <details>, tracker/banner <div>s, <style>, and tiny separator <p>*</p>
        if (tag === 'DETAILS' || tag === 'STYLE' || tag === 'SCRIPT' || tag === 'DIV' || tag === 'HEADER') {
            continue;
        }
        if (tag === 'P' && child.textContent.trim().length <= 4 && !child.querySelector('img')) {
            continue;
        }
        return child;
    }
    return null;
}

function addMessagePortraits(root = document) {
    if (!isPortraitsEnabled()) return;

    const messages = root.matches?.('.mes') ? [root] : root.querySelectorAll?.('#chat .mes') || [];
    messages.forEach((mes) => {
        if (mes.getAttribute('is_user') !== 'false' || mes.getAttribute('is_system') === 'true') return;

        const mesText = mes.querySelector('.mes_text');
        if (!mesText || mesText.querySelector('.tph-message-portrait') || mesText.querySelector('.edit_textarea')) {
            return;
        }
        if (!mesText.textContent.trim() && !mesText.children.length) return;

        const avatarImg = mes.querySelector('.mesAvatarWrapper .avatar img');
        const fullSrc = getFullAvatarUrl(avatarImg?.getAttribute('src'));
        if (!fullSrc || fullSrc.endsWith('/img/ai4.png') || fullSrc.endsWith('/img/five.png')) return;

        const figure = document.createElement('figure');
        figure.className = 'tph-message-portrait';

        const img = document.createElement('img');
        img.src = fullSrc;
        img.alt = mes.getAttribute('ch_name') || 'Character';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('error', () => figure.remove(), { once: true });
        figure.append(img);

        const target = findFirstStoryInsertionTarget(mesText);
        if (target) {
            target.before(figure);
        } else {
            mesText.prepend(figure);
        }
    });
}

function removeAllMessagePortraits() {
    document.querySelectorAll('#chat .tph-message-portrait').forEach((el) => el.remove());
}

function observeMessagePortraits() {
    addMessagePortraits();

    let timer = 0;
    const schedule = () => {
        if (timer) return;
        timer = window.setTimeout(() => {
            timer = 0;
            requestAnimationFrame(() => addMessagePortraits(document.getElementById('chat') || document));
        }, 160);
    };

    const chatEl = document.getElementById('chat') || document.body;
    const observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
            if (m.addedNodes.length > 0) {
                schedule();
                break;
            }
        }
    });
    observer.observe(chatEl, { childList: true, subtree: true });

    // Hook into SillyTavern events when available for clean post-render & swipe updates
    const ctx = window.SillyTavern?.getContext?.();
    if (ctx?.eventSource && ctx?.event_types) {
        const ev = ctx.event_types;
        [
            ev.CHARACTER_MESSAGE_RENDERED,
            ev.MESSAGE_UPDATED,
            ev.MESSAGE_SWIPED,
            ev.CHAT_CHANGED,
            ev.MORE_MESSAGES_LOADED,
        ]
            .filter(Boolean)
            .forEach((eventName) => {
                ctx.eventSource.on(eventName, () => {
                    schedule();
                    if (document.body.classList.contains('tph-cockpit-open')) {
                        refreshCockpitTelemetry();
                    }
                });
            });
    }
}

/* ==========================================================================
   NAVIGATION: DRAWERS, COCKPIT & PERSISTENT CAPSULE DOCK
   ========================================================================== */
function closeAllDrawers() {
    document.querySelectorAll('#top-settings-holder > .drawer > .drawer-content.openDrawer').forEach((drawer) => {
        drawer.classList.remove('openDrawer');
        drawer.classList.add('closedDrawer');
        const icon = drawer.closest('.drawer')?.querySelector('.drawer-icon');
        if (icon) {
            icon.classList.remove('openIcon');
            icon.classList.add('closedIcon');
        }
    });
    document.body.classList.remove('tph-page-open');
    delete document.body.dataset.tphDrawer;
}

function updateRailHighlight(activeKey) {
    document.querySelectorAll('#tph-rail .tph-rail-btn').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.tphNav === activeKey);
    });
}

function openChatScreen() {
    closeAllDrawers();
    document.body.classList.remove('tph-cockpit-open');
    document.getElementById('tph-cockpit')?.setAttribute('aria-hidden', 'true');
}

function openCockpit() {
    // 1. Paint opaque cockpit immediately in the same frame BEFORE closing underlying drawers
    document.body.classList.add('tph-cockpit-open');
    document.getElementById('tph-cockpit')?.setAttribute('aria-hidden', 'false');
    closeAllDrawers();
    updateRailHighlight('cockpit');
    refreshCockpitTelemetry();
}

function findGroupForDrawer(drawerId) {
    return NAV_GROUPS.find((g) => g.tabs.some((t) => t.id === drawerId)) || NAV_GROUPS[0];
}

function updatePageHeader(drawerId) {
    const header = document.getElementById('tph-page-header');
    if (!header) return;

    const group = findGroupForDrawer(drawerId);
    const titleEl = header.querySelector('.tph-page-title');
    const subtabsEl = header.querySelector('.tph-page-subtabs');

    if (titleEl) titleEl.textContent = group.title;
    if (subtabsEl) {
        if (group.tabs.length > 1) {
            subtabsEl.innerHTML = group.tabs
                .map(
                    (tab) => `
                <button type="button" class="tph-subtab ${tab.id === drawerId ? 'is-active' : ''}" data-tph-drawer="${tab.id}">
                    ${tab.label}
                </button>`
                )
                .join('');
        } else {
            subtabsEl.innerHTML = '';
        }
    }

    updateRailHighlight(group.navKey);
}

function openDrawerPage(drawerId) {
    const targetDrawer = document.getElementById(drawerId);
    const targetContent =
        targetDrawer?.querySelector(':scope > .drawer-content') || targetDrawer?.querySelector('.drawer-content');
    const targetIcon = targetDrawer?.querySelector('.drawer-icon');
    if (!targetDrawer || !targetContent) return;

    // If this exact drawer is already the active page, do nothing (prevents redundant reflow)
    if (
        document.body.classList.contains('tph-page-open') &&
        !document.body.classList.contains('tph-cockpit-open') &&
        targetContent.classList.contains('openDrawer')
    ) {
        return;
    }

    // 1. Synchronously hide any previously open drawer FIRST so two drawers never coexist in 1 paint frame
    document.querySelectorAll('#top-settings-holder > .drawer > .drawer-content.openDrawer').forEach((openEl) => {
        if (openEl === targetContent) return;
        openEl.classList.remove('openDrawer');
        openEl.classList.add('closedDrawer');
        const icon = openEl.closest('.drawer')?.querySelector('.drawer-icon');
        if (icon) {
            icon.classList.remove('openIcon');
            icon.classList.add('closedIcon');
        }
    });

    // 2. Synchronously open target drawer & activate opaque page canvas in the exact same JS turn
    targetContent.classList.remove('closedDrawer');
    targetContent.classList.add('openDrawer');
    if (targetIcon) {
        targetIcon.classList.remove('closedIcon');
        targetIcon.classList.add('openIcon');
    }

    document.body.classList.add('tph-page-open');
    document.body.dataset.tphDrawer = drawerId;
    document.body.classList.remove('tph-cockpit-open');
    document.getElementById('tph-cockpit')?.setAttribute('aria-hidden', 'true');
    updatePageHeader(drawerId);

    // 3. Only switch to character list inside rightNavHolder if not already visible (avoids full DOM rebuild + jQuery fade!)
    if (drawerId === 'rightNavHolder') {
        const charBlock = document.getElementById('rm_characters_block');
        const isCharListVisible = charBlock && window.getComputedStyle(charBlock).display !== 'none';
        if (!isCharListVisible) {
            document.getElementById('rm_button_characters')?.click();
        }
        window.requestAnimationFrame(() => {
            window.jQuery?.('#rm_print_characters_block').trigger('scroll');
        });
    }
}

/* ==========================================================================
   LIVE TELEMETRY FOR BENTO COCKPIT
   ========================================================================== */
function detectActiveModelLabel() {
    const ctx = window.SillyTavern?.getContext?.();
    const apiSelect = document.getElementById('main_api');
    const apiType = apiSelect?.value || ctx?.mainApi || 'openai';

    const selectors = [
        '#model_claude_select',
        '#model_openai_select',
        '#model_google_select',
        '#model_openrouter_select',
        '#model_deepseek_select',
        '#custom_model_id',
        '#openai_model',
    ];

    if (apiType === 'openai') {
        const source = document.getElementById('chat_completion_source')?.value || '';
        const sourceMap = {
            claude: '#model_claude_select',
            makersuite: '#model_google_select',
            vertexai: '#model_vertexai_select',
            openrouter: '#model_openrouter_select',
            deepseek: '#model_deepseek_select',
            custom: '#custom_model_id',
            openai: '#model_openai_select',
        };
        const targetSel = sourceMap[source];
        const el = targetSel ? document.querySelector(targetSel) : null;
        const val = el?.value?.trim();
        if (val) return { model: val, source: source ? source.toUpperCase() : 'CHAT API' };
    }

    for (const sel of selectors) {
        const val = document.querySelector(sel)?.value?.trim();
        if (val) return { model: val, source: apiType.toUpperCase() };
    }

    return { model: apiType.toUpperCase(), source: 'API ENDPOINT' };
}

function refreshCockpitTelemetry() {
    const cockpit = document.getElementById('tph-cockpit');
    if (!cockpit) return;

    const ctx = window.SillyTavern?.getContext?.();
    const hasActiveChar = ctx && (ctx.characterId !== undefined && ctx.characterId !== null || ctx.groupId);
    const charObj = hasActiveChar && ctx?.characters?.[ctx.characterId] ? ctx.characters[ctx.characterId] : null;

    // 1. Character Name, Avatar & Story Preview
    let charName = charObj?.name || ctx?.name2 || '';
    let fullArtUrl = charObj?.avatar ? `/characters/${encodeURIComponent(charObj.avatar)}` : '';
    let lastPreview = '';

    const lastMesEl = document.querySelector('#chat .mes:last-child');
    if (!fullArtUrl && lastMesEl) {
        const lastImg = lastMesEl.querySelector('.mesAvatarWrapper .avatar img');
        const candidate = getFullAvatarUrl(lastImg?.getAttribute('src'));
        if (candidate && !candidate.endsWith('/img/ai4.png') && !candidate.endsWith('/img/five.png')) {
            fullArtUrl = candidate;
        }
    }

    if (Array.isArray(ctx?.chat) && ctx.chat.length > 0) {
        const lastEntry = ctx.chat[ctx.chat.length - 1];
        lastPreview = String(lastEntry?.mes || '')
            .replace(/<[^>]*>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 160);
    }

    // Fallback to latest recent chat card on welcome screen if no chat is currently loaded
    const recentCard = document.querySelector('.welcomePanel .recentChat:not(.hidden)');
    if (!charName && recentCard) {
        charName =
            recentCard.querySelector('.characterName')?.textContent?.trim() ||
            recentCard.querySelector('.chatName')?.textContent?.trim() ||
            'Выберите историю';
        const recentImg = recentCard.querySelector('.avatar img');
        fullArtUrl = getFullAvatarUrl(recentImg?.getAttribute('src'));
        lastPreview = recentCard.querySelector('.chatMessage')?.textContent?.trim() || '';
    }

    if (!charName) charName = 'Выберите персонажа';
    if (!lastPreview) lastPreview = 'Откройте карточку персонажа или продолжите последнюю сцену.';

    const msgCount = Array.isArray(ctx?.chat)
        ? ctx.chat.length
        : document.querySelectorAll('#chat .mes').length;

    const lastTokens =
        document.querySelector('#chat .mes:last-child .tokenCounterDisplay')?.textContent?.trim() || '';

    const personaName = ctx?.name1 || 'Игрок';

    // Update Hero DOM
    const numEl = document.getElementById('tph-hero-msg-count');
    const unitEl = document.getElementById('tph-hero-msg-unit');
    const titleEl = document.getElementById('tph-hero-char-name');
    const prevEl = document.getElementById('tph-hero-preview');
    const persEl = document.getElementById('tph-hero-persona');
    const blurEl = document.getElementById('tph-hero-art-blur');
    const sharpWrap = document.getElementById('tph-hero-art-sharp');

    if (numEl) numEl.textContent = String(msgCount || 0).padStart(2, '0');
    if (unitEl) unitEl.textContent = lastTokens ? `ХОД · ${lastTokens}` : 'СООБЩ. В СЦЕНЕ';
    if (titleEl) titleEl.textContent = charName;
    if (prevEl) prevEl.textContent = lastPreview;
    if (persEl) persEl.textContent = `Персона: ${personaName}`;

    if (blurEl && sharpWrap) {
        if (fullArtUrl) {
            blurEl.style.backgroundImage = `url("${CSS.escape ? fullArtUrl.replace(/"/g, '\\"') : fullArtUrl}")`;
            sharpWrap.innerHTML = `<img src="${fullArtUrl.replace(/"/g, '&quot;')}" alt="" loading="eager" decoding="async" />`;
        } else {
            blurEl.style.backgroundImage = 'none';
            sharpWrap.innerHTML = '';
        }
    }

    // 2. API & CustomModels Telemetry
    const { model, source } = detectActiveModelLabel();
    const isOffline = document.getElementById('send_form')?.classList.contains('no-connection');
    const modelEl = document.getElementById('tph-inst-model');
    const apiSubEl = document.getElementById('tph-inst-api-sub');
    const hasCustomModels = Boolean(
        document.querySelector('.stcm--btn') || ctx?.extensionSettings?.customModels
    );

    if (modelEl) modelEl.textContent = model;
    if (apiSubEl) {
        apiSubEl.textContent = `${source}${hasCustomModels ? ' · CustomModels' : ''}${isOffline ? ' · offline' : ' · готов'}`;
    }

    // 3. World Info / NemoLore / CarrotKernel / NemoRewrite Telemetry
    const selectedWorld = document.querySelector('#world_info option:checked')?.textContent?.trim();
    const charWorld = charObj?.data?.extensions?.world || '';
    const activeLoreCount =
        (selectedWorld && selectedWorld !== '--- None ---' ? 1 : 0) + (charWorld ? 1 : 0);

    const extSettings = ctx?.extensionSettings || {};
    const hasNemoLore = Boolean(extSettings.NemoLore || extSettings.nemolore || document.querySelector('.nemolore-settings'));
    const hasCarrot = Boolean(extSettings.CarrotKernel || document.querySelector('#carrot_settings, .ck-trigger'));
    const hasRewrite = Boolean(extSettings.NemoRewrite || document.querySelector('.nemo-rewrite-settings'));

    const loreCountEl = document.getElementById('tph-mem-lore-count');
    const extCountEl = document.getElementById('tph-mem-ext-count');
    const memSubEl = document.getElementById('tph-mem-sub');

    const activeModules = [
        hasNemoLore ? 'NemoLore' : null,
        hasCarrot ? 'CarrotKernel' : null,
        hasRewrite ? 'NemoRewrite' : null,
    ].filter(Boolean);

    if (loreCountEl) loreCountEl.textContent = String(activeLoreCount);
    if (extCountEl) extCountEl.textContent = String(activeModules.length);
    if (memSubEl) {
        memSubEl.textContent = activeModules.length
            ? activeModules.join(' · ')
            : charWorld || 'Книги мира и память';
    }

    // 4. Character total count & Recent avatars strip
    const totalChars = Array.isArray(ctx?.characters) ? ctx.characters.length : 0;
    const charTotalEl = document.getElementById('tph-char-total');
    const personaRowEl = document.getElementById('tph-persona-meta');
    if (charTotalEl) charTotalEl.textContent = totalChars ? `${totalChars} →` : 'Открыть →';
    if (personaRowEl) personaRowEl.textContent = `${personaName} →`;

    const strip = document.getElementById('tph-recent-strip');
    if (strip) {
        const recentCards = Array.from(document.querySelectorAll('.welcomePanel .recentChat:not(.hidden)')).slice(0, 7);
        if (recentCards.length > 0) {
            strip.innerHTML = '';
            recentCards.forEach((card) => {
                const img = card.querySelector('.avatar img');
                const hdUrl = getFullAvatarUrl(img?.getAttribute('src'));
                if (!hdUrl) return;
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'tph-recent-avatar';
                btn.title = card.querySelector('.characterName, .chatName')?.textContent?.trim() || 'Открыть чат';
                btn.innerHTML = `<img src="${hdUrl.replace(/"/g, '&quot;')}" alt="" loading="lazy" decoding="async" />`;
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openChatScreen();
                    card.click();
                });
                strip.append(btn);
            });
            strip.style.display = strip.children.length ? 'flex' : 'none';
        } else if (Array.isArray(ctx?.characters) && ctx.characters.length > 0) {
            strip.innerHTML = '';
            ctx.characters.slice(0, 7).forEach((ch, index) => {
                if (!ch?.avatar) return;
                const hdUrl = `/characters/${encodeURIComponent(ch.avatar)}`;
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'tph-recent-avatar';
                btn.title = ch.name || 'Персонаж';
                btn.innerHTML = `<img src="${hdUrl.replace(/"/g, '&quot;')}" alt="" loading="lazy" decoding="async" />`;
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openDrawerPage('rightNavHolder');
                    const cardEl = document.querySelector(`.character_select[chid="${index}"]`);
                    if (cardEl instanceof HTMLElement) cardEl.click();
                });
                strip.append(btn);
            });
            strip.style.display = strip.children.length ? 'flex' : 'none';
        } else {
            strip.style.display = 'none';
        }
    }
}

/* ==========================================================================
   BUILD UI ELEMENTS
   ========================================================================== */
function buildHUD() {
    if (document.getElementById('tph-cockpit')) return;

    // 1. Top-left Menu Orb in Chat View
    const menuBtn = document.createElement('button');
    menuBtn.id = 'tph-menu-button';
    menuBtn.type = 'button';
    menuBtn.setAttribute('aria-label', 'Открыть меню Таверны');
    menuBtn.title = 'Меню (Кокпит)';
    menuBtn.innerHTML = ICONS.cockpit;
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openCockpit();
    });

    // 2. Persistent Capsule Dock (#tph-rail) — Left vertical on Tablet, Bottom pill on Smartphone
    const rail = document.createElement('aside');
    rail.id = 'tph-rail';
    rail.setAttribute('aria-label', 'Быстрая навигация');
    rail.innerHTML = `
        <button type="button" class="tph-rail-chat-btn" data-tph-action="chat" title="Вернуться в чат">
            ${ICONS.chat}
        </button>
        <nav class="tph-rail-nav">
            <button type="button" class="tph-rail-btn is-active" data-tph-nav="cockpit" data-tph-action="cockpit" title="Главный кокпит">
                ${ICONS.cockpit}
            </button>
            ${NAV_GROUPS.map(
                (g) => `
                <button type="button" class="tph-rail-btn" data-tph-nav="${g.navKey}" data-tph-drawer="${g.tabs[0].id}" title="${g.title}">
                    ${g.icon}
                </button>`
            ).join('')}
        </nav>
        <span class="tph-rail-dot" aria-hidden="true"></span>
    `;

    rail.addEventListener('click', (e) => {
        e.stopPropagation();
        const actionBtn = e.target.closest('[data-tph-action]');
        if (actionBtn) {
            if (actionBtn.dataset.tphAction === 'chat') openChatScreen();
            if (actionBtn.dataset.tphAction === 'cockpit') openCockpit();
            return;
        }
        const drawerBtn = e.target.closest('[data-tph-drawer]');
        if (drawerBtn) {
            openDrawerPage(drawerBtn.dataset.tphDrawer);
        }
    });

    // 3. Page Header for Open Drawers (#tph-page-header)
    const pageHeader = document.createElement('header');
    pageHeader.id = 'tph-page-header';
    pageHeader.innerHTML = `
        <div class="tph-page-title-wrap">
            <span class="tph-page-title">РАЗДЕЛ</span>
            <div class="tph-page-subtabs"></div>
        </div>
        <button type="button" class="tph-btn-primary" data-tph-action="chat" style="height:34px;padding:0 16px;font-size:12px;">
            <span>В чат</span>
            <span>→</span>
        </button>
    `;

    pageHeader.addEventListener('click', (e) => {
        e.stopPropagation();
        const subtab = e.target.closest('[data-tph-drawer]');
        if (subtab) {
            openDrawerPage(subtab.dataset.tphDrawer);
            return;
        }
        if (e.target.closest('[data-tph-action="chat"]')) {
            openChatScreen();
        }
    });

    // 4. Bento Cockpit (#tph-cockpit)
    const currentPalId = getSavedPalette();
    const currentPalObj = PALETTES.find((p) => p.id === currentPalId) || PALETTES[0];

    const cockpit = document.createElement('section');
    cockpit.id = 'tph-cockpit';
    cockpit.setAttribute('aria-label', 'Главное меню');
    cockpit.innerHTML = `
        <div class="tph-bento-grid">
            <div class="tph-col-primary">
                <!-- Hero Stage with 2-layer Blurred + Sharp Masked HD Artwork -->
                <div class="tph-tile tph-hero-tile">
                    <div class="tph-hero-art-blur" id="tph-hero-art-blur" aria-hidden="true"></div>
                    <div class="tph-hero-scrim" aria-hidden="true"></div>
                    <div class="tph-hero-art-sharp" id="tph-hero-art-sharp" aria-hidden="true"></div>

                    <div class="tph-hero-top">
                        <span class="tph-badge">
                            <span class="tph-badge-dot"></span>
                            <span>Активная сцена</span>
                        </span>
                        <span class="tph-hero-persona" id="tph-hero-persona">Персона: Игрок</span>
                    </div>

                    <div class="tph-hero-mid">
                        <div class="tph-telemetry-big">
                            <span class="tph-telemetry-num" id="tph-hero-msg-count">00</span>
                            <span class="tph-telemetry-unit" id="tph-hero-msg-unit">СООБЩ. В СЦЕНЕ</span>
                        </div>
                        <h2 class="tph-hero-title" id="tph-hero-char-name">Выберите историю</h2>
                        <p class="tph-hero-preview" id="tph-hero-preview"></p>
                    </div>

                    <div class="tph-hero-actions">
                        <button type="button" class="tph-btn-primary" data-tph-hero="continue">
                            <span>Продолжить</span>
                            <span>→</span>
                        </button>
                        <button type="button" class="tph-btn-ghost" data-tph-hero="history">
                            <span>Ветки чатов</span>
                        </button>
                        <button type="button" class="tph-btn-ghost" data-tph-drawer="rightNavHolder">
                            <span>Сменить героя</span>
                        </button>
                    </div>
                </div>

                <!-- Bottom Instrument Tiles -->
                <div class="tph-sub-grid">
                    <button type="button" class="tph-tile tph-instrument" data-tph-drawer="sys-settings-button">
                        <div class="tph-inst-head">
                            <span>НЕЙРОСЕТЬ · API</span>
                            <span class="tph-badge-dot"></span>
                        </div>
                        <div>
                            <div class="tph-inst-value" id="tph-inst-model">CHAT API</div>
                            <div class="tph-inst-sub" id="tph-inst-api-sub">Подключение и CustomModels</div>
                        </div>
                    </button>

                    <div class="tph-tile tph-instrument" style="cursor:default;">
                        <div class="tph-inst-head">
                            <span>АТМОСФЕРА</span>
                            <span id="tph-current-palette-label">${currentPalObj.label}</span>
                        </div>
                        <div class="tph-palette-chips">
                            ${PALETTES.map(
                                (p) => `
                                <button type="button" class="tph-pal-chip ${p.id === currentPalId ? 'is-active' : ''}" data-tph-set-palette="${p.id}">
                                    ${p.label}
                                </button>`
                            ).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <div class="tph-col-secondary">
                <!-- Memory & World Info Telemetry -->
                <div class="tph-tile tph-memory-tile">
                    <div>
                        <div class="tph-inst-head">
                            <span>ПАМЯТЬ И МИР</span>
                            <span>ACTIVE</span>
                        </div>
                        <div class="tph-inst-sub" id="tph-mem-sub" style="margin-top:6px;">NemoLore · CarrotKernel · Лорбуки</div>
                    </div>

                    <div>
                        <div class="tph-mem-stats">
                            <div>
                                <div class="tph-mem-num" id="tph-mem-lore-count">0</div>
                                <div class="tph-mem-label">Активных книг</div>
                            </div>
                            <div style="text-align:right;">
                                <div class="tph-mem-num" id="tph-mem-ext-count">0</div>
                                <div class="tph-mem-label">Модулей памяти</div>
                            </div>
                        </div>
                        <svg viewBox="0 0 220 28" class="tph-wave-svg" aria-hidden="true">
                            <path d="M0 22 Q 36 19, 58 11 T 114 13 T 170 5 T 220 9" fill="none" stroke="var(--tph-accent)" stroke-width="2.2" stroke-linecap="round" />
                        </svg>
                    </div>

                    <div class="tph-pill-row">
                        <button type="button" class="tph-action-pill is-solid" data-tph-drawer="WI-SP-button">Открыть Лорбуки</button>
                        <button type="button" class="tph-action-pill" data-tph-drawer="extensions-settings-button">Nemo · Carrot</button>
                    </div>
                </div>

                <!-- Quick Stack & Recent Characters -->
                <div class="tph-tile tph-stack-tile">
                    <div class="tph-recent-strip" id="tph-recent-strip" aria-label="Быстрый выбор персонажа"></div>

                    <div class="tph-stack-list">
                        <button type="button" class="tph-stack-btn" data-tph-drawer="rightNavHolder">
                            <span>Архив персонажей</span>
                            <span class="tph-stack-meta" id="tph-char-total">Открыть →</span>
                        </button>
                        <button type="button" class="tph-stack-btn" data-tph-drawer="persona-management-button">
                            <span>Персона и фоны сцены</span>
                            <span class="tph-stack-meta" id="tph-persona-meta">Игрок →</span>
                        </button>
                        <button type="button" class="tph-stack-btn" data-tph-drawer="extensions-settings-button">
                            <span>Модули и интерфейс</span>
                            <span class="tph-stack-meta">Настройки →</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    cockpit.addEventListener('click', (e) => {
        e.stopPropagation();

        const palBtn = e.target.closest('[data-tph-set-palette]');
        if (palBtn) {
            applyPalette(palBtn.dataset.tphSetPalette);
            return;
        }

        const drawerBtn = e.target.closest('[data-tph-drawer]');
        if (drawerBtn) {
            openDrawerPage(drawerBtn.dataset.tphDrawer);
            return;
        }

        const heroBtn = e.target.closest('[data-tph-hero]');
        if (!heroBtn) return;

        if (heroBtn.dataset.tphHero === 'continue') {
            const ctx = window.SillyTavern?.getContext?.();
            const hasChat = ctx && (ctx.characterId !== undefined && ctx.characterId !== null || ctx.groupId);
            openChatScreen();
            if (!hasChat) {
                const latest = document.querySelector('.welcomePanel .recentChat:not(.hidden)');
                if (latest instanceof HTMLElement) latest.click();
            }
        }

        if (heroBtn.dataset.tphHero === 'history') {
            openChatScreen();
            const historyOpt = document.getElementById('option_select_chat');
            if (historyOpt instanceof HTMLElement) {
                historyOpt.click();
            } else {
                openDrawerPage('rightNavHolder');
            }
        }
    });

    document.body.append(menuBtn, rail, pageHeader, cockpit);

    window.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (document.body.classList.contains('tph-page-open')) {
            openCockpit();
        } else if (document.body.classList.contains('tph-cockpit-open')) {
            openChatScreen();
        }
    });
}

/* ==========================================================================
   EXTENSION SETTINGS PANEL INSIDE #extensions_settings
   ========================================================================== */
function installExtensionSettingsUI() {
    const container = document.getElementById('extensions_settings');
    if (!container || document.getElementById('tph-ext-settings')) return;

    const wrapper = document.createElement('div');
    wrapper.id = 'tph-ext-settings';
    wrapper.className = 'inline-drawer';
    wrapper.innerHTML = `
        <div class="inline-drawer-toggle inline-drawer-header">
            <b>Tavern Pad HUD</b>
            <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
        </div>
        <div class="inline-drawer-content" style="display:none;padding:10px 4px;">
            <label class="checkbox_label" style="margin-bottom:8px;">
                <input type="checkbox" id="tph-opt-portraits" ${isPortraitsEnabled() ? 'checked' : ''} />
                <span>HD-портреты персонажа внутри карточки сообщения</span>
            </label>
            <label class="checkbox_label" style="margin-bottom:8px;">
                <input type="checkbox" id="tph-opt-start-cockpit" ${shouldStartInCockpit() ? 'checked' : ''} />
                <span>Открывать Bento-кокпит при запуске Таверны</span>
            </label>
            <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;">
                ${PALETTES.map(
                    (p) =>
                        `<button type="button" class="menu_button" data-tph-set-palette="${p.id}">${p.label}</button>`
                ).join('')}
            </div>
        </div>
    `;

    wrapper.querySelector('#tph-opt-portraits')?.addEventListener('change', (e) => {
        const enabled = Boolean(e.target.checked);
        localStorage.setItem(STORAGE_PORTRAITS_KEY, String(enabled));
        if (enabled) addMessagePortraits();
        else removeAllMessagePortraits();
    });

    wrapper.querySelector('#tph-opt-start-cockpit')?.addEventListener('change', (e) => {
        localStorage.setItem(STORAGE_START_COCKPIT_KEY, String(Boolean(e.target.checked)));
    });

    wrapper.addEventListener('click', (e) => {
        const palBtn = e.target.closest('[data-tph-set-palette]');
        if (palBtn) applyPalette(palBtn.dataset.tphSetPalette);
    });

    container.append(wrapper);
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
function initTavernPadHUD() {
    document.body.classList.add('tph-active');
    applyPalette(getSavedPalette());
    const finishBoot = installBootLoader();

    const mount = () => {
        buildHUD();
        installExtensionSettingsUI();
        observeMessagePortraits();

        if (shouldStartInCockpit()) {
            openCockpit();
        }

        const ctx = window.SillyTavern?.getContext?.();
        if (ctx?.eventSource && ctx?.event_types?.APP_READY) {
            ctx.eventSource.on(ctx.event_types.APP_READY, () => {
                refreshCockpitTelemetry();
                finishBoot?.();
            });
        } else {
            window.setTimeout(() => {
                refreshCockpitTelemetry();
                finishBoot?.();
            }, 600);
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount, { once: true });
    } else {
        mount();
    }
}

initTavernPadHUD();
