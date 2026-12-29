# ClockCam website

Static sales site for ClockCam. One-time $2.99 purchase, built for GitHub Pages.

## 1. Add your demo media (5 slots)
- Put files in `media/` named `demo1.mp4` ... `demo5.mp4` or `.jpg/.png/.webp`.
- Edit `demos` in `config.js` to change file names, captions, or `fit` ("cover" or "contain").
- A slot shows a dashed placeholder until its file exists. Videos autoplay muted and on loop. Tap a slot to open it larger.
- Best results: portrait iPhone screen recordings (9:19.5), MP4 (H.264), under 10 MB each.
  (A .mov from iPhone may not play in Chrome; export it as MP4.)

## 2. Payment (Stripe test mode)
Create the product "ClockCam" at a one-time price of $2.99, then a Payment Link. Under **After payment**, redirect to
`https://<username>.github.io/<repo>/success.html`. Paste the link into `config.js`.

## 3. Publish
Push to GitHub, then go to **Settings → Pages → Deploy from a branch → main / root**.
Test with card `4242 4242 4242 4242`, any future date and any CVC.

## Before going live
- GitHub Pages is public, so `success.html` and the app URL can be reached without paying. For real sales, deliver access through Stripe (link in the receipt or email) or a licence key, and don't link the app publicly.
- Replace the support email, business name and country. Have someone qualified review the legal pages.
- Switch the Stripe link to live mode.
