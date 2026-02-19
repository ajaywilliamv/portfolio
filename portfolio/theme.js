
// Get the theme toggle button element
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Initialize theme on page load
// Check user's saved preference in localStorage, or use system preference
function initializeTheme() {
    // Get saved theme preference from localStorage
    const savedTheme = localStorage.getItem('theme');
    
    // If a theme was previously saved, use it
    if (savedTheme) {
        body.classList.add(savedTheme);
        updateButtonIcon(savedTheme);
    } else {
        // Otherwise, check system preference for dark mode
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (prefersDark) {
            // System prefers dark mode - no class needed (dark is default)
            updateButtonIcon('dark-mode');
        } else {
            // System prefers light mode
            body.classList.add('light-mode');
            updateButtonIcon('light-mode');
        }
    }
}

// Update the button icon based on current theme
function updateButtonIcon(theme) {
    if (theme === 'light-mode') {
        // In light mode, show moon icon (to switch back to dark)
        themeToggle.innerHTML = '<i class="bx bxs-moon"></i>';
    } else {
        // In dark mode, show sun icon (to switch to light)
        themeToggle.innerHTML = '<i class="bx bxs-sun"></i>';
    }
}

// Toggle between light and dark modes
function toggleTheme() {
    // Check if currently in light mode
    if (body.classList.contains('light-mode')) {
        // Switch to dark mode
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark-mode');
        updateButtonIcon('dark-mode');
    } else {
        // Switch to light mode
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light-mode');
        updateButtonIcon('light-mode');
    }
}

// Add click event listener to theme toggle button
themeToggle.addEventListener('click', toggleTheme);

// Initialize theme when page loads
document.addEventListener('DOMContentLoaded', initializeTheme);
