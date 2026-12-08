# Nationwide resource directory

Release: 2026-12-08. All 50 states and D.C.; 850 city/town entries.

## Coverage definition

The registry includes incorporated places with 50,000 or more residents in Census Vintage 2025 estimates, New England minor civil divisions above that threshold, all state capitals, and the selected smaller population centers already in the first editorial list. Consolidated-government aliases are merged with their familiar city names. This is not a list of every U.S. municipality or census-designated place.

Population source: https://www.census.gov/data/tables/time-series/demo/popest/2020s-total-cities-and-towns.html

Place identity/coordinates: https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.html

Municipal domain identities: https://get.gov/about/data/ (CISA's municipal-domain registry); existing manually identified official portals were retained. Domains are matched by city, state and government organization; a registered domain is not proof of clinical availability or service quality.

State agencies: https://www.usa.gov/state-governments

## Publication levels

- `local-resource-guide`: 128 entries with reviewed direct animal-service/resource links; included in the sitemap and eligible for indexing.
- `city-finder`: 722 entries with public-agency starting points and city-specific care searches; live and navigable, but `noindex,follow` and omitted from the sitemap until substantive local research is added.

Only 27 entries currently contain a separately authored local planning note. Direct resource links alone do not constitute an in-depth local editorial guide. Most pages use a common directory interface. Do not describe this release as 850 fully researched, original local articles or claim guaranteed search/AI visibility.

Before promoting a finder: add a current primary local animal-service source, confirm its identity/service area, add useful locally specific guidance rather than generic insurance copy, record provenance and a check date, and verify all material health/coverage claims separately. Review visible answers and any structured data together. Do not invent shelter endorsements, prices, best-provider rankings, opening hours, addresses or medical coverage rules.

## Build and validation

`npm run build:site` generates the public `dist/` tree and validates all pages. `npm run build` also checks source syntax and runs the existing tests. Netlify publishes `dist/`; research, implementation documents, tests and server sources are not copied into the public artifact. Netlify Functions remain configured in `netlify/functions`.

Six existing city URLs remain canonical: Austin, Chicago, Denver, Houston, Phoenix and Seattle. Other routes are `/cities/<state>/<city>/` to prevent same-name city collisions. The six legacy source documents mirror their generated resource pages and keep the existing contact form pathway.

The contact form component preserves the existing unchecked consent and awaited HubSpot response behavior. Its browser client is extracted at build time from the existing form implementation in `assets/script.js`; generated guides do not load the unrelated global promotional banners or welcome overlay. Lucy remains available through the existing widget and dedicated page. No live form submission or paid AI request is part of build testing.

Source data is committed for deterministic offline builds. Update the reviewed date and release/sitemap date only when content changes are actually reviewed. Re-run build, source/route/metadata checks and relevant tests before publishing.
