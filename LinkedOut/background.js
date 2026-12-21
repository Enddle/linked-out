// Function to update the global extension icon
function updateIcon(isEnabled) {
    const iconPath = isEnabled ? "icon-on.png" : "icon-off.png";
    
    // By NOT providing a tabId, this changes the default icon for all tabs
    chrome.action.setIcon({ path: iconPath });
}

// 1. Watch for toggle changes in storage
chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.isEnabled !== undefined) {
        updateIcon(changes.isEnabled.newValue);
    }
});

// 2. Ensure correct icon is set when the browser starts up
chrome.runtime.onStartup.addListener(() => {
    chrome.storage.local.get(['isEnabled'], (result) => {
        updateIcon(result.isEnabled || false);
    });
});

// 3. Ensure correct icon is set when the extension is first installed or reloaded
chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.get(['isEnabled'], (result) => {
        updateIcon(result.isEnabled || false);
    });
});