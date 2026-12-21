# IKKA CRICKET TRADES — GitHub Pages Website

Responsive static landing page with the supplied IKKA logo, separate black/ember/gold theme, and a 10-second Telegram auto-redirect with a cancel option.

## Files
- `index.html` — page structure and Meta Pixel base code
- `style.css` — responsive styling
- `script.js` — countdown, cancel option, and Subscribe button event
- `assets/logo.webp` — supplied logo

## Links and tracking
- Telegram invite: https://t.me/+byVFxcds4-w1NTBl
- ADBAZAR link: https://t.me/+-ZD_Q1_2Xm1kYTY1
- Meta Pixel ID: `1170030115745143`
- `PageView` fires on page load.
- Standard Meta `Subscribe` fires when the visitor clicks **JOIN TELEGRAM CHANNEL**.
- The 10-second automatic redirect does not fire Subscribe; only a deliberate button click does.

The Subscribe event records the landing-page button click. It does not verify that the visitor joined the Telegram channel. The event is implemented in code; do not also configure the same click in Meta Event Setup Tool, or duplicate events may be recorded.

## Publish with GitHub Pages
1. Create a GitHub repository, e.g. `ikka-cricket-trades`.
2. Upload the contents of this folder; keep `index.html` at the repository root.
3. Go to **Settings → Pages**.
4. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then save.
5. Open the Pages URL shown by GitHub.

Test events in Meta Events Manager after publishing. Browser privacy controls and consent requirements can affect tracking.
