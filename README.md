# Now Fiber — Redesign (React + Vite)

Same content as the original nowfiber.com.pk, completely new design. Built with
plain React (no UI framework) + one global stylesheet, so the whole theme can
be changed from one file.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
```

## Folder structure

```
src/
  main.jsx          <- wraps the app in <BrowserRouter>

  routes/            <- ROUTING lives here, separate from pages/components
    AppRoutes.jsx       (the single list of <Route> entries — add new pages here)
    ScrollToHash.jsx     (makes "/#plans" style links scroll to that section
                           from any page)

  pages/             <- one file per ROUTE (a full page)
    Home.jsx            ("/" — assembles the homepage sections)
    AboutUs.jsx           ("/about-us" — the new About Us page)

  data/              <- ALL text/content lives here, separate from components
    siteData.js         (contact info, nav links, footer)
    heroData.js          (hero heading, stats, CTAs)
    aboutData.js          ("Best Broadband in Islamabad" text, homepage)
    aboutUsData.js         (About Us PAGE content — About + Coverage)
    featuresData.js         ("Our Features" list)
    plansData.js              (Basic / Standard / Premium pricing)
    servicesData.js             (Corporate / Fastest Fiber / Home Wifi / Unlimited / Best Wifi)
    faqData.js                    (FAQ questions + answers)

  components/
    layout/          <- header, footer, top bar, floating CTA (shown on every page)
    sections/         <- one file per HOMEPAGE section (Hero, About, Features, Plans, Services, FAQ)
    ui/                <- REUSABLE pieces used across pages/sections:
                          Button, Icon, Accordion, Tabs, PlanCard, PageHero, Illustrations

  styles/
    global.css        <- design tokens (colors, fonts, spacing) + global
                          classes (.btn, .card, .section, .tag, .grid, etc.)
```

## Routing

- Every real page (e.g. About Us) is its own file in `src/pages/`, wired up in
  `src/routes/AppRoutes.jsx`. Header, Footer, and the floating CTA stay in
  `App.jsx` so they render on every page automatically — pages only contain
  their own content.
- Nav items in `src/data/siteData.js` have a `type`:
  - `"route"` → a real page, e.g. `{ label: "About Us", to: "/about-us", type: "route" }`
  - `"hash"` → a section on the home page, e.g. `{ label: "Plans", to: "/#plans", type: "hash" }`
    These work from any page — clicking "Plans" while on `/about-us` takes you
    to `/` and scrolls to the Plans section (handled by `ScrollToHash.jsx`).

### To add another page (e.g. Contact Us)

1. Create `src/pages/ContactUs.jsx`
2. Add its content to a new `src/data/contactUsData.js` file
3. Add one line to `src/routes/AppRoutes.jsx`:
   `<Route path="/contact-us" element={<ContactUs />} />`
4. Update the matching nav entry in `siteData.js` to
   `{ label: "Contact Us", to: "/contact-us", type: "route" }`

`PageHero` (`src/components/ui/PageHero.jsx`) is a reusable banner already
used by the About Us page — reuse it for any new inner page that needs a
title banner.

## How to change things site-wide (the "one place, everywhere" setup)

- **Colors / fonts / spacing** → edit the `:root` variables at the top of
  `src/styles/global.css`. Example: change `--color-signal` and every button,
  tag, icon accent, and highlighted plan updates together.
- **Buttons** → edit `.btn`, `.btn--primary`, `.btn--outline` etc. in
  `global.css`. Every `<Button>` component everywhere uses these classes.
- **Text content** (prices, plan names, FAQ answers, phone numbers, footer
  text) → edit the matching file in `src/data/`. No need to touch any
  component file.
- **A new plan / feature / FAQ item** → just add an object to the array in the
  relevant `data/*.js` file; the section component already maps over the
  array and will render it automatically.

## Notes

- No external UI kit — icons are inline SVGs in `components/ui/Icon.jsx`, so
  there are no extra dependencies to install.
- Fonts: Space Grotesk (headings) + Inter (body), loaded via Google Fonts in
  `index.html`.
- Fully responsive (mobile menu, stacking grids) and respects
  `prefers-reduced-motion`.
