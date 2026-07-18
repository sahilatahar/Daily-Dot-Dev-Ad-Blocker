# Daily.dev Ad Blocker

<p align="center">
  <img src="icon.svg" width="128" height="128" alt="Daily.dev Ad Blocker Logo">
</p>

A lightweight Chrome extension designed to cleanly hide ad/promotional post cards, premium upgrade buttons, and ad dashboards. This is intended to keep the UI simple and basic for someone who just wants to read articles, will never buy premium, and does not need any Daily.dev API access.

> **Disclaimer & Support:**
> This extension merely blocks the ad API request from the client-side and hides the visual cards in the DOM. It does **nothing** related to the server, so it is completely harmless and OK to use. I am a huge supporter and active user of Daily.dev, but I personally found the injected ad cards unnecessary for my daily workflow, which is why I created this to hide them.
>
> If you love Daily.dev and want to support the developers, I highly encourage you to **purchase their Premium subscription**! Premium not only removes ads officially but also unlocks advanced features and gives you even more API access.

## Features

- **New Tab Redirection:** The extension automatically sets itself as your default New Tab page and instantly redirects you to the Daily.dev website. The UI remains exactly the same, but this allows the extension to successfully block the APIs, ads, and premium buttons!
- **UI Cleanup:** Hides premium upgrade buttons, "Daily.dev for Business" cards, and "Ads dashboard" links to keep the interface purely focused on your feed.
- **Zero Retries:** Silently redirects the ad API call to a local mock file, preventing infinite network fetch retries and saving your bandwidth.
- **React-Safe:** Hides ad components gracefully using CSS to prevent Next.js/React Virtual DOM crashes.
- **Ultra-lightweight:** No heavy dependencies, relying entirely on native Chrome Manifest V3 APIs.

## How to Install (Chrome / Edge / Brave)

1. Go to the [Releases](https://github.com/sahilatahar/Daily-Dot-Dev-Ad-Blocker/releases) page.
2. Download the source code `.zip` file from the latest release.
3. Extract the downloaded `.zip` file to a folder on your computer.
4. Open your browser and navigate to the extensions page:
    - Chrome / Brave: `chrome://extensions/`
    - Edge: `edge://extensions/`
5. Turn on **Developer mode** (usually a toggle in the top right corner).
6. Click the **Load unpacked** button.
7. Select the extracted folder containing the extension files.
8. Open a new tab (`Ctrl/Cmd + T`). Chrome will prompt you asking if you expected the new tab page to change.
9. Click **Keep it** (or **Keep changes**). The extension will onboard you once, and then automatically redirect you to a clean, ad-free feed forever!

## License

This project is open-sourced under the **GNU General Public License v3.0 (GPLv3)** - see the [LICENSE](LICENSE) file for details. This ensures that any modified versions of this extension must also remain open source.
