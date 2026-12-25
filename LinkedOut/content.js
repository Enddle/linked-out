let isEnabled = false;

let lastSavedFaceCount = -1;
let lastSavedNameCount = -1;
let pendingFaces = 0;
let pendingNames = 0;
let isSavingStats = false;

let clonedCard;

function isValidContext() {
    return typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id;
}

function updatePage() {
    const start = performance.now();
    if (isEnabled) {
        
        // blur pictures

        blurImage([
            'img[src*="profile"]:not([src*="background"]):not([src*="treasury"])'
        ], true);
        blurImage([
            'img[src*="company"]:not([src*="background"])',
            'img[src*="group"]',
        ]);

        // replace text
        
        replaceText([
            'div[popover] figure:has(> img[src*=profile]) + div > div:nth-child(1) p span:has(span)',  // Popover: first line after profile pic // removing svg as well
            'a[href*="/in/"] + div a:nth-child(1) > div > :nth-child(1) p',  // (Feed / Notification page) my profile card: name
            'a[href*="/in/"]:not(:has(figure)) p[style] span',  // (Feed: post) posting user name
            '[aria-label^=View][aria-label*=profile] > strong',  // (Feed: post / repost) mentioning names
            '[data-testid*="FeedType_MAIN_FEED_"] a[href*="/in/"] > div > div:nth-child(1) p > span:not([class])',  // Feed: post reply threads user
        ], "Someone", true);
        replaceText([
            'div[aria-label$=" profile picture"] + div > div:nth-child(1) p',  // (Network) first line below a profile pic
            'div[aria-label^=" open to"] + div > div:nth-child(1) p',  // (Network) first line below a profile pic
            '[componentkey*="FeedType_MAIN_FEED_"] a[href*="/in/"] div:has(> div > figure > img[alt*=profile]) + div > :nth-child(1) p > span',  // Feed: recommended: first line on the right of a profile pic
            '[role="toolbar"] figure + div > p',  // Profile toolbar name
            '[id*=actorPreviewContent] figure:has(img[src*=photo]) + div p[componentkey]',  // Floating Card: name next to profile img
            '[id*=actorPreviewContent] > div > div > div:nth-child(1) a[href*="/in/"] p',  // Floating Card: name
            '[id*=actorPreviewContent] a[href*="/search/"] strong',  // Floating Card: mutual connection names
        ], "Someone", true);
        replaceText([
            '.discover-person-follow-card__name',  // Discover-hub: people card: name
            'div[componentkey*=Topcard] div > h2',  // Profile: top card: name
            'div[componentkey*=Topcard] a[href*="/search/results/people/"] strong',  // Profile: top card: link to search mutual connections
            'figure:has(svg[id^="person-accent"]) + div p[style] > span',  // Profile: top card: link to search mutual connections
            '[id^="ProfilePostConnectDrawer"] figure:has(svg[id^="person-accent"]) + div > div:nth-child(1) p > span',  // Profile: people also follow
            'a[href*="/in/"] figure:has(img[src*="profile"]) + div > p[style] > span[role=link]',  // (Search page)
            'div[data-sdui-screen$="SearchResultsPeople"] ul + div span span[role=link]:not(:last-child)',  // Search page: mutual connection names
            '#ConnectionsPage_ConnectionsListHeader + div a[href*="/in/"] > div > p',  // Connection page: name
        ], "Someone", true);


        replaceText([
            'div:has(> div > figure > img[alt*=profile]) + div:has([aria-label="Trending"]) > :nth-child(3) p span',  // third line on the right of a profile pic with a trending icon
            '.discover-entity-type-card__container-bottom:not(:has(img[class*=EntityPhoto-circle])) p.member-insights__reason',  // Discover-hub: people card: with no profile pic
        ], "Someone famous you want to know");
        replaceText([
            'div:has(> div > figure > img[alt*=profile]) + div:not(:has([aria-label="Trending"])) > :nth-child(3) p span',  // third line on the right of a profile pic without trending icon
            'a:has(div[aria-label$=" profile picture"]) + div figure:has(img[src*=profile]) + div p span',  // Network: people card: mutual connection
            '.discover-entity-type-card__container-bottom:has(img[class*=EntityPhoto-circle]) p.member-insights__reason',  // Discover-hub: people card: with profile pic
        ], "Someone you know know them");
        replaceText([
            'div[data-sdui-screen$="SearchResultsPeople"] ul + div > p span span[role=link]:last-child',  // Search page: mutual connections
            'div[data-sdui-screen$="SearchResultsPeople"] ul + div > div:nth-child(1) span span[role=link]:last-child',  // Search page: mutual connections
        ], "others you know know them");
        replaceText([
            'div[data-sdui-screen$="SearchResultsPeople"] ul + div > div:nth-child(2) span span[role=link]:last-child',  // Search page: followers
            '[id^="ProfilePostConnectDrawer"] figure:has(svg[id^="person-accent"]) + div > div:nth-child(3) p > span',  // Profile: people also follow
        ], "many followers");
        replaceText([
            '[id*=actorPreviewContent] div > div > figure + p',  // Floating Card: connections
        ], "Some connections with you");


        replaceText([
            'div > div > a[href*="/in/"] + div a:nth-child(1) > div > p:nth-child(3)',  // Feed: my profile card: location
            'figure:has(img[src*=company]) + p',  // (Feed: my profile card) p after a company pic
            '[aria-label^="View company: "] > strong',  // (Feed: post / repost) mentioning company / school
            'a[href*="/school/"] p[style] span',  // (Feed: promotion) school name in a link
            'a[href*="/company/"] p[style] span',  // (Feed: promotion) company name in a link
            'a[href*="/showcase/"] p[style] span',  // (Feed: promotion) showcase name in a link
            'a:has(div[aria-label$=" profile picture"]) + div figure:has(img[src*=company]) + div p span',  // Network: people card: company
            '.discover-company-card__name',  // Discover-hub
        ], "Somewhere");
        replaceText([
            'div[componentkey*=Topcard] p:has(+ p + p[style])',  // Profile: top card: location
            'figure:has(svg[id^="school-accent"]) + div p[style] > span',  // (Profile) next to school
            'figure:has(svg[id^="company-accent"]) + div p[style] > span',  // (Profile) next to company
            'figure:has(svg[id^="company-accent"]) + div p > span:has(span) span:not([class])',  // (Profile: following) next to company
            'a[href*="/school/"] p[style]:not(:has(*))',  // (Feed: promotion) school name in a link
            'a[href*="/in/"] figure:has(img[src*="profile"]) + div > p[style] + div + div p > span',  // (Search page) location
            '[id*=actorPreviewContent] figure:has(img[src*=company]) + div > a > p',  // Floating Card company
        ], "Somewhere");


        replaceText([
            '[id*=actorPreviewContent] figure:has(img[src*=company]) + div > div > p > span',  // Floating Card company slogan
        ], "Some Slogan.");
        replaceText([
            '.member-insights__reason'  // Discover-hub
        ], "Some connection");
        replaceText([
            'div[id$=Highlights] a[href*="/company/"] div > p[style]'  // Profile: highlight card: company
        ], "You both been Somewhere");
        replaceText([
            'div[id$=Highlights] a[href*="/company/"] div > p:not([style])'  // Profile: highlight card: company 2nd line
        ], "They been Somewhere different than you do");
        replaceText([
            '[aria-label*="group"] > strong',  // (Feed: post / repost) mentioning group
            'a[href*="/group/"] p[style] span',  // (Feed: promotion)

            '.groups-listing ul li a[href*="/groups/"]',  // Groups page
            '.groups-listing__recommendations a[href*="/groups/"] [type=square] + div > div:nth-child(1)',  // Groups page: recommended
        ], "Some Group of People");
        replaceText([
            '.groups-listing ul li div:has(> a[href*="/groups/"]) + div',  // Groups page: members count
            '.groups-listing__recommendations a[href*="/groups/"] [type=square] + div > div:nth-child(2)',  // Groups page: recommended
        ], "many members");
        replaceText([
            'div > div > a[href*="/in/"] + div a:nth-child(1) > div > :nth-child(2) p',  // Feed: my profile card: title
            'section[aria-label*=Primary] a[href*="/in/"] + p + a[href*="/in/"] div p span',  // Feed: post: second linked text
            '[componentkey*="FeedType_MAIN_FEED_"] a[href*="/in/"] div:has(> div > figure > img[alt*=profile]) + div > :nth-child(2) p',  // Feed: recommended: second line on the right of a profile pic
            'div[popover] figure:has(> img[src*=profile]) + div > div:nth-child(2) p span',  // Popover: second line after profile pic
            'div[aria-label$=" profile picture"] + div > div:nth-child(2) p span',  // (Network) first line below a profile pic
            'div[aria-label$=" open to work"] + div > div:nth-child(2) p span',  // (Network) first line below a profile pic
            'span.discover-person-follow-card__occupation',  // Discover-hub: people card: title
            '[id*=actorPreviewContent] > div > div > div:nth-child(1) div div:has(a[href*="/in/"]) + div > p > span',  // Floating Card position
        ], "Someone at Somewhere");
        replaceText([
            'div[componentkey*=Topcard] div:has(> div > div > h2) + p',  // Profile: top card: occupation
            'div[componentkey*=Topcard] div:has(> div > div > a[componentkey^="ProfileVerification"]) + p',  // Profile: top card verified: occupation
            '[id^="ProfilePostConnectDrawer"] figure:has(svg[id^="person-accent"]) + div > div:nth-child(2) p > span',  // Profile: people also follow
            'figure:has(svg[id^="person-accent"]) + div > div:has(p[style]) + div p > span',  // (Profile) next to person
            'a[href*="/in/"] figure:has(img[src*="profile"]) + div > p[style] + div p > span',  // (Search page)
            '#ConnectionsPage_ConnectionsListHeader + div a[href*="/in/"] > div > p + div > p',  // Connection page: position
            '[role="toolbar"] figure + div p > span',  // Profile toolbar position
        ], "Someone at Somewhere");
        replaceText([
            '#ConnectionsPage_ConnectionsListHeader + div a[href*="/in/"] + p',  // Connection page: connection time
        ], "Connected some time ago");
        replaceText([
            'svg[id*="premium-chip"] + span',  // premium
            'svg[id*="premium-chip"] + div p', // premium
            'svg[id*="premium-chip"] + p', // premium
        ], "Try Link Back In");
        replaceText([
            'p:has(+ div > div > svg[id*="premium-chip"])', // premium intro
        ], "Access people's names and profile pictures");

        // change premium icon

        const pathSelector = 'svg[id*="premium-chip"] > path[fill]:not([data-fill])';
        document.querySelectorAll(pathSelector).forEach(path => {
            path.setAttribute('data-fill', path.getAttribute('fill'));
            path.setAttribute('fill', '#0072B1');
        });

        // change premium link

        const targetLinks = document.querySelectorAll('a[href*="https://www.linkedin.com/premium"]:not([data-blocked])');
        targetLinks.forEach(link => {
            link.addEventListener('click', premiumLinkListener, true);
            link.setAttribute('data-blocked', 'true');
        });

        // premuim popup window

        const popup = document.querySelector('[data-sdui-screen$="PremiumUpsellModal"]');
        if (popup) {
            popup.querySelectorAll('svg path[fill]:not([data-fill])').forEach(path => {
                path.setAttribute('data-fill', path.getAttribute('fill'));
                path.setAttribute('fill', '#0072B1');
            });

            // if (!popup.getAttribute('data-replaced')) {  // only replace once
            if (popup.matches(':not([data-replaced])')) {

                popup.querySelector('h1').textContent = 'Link with people you know';
                popup.querySelector('figure + figure img[src$=".svg"]').style.display = 'none';
                popup.querySelector('div + p:has(+ p)').textContent = 'Unpremiumed';
                popup.querySelector('div + p + p').textContent = 'Free';
                popup.querySelector('div + p + p').style.color = '#0072B1';

                const texts = [
                    "See and remember people's name",
                    "Familiar with their faces before meeting them in person",
                    "Connect with people you already know",
                    "Almost everyone else on LinkedIn is linked in",
                ];
                popup.querySelectorAll('[role="listitem"] p:first-child').forEach((el, i) => {
                    if (i < texts.length) el.textContent = texts[i];
                });
                popup.querySelector('a > span').style.backgroundColor = '#0072B1';
                popup.querySelector('a > span').style.color = 'white';
                popup.querySelector('a span > span').textContent = 'Link Back In for $0';
                popup.querySelector('a + div span').textContent = 'Unlimited time for free until changed. Ads are included. No promise on not getting scammed.';

                popup.setAttribute('data-replaced', 'true');
            }
        }

        if (clonedCard) clonedCard.style.display = "none";

    } else {
        // dismiss the premium popup if opened
        const dialog = document.querySelector('dialog button[aria-label="Dismiss"]');
        if (dialog) dialog.click();

        restoreAllBlurs();
        restoreAllText();
        restorePremium();
        restorePremiumLink();

        if (clonedCard) clonedCard.style.display = "block";
    }

    saveCountings();

    const end = performance.now();
    console.info(`Page updated (${isEnabled}) in ${(end - start).toFixed(1)}ms${(updateTimer)?', pending next...':'.'}`);
}

function saveCountings() {
    if (isSavingStats || !isValidContext()) return;

    const sessionFaces = isEnabled ? document.querySelectorAll('img[data-counted="face"]').length : 0;
    const sessionNames = isEnabled ? document.querySelectorAll('[data-counted="name"]').length : 0;
    const hasDelta = pendingFaces > 0 || pendingNames > 0;
    const sessionChanged = sessionFaces !== lastSavedFaceCount || sessionNames !== lastSavedNameCount;

    if (!hasDelta && !sessionChanged) return;
    
    console.info(`Saving ${pendingFaces} faces, ${pendingNames} names...`);

    const addFaces = pendingFaces;
    const addNames = pendingNames;
    pendingFaces = 0;
    pendingNames = 0;
    isSavingStats = true;

    chrome.storage.local.get(['lifetimeStats'], (res) => {
        if (!isValidContext()) {
            isSavingStats = false;
            return;
        }
        
        const ss = { faces: sessionFaces, names: sessionNames };
        const ls = res.lifetimeStats || { faces: 0, names: 0 };
        ls.faces += addFaces;
        ls.names += addNames;

        chrome.storage.local.set({
            sessionStats: ss,
            lifetimeStats: ls,
        }, () => {
            isSavingStats = false;
            lastSavedFaceCount = sessionFaces;
            lastSavedNameCount = sessionNames;
            saveCountings(); // Save any changes that arrived during saving
        });
    });
}



function clonePremium() {
    if (clonedCard && document.body.contains(clonedCard)) return;

    const card = document.querySelector('aside :has( > div > div > div > a[href*="https://www.linkedin.com/premium"] p)');
    if (!card) return;

    // if (!card.matches(':has(a):has(svg > path:nth-child(2)):has(p)')) return;  // check if card has elements

    const cloned = card.cloneNode(true);
    try {
        cloned.querySelectorAll('[componentkey]').forEach(el => {
            el.removeAttribute('componentkey');
        });
        cloned.setAttribute('id', 'cloned-card');
        cloned.querySelector('a').removeAttribute('href');
        cloned.querySelector('a').addEventListener('click', linkOut, true);
        cloned.querySelector('svg').removeAttribute('id');
        cloned.querySelector('svg > path:nth-child(1)').setAttribute('fill', '#999999');
        cloned.querySelector('svg > path:nth-child(2)').setAttribute('fill', '#666666');
        cloned.querySelector('p:first-child').textContent = "Unlink from all of your connections with LinkedOut";
        cloned.querySelector('p:last-child').textContent = "Forever for $0";
        
        cloned.querySelectorAll('[data-original-text]').forEach(el => {
            el.removeAttribute('data-original-text');
        });
    } catch (e) {
        console.info('Premium Card does not match?');
        return;
    }

    if (isEnabled) cloned.style.display = "none";

    card.after(cloned);

    clonedCard = cloned;
    console.info('Premium Card cloned.');
}

function premiumLinkListener(event) {
    event.preventDefault(); 
    event.stopPropagation(); 
    event.stopImmediatePropagation();

    linkBackIn(!isEnabled);
}
    
function restorePremiumLink() {
    const links = document.querySelectorAll('a[data-blocked="true"]');
    
    links.forEach(link => {
        link.removeEventListener('click', premiumLinkListener, true);
        link.removeAttribute('data-blocked');
    });
}

function restorePremium() {
    const pathSelector = 'svg[id*="premium-chip"] > path[data-fill]';
    document.querySelectorAll(pathSelector).forEach(path => {
        path.setAttribute('fill', path.getAttribute('data-fill'));
        path.removeAttribute('data-fill');
    });
}

function restoreAllBlurs() {
    document.querySelectorAll('img[data-blurred="true"]').forEach(img => {
        img.style.filter = '';
        img.removeAttribute('data-blurred');
    });
}


function blurImage(selectors, count = false) {
    const notBlurred = selectors.map(s => `${s}:not([data-blurred="true"])`).join(', ');

    document.querySelectorAll(notBlurred).forEach(img => {
        img.style.filter = 'blur(4px)';
        img.setAttribute('data-blurred', 'true');
        if (count && !img.hasAttribute('data-counted')) {
            img.setAttribute('data-counted', 'face');
            pendingFaces++;
        }
    });
}

function replaceText(selectors, replacementText, count = false) {
    const notReplaced = selectors.map(s => `${s}:not([data-original-text])`).join(', ');

    document.querySelectorAll(notReplaced).forEach(el => {
        el.setAttribute('data-original-text', el.textContent);
        el.textContent = replacementText;
        if (count && !el.hasAttribute('data-counted')) {
            el.setAttribute('data-counted', 'name');
            pendingNames++;
        }
    });
}

function restoreAllText() {
    const elements = document.querySelectorAll('[data-original-text]');
    elements.forEach(el => {
        el.textContent = el.getAttribute('data-original-text');
        el.removeAttribute('data-original-text');
    });
}

function checkStoredState() {
    
    if (!isValidContext()) return;

    chrome.storage.local.get(['isEnabled'], (result) => {
        isEnabled = result.isEnabled || false;
        updatePage();
    });
}


let updateTimer = null;
let updatePending = false;

function init() {
    checkStoredState();
    const observer = new MutationObserver((mutations) => {
        if (!isValidContext()) {
            observer.disconnect();
            clearTimeout(updateTimer);
            return;
        }
        // Ignore page update from video player
        if (mutations.every(m => m.target.closest?.('[data-vjs-player]'))) return;

        if (updateTimer) {
            updatePending = true;
            return;
        }
        clonePremium();
        updatePage();
        
        updateTimer = setTimeout(() => {
            updateTimer = null;
            if (updatePending && isValidContext()) {
                updatePending = false;
                clonePremium();
                updatePage();
            }
        }, 150);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // C. Re-sync when switching back to this tab
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
            checkStoredState();
        }
    });

    console.info("Initialized.");
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init(); // Page already loaded, run immediately
}

function storedStateListener() {

    if (!isValidContext()) return;

    // Listen for storage changes instead of direct runtime tab messages
    chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName === 'local' && changes.isEnabled) {
            isEnabled = Boolean(changes.isEnabled.newValue);
            updatePage();
        }
    });
}

storedStateListener();

function linkBackIn(enable = false) {
    
    if (!isValidContext()) return;

    // Update the database to false
    chrome.storage.local.set({ isEnabled: enable }, () => {
        console.info(enable ? "...Linked back in" : "Linked out...");
    });
}

function linkOut() {
    linkBackIn(true);
}