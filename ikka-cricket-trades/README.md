# IKKA CRICKET TRADES

Responsive static landing page with a 10-second, clearly disclosed Telegram redirect.

## Included
- `index.html` — page content and Meta Pixel loader
- `style.css` — separate black / ember / orange theme
- `script.js` — countdown, cancel control, and custom click events
- `assets/logo.webp` — uploaded IKKA logo

## Links configured
- Telegram: https://t.me/+byVFxcds4-w1NTBl
- ADBAZAR: https://t.me/+-ZD_Q1_2Xm1kYTY1

## Meta Pixel configured
Pixel ID `1170030115745143` is installed in `index.html`.

The page fires:
- `PageView` when the landing page loads
- Meta standard event `Subscribe` when the visitor clicks the Join Telegram button

No Open Event Setup Tool setup is needed for this code-based event. Important: `Subscribe` here measures the landing-page button click. It does not verify that the visitor completed joining the Telegram channel. The automatic 10-second redirect does not fire Subscribe; only a deliberate button click does.

## Publish with GitHub Pages
1. Create a new repository on https://github.com/ (example: `ikka-cricket-trades`).
2. Upload the contents of this folder. Keep `index.html` at repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then **Save**.
6. Wait for the Pages URL to appear. It will look like:
   `https://YOUR-USERNAME.github.io/ikka-cricket-trades/`

## Check before launch
- Add and verify the correct IKKA Pixel ID.
- Confirm both Telegram links are active and belong to the intended channels.
- Test on iPhone, Android, tablet and desktop.
- Provide a privacy notice / consent flow if required for your visitors and jurisdiction.
- Avoid unverified performance, profit, accuracy, member-count or scarcity claims.
