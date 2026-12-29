# ClockCam website

Static sales site for ClockCam. One-time $2.99 purchase. Built for GitHub Pages.

## Set up (about 10 minutes)
1. **Create a payment link.** In Stripe (test mode), create a product "ClockCam" at a one-time price of $2.99. Create a Payment Link, and under **After payment** choose *Don't show confirmation page* and redirect to
   `https://<username>.github.io/<repo>/success.html`
2. **Edit `config.js`:** paste the payment link, app URL, support email, business name and country.
3. **Publish:** push these files to a repo, then go to **Settings → Pages → Deploy from a branch → main / root**.
4. **Test:** buy with Stripe test card `4242 4242 4242 4242`, any future date, any CVC.

## Files
| File | Purpose |
|---|---|
| index.html | Landing page, features, pricing, FAQ |
| privacy.html / terms.html / refund.html | Legal pages |
| success.html | Post-checkout thank-you page with app link |
| config.js | All editable settings |
| styles.css / site.js | Styling and config wiring |

## Before going live
- GitHub Pages is fully public, so `success.html` and the app URL can be found without paying. For real sales, deliver access through Stripe (send the link in the receipt or a confirmation email) or a licence key check, and host the app somewhere not publicly linked.
- Review the legal pages with a qualified adviser for your country.
- Switch the Stripe link from test mode to live mode.
