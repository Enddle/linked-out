let isEnabled = false;

// Variables to prevent spamming Chrome's storage
let lastSavedImgCount = -1;
let lastSavedTextCount = -1;

let clonedCard;

function isValidContext() {
    return typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id;
}

function updatePage() {

    if (isEnabled) {
        
        // blur pictures

        const imgSelectors = [
            // 'img[alt$="s profile"]',
            // ':has(> svg[id*="person"]) > img',
            // ':has(> svg[id*="company"]) > img'
            // ,

            'a[href*="/in/"] figure > img:not([src*="background"])',
            'a[href*="/in/"] figure > svg[id^="person-"]:not([id*="medium"])',

            'a[href*="/company/"] figure > img',
            'a[href*="/company/"] figure > svg[id^="company-"]',

            'a[href*="/school/"] figure > img',
            'a[href*="/school/"] figure > svg[id^="school-"]',

            'a[href*="/showcase/"] figure > img',
            'a[href*="/showcase/"] figure > svg[id^="company-"]',
            'a[href*="/showcase/"] figure > svg[id^="showcase-"]',

            'section[aria-label="Primary content"] a[href*="/groups/"] figure > img',
            'section[aria-label="Primary content"] a[href*="/groups/"] figure > svg[id^="group-"]',

        ];
        document.querySelectorAll(imgSelectors.join(':not([data-blurred="true"]), ')).forEach(img => {
            img.style.filter = 'blur(4px)';
            img.setAttribute('data-blurred', 'true');
        });

        // replace text
        
        replaceText([
            // 'a[href*="linkedin.com/in"] > div > div:nth-child(1):not(:has(div > svg)) span:first-child:not(:has(span)):not([class])',
            // ':has(> a[href*="linkedin.com/in"]) a[href*="linkedin.com/in"] > span > strong', // in posts
            // ':has(> figure > img[alt*="profile image"]) > div:nth-child(2) > div:nth-child(1) span:not([class])', // recommended for you
            // 'a[href*="linkedin.com/in"] > div > div:nth-child(1) p > span > span:not([class])', // reply threads
            // 'a[href*="linkedin.com/in"]:not(:has(button)) > div:has(> div figure) > div:nth-child(2) > div:nth-child(1) > p > span:not([class])', // mynetwork page
            // 'div[popover] :has(> figure > svg[id*="person"]) > div:nth-child(2) > p:nth-child(1)', // popover self profile
            
            'a[href*="/in/"] > div p.fcujx0',
            'a[href*="/in/"] > div p.fcujsa',
            'a[href*="/in/"] > div p.fcujxy',
            'a[href*="/in/"] > p.fcujx0',

        ], "Someone");
        replaceText([
            // 'a[href*="linkedin.com/company"] strong',
            // 'a[href*="linkedin.com/company"] div p span',
            // ':has(> figure > img[alt*="profile image"]) > div:nth-child(2) span:not([class]) > strong', // recommended for you
            // ':has(> figure > svg[id*="company"]) > div:nth-child(2) span:not([class])', // mynetwork page
            // ':has(> figure > svg[id*="company"]) > p:nth-child(2)', // home page self profile
            
            // 'a[href\*="/company/"] p.fcujx0 span',
            // 'a[href\*="/company/"] strong',
            // 'a[href\*="/school/"] p.fcujx0 span',
            // 'a[href\*="/school/"] strong',
            // 'a[href\*="/showcase/"] p.fcujx0 span',
            // 'a[href\*="/showcase/"] span',
            // 'a[aria-label\*="View company:"] strong',

            'a[href*="/company/"] > strong',
            'a[href*="/company/"] > div p.fcujx0',
            'a[href*="/school/"] > strong',
            'a[href*="/school/"] > div p.fcujx0',
            'a[href*="/showcase/"] > div p.fcujsa',
            'a[href*="/showcase/"] > span',

        ], "Somewhere");
        replaceText([
            // ':has(a[href*="linkedin.com/in"]):not(:has(button)) > div:nth-child(2) > p > span', // post and reposted
            // 'a[href*="linkedin.com/in"]:not(:has(button)) > div:not(:has(figure)) > div:nth-child(2) span:not([class])',
            // ':has(> figure > img[alt*="profile image"]) > div:nth-child(2) > div:nth-child(2) span:not([class])', // recommended for you
            // 'a[href*="linkedin.com/in"]:not(:has(button)) > div:has(> div figure) > div:nth-child(2) > div:nth-child(2) > p > span:not([class])', // mynetwork page
            // 'div[popover] :has(> figure > svg[id*="person"]) > div:nth-child(2) > p:nth-child(2)', // popover self profile

            // 'a[href\*="/in/"] p.fcujxv span',
            // 'a[href\*="/in/"] p.fcujxv',
            // 'div.fcujrj p.fcujxv span',
            // 'div.fcujrj p.fcujxv',
            // 'a[href\*="/in/"] div.fcujrn:not(:first-child) p.fcujxt span',

            'a[href*="/in/"] div.fcuewa > p.fcujxv',
            'a[href*="/in/"] div.fcuewa > p.fcujxt',
            'a[href*="/in/"] div.fcuexg > p.fcujxv',
            'a[href*="/in/"] div.fcuexg > p.fcujxt',

        ], "Someone at Somewhere");
        replaceText([
            // 'a[href*="linkedin.com/groups"] > div p > span:not([class]):not(:has(child))'
            
            // 'a[href\*="/groups/"] p.fcujx0 span',
            // 'a[href\*="/groups/"] strong'

            'section[aria-label="Primary content"] a[href*="/groups/"] > div p.fcujx0',
            'section[aria-label="Primary content"] a[href*="/groups/"] > div p.fcujsa',
            'section[aria-label="Primary content"] a[href*="/groups/"] > strong',
            'div[role="group"] a[href*="/groups/"] > div p.fcujx0'
        
        ], "Some Group of People");
        replaceText([
            ':has(> svg[id*="premium-chip"]) span',  // premium
            ':has(> svg[id*="premium-chip"]) div p', // premium
        ], "Try Link Back In");
        replaceText([
            ':has(> div > div > svg[id*="premium-chip"]) > p', // premium intro
        ], "Access people's names and profile pictures");

        // change premium icon

        const pathSelector = 'svg[id*="premium-chip"] > path:not([data-fill])';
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

        const popup = document.querySelector('[data-testid=dialog-content]:has(svg[id*=check])');
        if (popup) {
            popup.querySelectorAll('svg path:not([data-replaced])').forEach(el => {
                el.setAttribute('fill', '#0072B1');
                el.setAttribute('data-replaced', 'true');
            });
            let i = 0;
            const texts = [
                "Hey, time to link back in",
                "See and remember people's name",
                "Familiar with their faces before meeting them in person",
                "Get to know some companies",
                "Connect with people you already know",
                "Almost everyone else on LinkedIn is linked in",
                "Unlimited time for free until changed. Ads are included. No promise on not getting scammed."
            ];
            popup.querySelectorAll('p:not([data-replaced])').forEach(el => {
                el.textContent = texts[i];
                el.setAttribute('data-replaced', 'true');
                i++;
            });
            const btn = popup.querySelector('a:not([data-replaced])');
            if (btn) {
                btn.querySelector(':scope > span').style.cssText = 'background-color: #0072B1; color: white;';
                btn.querySelector(':scope > span > span').textContent = 'Link Back In for $0';
                btn.setAttribute('data-replaced', 'true');
            }
        }

        if (clonedCard) clonedCard.style.display = "none";

    } else {
        restoreAllBlurs();
        restoreAllText();
        restorePremium();
        restorePremiumLink();

        if (clonedCard) clonedCard.style.display = "block";


        const dialog = document.querySelector('dialog button[aria-label="Dismiss"]');
        if (dialog) dialog.click();
    }
    
    // Calculate current elements on the page
    const currentImgCount = document.querySelectorAll('img[data-blurred="true"]').length;
    const currentTextCount = document.querySelectorAll('[data-original-text]').length;

    // TEST OUTPUT
    // console.info(`img: ${currentImgCount}, text: ${currentTextCount}`);

    if (!isValidContext()) return;

    // SMART UPDATE: Only write to storage if the numbers actually changed
    if (currentImgCount !== lastSavedImgCount || currentTextCount !== lastSavedTextCount) {
        
        chrome.storage.local.get(['lifetimeStats', 'lastSessionStats'], (res) => {
            let lifetime = res.lifetimeStats || { imgs: 0, texts: 0 };
            let lastSession = res.lastSessionStats || { imgs: 0, texts: 0 };

            if (isEnabled) {
                const newImgs = Math.max(0, currentImgCount - lastSession.imgs);
                const newTexts = Math.max(0, currentTextCount - lastSession.texts);

                lifetime.imgs += newImgs;
                lifetime.texts += newTexts;
            }

            chrome.storage.local.set({
                sessionImg: isEnabled ? currentImgCount : 0,
                sessionText: isEnabled ? currentTextCount : 0,
                lifetimeStats: lifetime,
                lastSessionStats: { imgs: currentImgCount, texts: currentTextCount }
            });

            // Update our local tracking variables
            lastSavedImgCount = currentImgCount;
            lastSavedTextCount = currentTextCount;
        });
    }
    console.info(`Page updated (${isEnabled}).`);
}



function clonePremium() {

    const card = document.querySelector(':has( > div > div > div > a[href*="https://www.linkedin.com/premium"] p)');
    if (!card) return;

    const cloned = card.cloneNode(true);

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

    if (isEnabled) cloned.style.display = "none";

    card.after(cloned);

    clonedCard = cloned;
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

    const pathSelector = 'svg[id*="premium-chip"] > path';
    document.querySelectorAll(pathSelector).forEach(path => {
        path.setAttribute('fill', path.getAttribute('data-fill'));
        path.removeAttribute('data-fill');
    });
}

function restoreAllBlurs() {
    document.querySelectorAll('img[data-blurred="true"]').forEach(img => {
        img.style.filter = 'none';
        img.removeAttribute('data-blurred');
    });
}

function replaceText(selectors, replacementText) {
    const combinedSelector = selectors.join(':not([data-original-text]), ');

    document.querySelectorAll(combinedSelector).forEach(el => {
        // Only replace if we haven't already saved the original
        if (!el.hasAttribute('data-original-text')) {
            el.setAttribute('data-original-text', el.textContent);
            el.textContent = replacementText;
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

function init() {
    checkStoredState();

    // B. Start observing for future changes
    const observer = new MutationObserver(() => {
        if (isEnabled) updatePage();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // C. Re-sync when switching back to this tab
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
            checkStoredState();
        }
    });

    console.info("Initialized.");

    setTimeout(clonePremium, 2000);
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
            isEnabled = changes.isEnabled.newValue;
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