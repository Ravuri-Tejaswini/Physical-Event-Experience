// Tab Switching Logic
function switchTab(tabId) {
    // 1. Hide all views
    const views = document.querySelectorAll('.view');
    views.forEach(view => {
        view.classList.remove('active');
    });

    // 2. Remove active state from nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });

    // 3. Show targeted view
    const targetView = document.getElementById('view-' + tabId);
    if(targetView) {
        targetView.classList.add('active');
    }

    // 4. Set active state on clicked nav item
    const targetNav = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
    if(targetNav) {
        targetNav.classList.add('active');
    }
}

// Aura Lens Modal Logic
function activateAuraLens() {
    const modal = document.getElementById('lens-modal');
    modal.classList.add('active');
    
    // Simulate finding a marker after 3 seconds
    setTimeout(() => {
        if(modal.classList.contains('active')) {
            closeAuraLens();
            // Automatically navigate to map to see the AR result
            switchTab('map');
        }
    }, 3000);
}

function closeAuraLens() {
    const modal = document.getElementById('lens-modal');
    modal.classList.remove('active');
}

// Map interactions
document.addEventListener('DOMContentLoaded', () => {
    // Make dates clickable in schedule
    const dates = document.querySelectorAll('.date-chip');
    dates.forEach(date => {
        date.addEventListener('click', () => {
            dates.forEach(d => d.classList.remove('active'));
            date.classList.add('active');
        });
    });

    // Randomize some numbers to feel live
    setInterval(() => {
        const stats = document.querySelectorAll('.stat-info h4');
        if(stats.length > 0) {
            // Randomly adjust active attendees slightly
            let current = parseInt(stats[0].innerText.replace(',', ''));
            let trend = Math.random() > 0.4 ? 1 : -1;
            let newCount = current + (Math.floor(Math.random() * 5) * trend);
            stats[0].innerText = newCount.toLocaleString();
        }
    }, 5000);
});
