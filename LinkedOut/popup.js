document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('mainSwitch');
    const label = document.getElementById('switchLabel');

    // Load the saved state when opening the popup
    chrome.storage.local.get(['isEnabled'], (result) => {
        const ena = result.isEnabled || false;

        toggle.checked = !ena;
        updateSwitchLabel(label, toggle.checked);  // update label
    });

    // Listen for the toggle change
    toggle.addEventListener('change', () => {
        const ena = !toggle.checked;

        chrome.storage.local.set({ isEnabled: ena });  // save state

        updateSwitchLabel(toggle.checked);  // update label
    });

    sFaces = document.getElementById('sessionFaces');
    sNames = document.getElementById('sessionNames');
    lFaces = document.getElementById('lifetimeFaces');
    lNames = document.getElementById('lifetimeNames');
});

function updateSwitchLabel(label, on) {
    label.innerHTML = on ? 'Linked In' : 'Linked Out';
}

let sFaces, sNames, lFaces, lNames;

// Function to fetch and display stats directly from Chrome's database
function displayStats() {
    chrome.storage.local.get(['sessionStats', 'lifetimeStats'], (res) => {
        if (sFaces) sFaces.textContent = res.sessionStats?.faces || 0;
        if (sNames) sNames.textContent = res.sessionStats?.names || 0;
        if (lFaces) lFaces.textContent = res.lifetimeStats?.faces || 0;
        if (lNames) lNames.textContent = res.lifetimeStats?.names || 0;
        console.log(`Stats read from storage: ${res.sessionStats?.faces}, ${res.sessionStats?.names}, ${res.lifetimeStats?.faces}, ${res.lifetimeStats?.names}`);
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