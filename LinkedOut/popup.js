document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('mainSwitch');
    const label = document.getElementById('switchLabel');

    // Load the saved state when opening the popup
    chrome.storage.local.get(['isEnabled'], (result) => {
        const ena = result.isEnabled || false;

        toggle.checked = !ena;
        updateSwitchLabel(toggle.checked);  // update label
        // chrome.runtime.sendMessage({ action: "updateIcon", isEnabled: ena });  // update icon
    });

    // Listen for the toggle change
    toggle.addEventListener('change', () => {
        const ena = !toggle.checked;

        chrome.storage.local.set({ isEnabled: ena });  // save state

        updateSwitchLabel(toggle.checked);  // update label
        // chrome.runtime.sendMessage({ action: "updateIcon", isEnabled: ena });  // update icon
    });

    sImg = document.getElementById('sessionImg');
    sText = document.getElementById('sessionText');
    lImg = document.getElementById('lifetimeImg');
    lText = document.getElementById('lifetimeText');
});

function updateSwitchLabel(on) {
    switchLabel.innerHTML = on ? 'Linked In' : 'Linked Out';
}

let sImg, sText, lImg, lText;

// Function to fetch and display stats directly from Chrome's database
function displayStats() {
    chrome.storage.local.get(['sessionImg', 'sessionText', 'lifetimeStats'], (res) => {
        if (sImg) sImg.textContent = res.sessionImg || 0;
        if (sText) sText.textContent = res.sessionText || 0;
        if (lImg) lImg.textContent = res.lifetimeStats?.imgs || 0;
        if (lText) lText.textContent = res.lifetimeStats?.texts || 0;
    });
}

// 1. Initial call to load stats the millisecond the popup opens
displayStats();

// 2. The Better Approach: Listen for actual data changes
chrome.storage.onChanged.addListener((changes, areaName) => {
    // Check if the change happened in local storage
    if (areaName === 'local') {
        // Only re-render the UI if our specific stat numbers changed
        if (changes.sessionImg || changes.sessionText || changes.lifetimeStats) {
            displayStats();
        }
    }
});