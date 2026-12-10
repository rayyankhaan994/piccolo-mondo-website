# Piccolo Mondo Restaurant & Cafe website

A responsive, editable front-end website draft built from the supplied project brief and restaurant exterior photograph.

## Run it
1. Extract the ZIP.
2. Open `index.html` in a browser, or use VS Code Live Server.
3. Edit the text, menu items, links and images in the files.

## Main files
- `index.html` — page content and sections
- `styles.css` — colours, typography, layout and responsive rules
- `script.js` — menu filters, language switcher and demo reservation form
- `assets/piccolo-mondo-exterior.webp` — your supplied restaurant photograph

## Important before publishing
- The hero uses your supplied photo.
- Other gallery and football images are temporary illustrative images loaded from Unsplash. Replace them with approved restaurant photography.
- Menu entries are sample content and prices use `{{price}}` placeholders. Replace them with the confirmed menu.
- Reservation form currently stores demo requests only in the visitor's browser. It does not notify the restaurant. Connect a backend and secure admin access before accepting bookings.
- Google Maps is an approximate search embed. Verify the exact map pin and add the verified Google review URL.
- Add confirmed restaurant phone, email, social links, privacy policy and terms.
- The admin dashboard, authentication, live ordering and payment processing are not connected in this front-end draft.

## Easy edits
- Change hero text and sections in `index.html`.
- Change menu cards in the `menuItems` array in `script.js`.
- Replace gallery image URLs in `index.html`.
- Change colours near the top of `styles.css` (search for `#c9a96e`, `#11110f` and `#f4efe6`).
