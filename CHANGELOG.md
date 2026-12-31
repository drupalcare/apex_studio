# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- The recipe installs Default Admin in its light mode, the administration theme that Drupal core recommends, the Navigation sidebar and the Module Matrix module.
- A sub-theme of APEX Theme, with block placements for the main page parts.
- Page and section styles that match the demo site design on wide screens and phones. Each rule is scoped to its page or section, so admin pages and other layouts do not change.
- A search result template for Paragraphs Bundles content pages. A result shows the page title and the search excerpt, not the full page layout.

### Changed

- The base recipe is neutral: it uses your site's name as organization, author and publisher, lets search engines list the site, and leaves the social links off until you add yours.
- The demo recipe keeps a short credit to Flash Web Center with `rel="nofollow"` links, asks search engines not to list the demo pages, and no longer carries the company's copyright line, social links or policy links.
- Requires Webform 6.3.2 and Simple XML Sitemap 4.2.2 or later, because earlier releases have known security problems.
- Requires Drupal 11.5 or later.
- Composer now requires the stable releases of APEX, APEX Builder, APEX Theme, Paragraphs Bundles, Selectify, Utilikit and Field Group, so a site with stable minimum stability can install the theme.
- The color scheme is listed by its name, "APEX Studio", instead of its machine name.

### Fixed

- Pages such as About and Contact show their page title on a site built from the base recipe.
- The closing call-to-action band has readable text on every page, not only on the demo pages.
- The call dock no longer disappears while it has keyboard focus.
