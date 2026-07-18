if (!localStorage.getItem('adblocker_onboarded')) {
    // First time opening a new tab! 
    // The UI is visible, wait for them to click the continue button.
    document.getElementById('continueBtn').addEventListener('click', () => {
        localStorage.setItem('adblocker_onboarded', 'true');
        window.location.replace("https://app.daily.dev/");
    });
} else {
    // They have already onboarded.
    // Hide the UI instantly to prevent flashing, then redirect.
    document.body.style.display = 'none';
    window.location.replace("https://app.daily.dev/");
}
