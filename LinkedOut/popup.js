const toggle = document.getElementById('blurToggle');

chrome.storage.local.get(['blurEnabled'], (result) => {
    toggle.checked = result.blurEnabled || false;
});

toggle.addEventListener('change', () => {
    chrome.storage.local.set({ blurEnabled: toggle.checked });
});

document.getElementById('resetStats').addEventListener('click', () => {
    chrome.storage.local.set({ lifetimeStats: { imgs: 0, texts: 0 } });
});

function displayStats() {
    chrome.storage.local.get(['sessionImg', 'sessionText', 'lifetimeStats'], (res) => {
        const sImg = document.getElementById('sessionImg');
        const sText = document.getElementById('sessionText');
        const lImg = document.getElementById('lifetimeImg');
        const lText = document.getElementById('lifetimeText');

        if (sImg) sImg.textContent = res.sessionImg || 0;
        if (sText) sText.textContent = res.sessionText || 0;
        if (lImg) lImg.textContent = res.lifetimeStats?.imgs || 0;
        if (lText) lText.textContent = res.lifetimeStats?.texts || 0;
    });
}

displayStats();

chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && (changes.sessionImg || changes.sessionText || changes.lifetimeStats)) {
        displayStats();
    }
});