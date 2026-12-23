# woolioco.com

Plain HTML, CSS and two small scripts. No build step. GitHub Pages serves the `main` branch, so a push to `main` publishes the site.

- `index.html`: all the text on the page
- `style.css`: shared rules first, then the page
- `motion.js`: animations. Visitors whose device asks for less motion get a still page.
- `site.js`: contact form
- `contact.html`: sends old `/contact` links to the contact section
- `assets/`: images, icons and the Geist font

The contact form opens the visitor's email app. To receive messages directly, put a form service URL in `data-endpoint` on the form in `index.html`.

The previous Webflow site is saved on the `old-webflow-site` branch.
