function updateIcon(isEnabled) {
    const iconPath = isEnabled ? "icon-on.png" : "icon-off.png";
    chrome.action.setIcon({ path: iconPath });
}

chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.blurEnabled !== undefined) {
        updateIcon(changes.blurEnabled.newValue);
    }
});

chrome.runtime.onStartup.addListener(() => {
    chrome.storage.local.get(['blurEnabled'], (result) => {
        updateIcon(result.blurEnabled || false);
    });
});

chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.get(['blurEnabled'], (result) => {
        updateIcon(result.blurEnabled || false);
    });
});