# ChatGPT Night Sky Redesign Extension

This browser extension restyles ChatGPT with:

- A darker night-sky visual theme
- Serif + sans font pairing
- Subtle moving star background effect
- Grayish-white message tone for better readability
- Popup toggle to turn the redesign ON/OFF

## Install (Developer Mode)

1. Open your browser extensions page.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this folder.
5. Open ChatGPT and refresh the page.

## Toggle Theme ON/OFF

1. Click the extension icon in your browser toolbar.
2. Use the **Enable theme** switch.
3. If ChatGPT was already open, refresh that tab once.

## If It Does Not Work

1. Go to Extensions page and click **Reload** for this extension.
2. Confirm the extension is enabled.
3. Open ChatGPT in a normal tab (not an extension sandbox page).
4. Refresh the ChatGPT tab.
5. Open the popup and ensure **Enable theme** is turned on.

## Files

- `manifest.json` - extension metadata and injection rules.
- `content.js` - applies/removes the theme based on toggle state.
- `styles.css` - all UI overrides, fonts, dark mode, and star animations.
- `popup.html`, `popup.css`, `popup.js` - toggle UI and state control.
