# APEX Studio

Default neutral baseline sub-theme for [APEX](https://www.drupal.org/project/apex). The "polished default" — Hero + Features + CTA homepage with three landing layouts (service detail, bio/profile, long-form sales). Targets agencies, SMBs, and any site that wants APEX without a strong vertical opinion.

## Overview

apex_studio is the catalog's safe-default sub-theme. Per the [APEX Sub-Theme Catalog](../../docs/planning/APEX-SUBTHEME-CATALOG.md):

- **Audience**: agencies, SMBs, default-starter scenarios
- **Visual identity**: humanist sans body + grotesque sans display, warm-neutral palette with one accent, comfortable density, generous whitespace
- **Homepage archetype**: Hero + Features + CTA (refined classic)
- **Landing layouts**: service detail, bio/profile, long-form sales
- **Content emphasis**: service, person, case_study, page

apex_studio is the build-order POC — first sub-theme shipped, validates the [sub-theme contract](../../docs/architecture/sub-theme-contract.md) end to end. apex_publication ships next as the maximally-distinct second example.

## Audience

Sites that want APEX's design-token rigor and editorial controls without committing to a vertical aesthetic. Drupal-buyer-friendly default that ages well: this archetype has appeared in Awwwards-recognized B2B/services sites for 5+ consecutive years per the [reference set](../../docs/planning/APEX-SUBTHEME-REFERENCE-SETS.md#sub-theme-1--apex_studio-default-neutral-baseline).

## Visual identity

| Aspect | Choice |
|---|---|
| Body font | Humanist sans (Inter; system fallback) |
| Display font | Grotesque sans (Inter Display; system fallback) |
| Type scale | Mid-range, fluid (`clamp()`-based) |
| Palette | Warm-neutral with one accent (default `#2563eb`; overridable via `apex_schemes`) |
| Density | Comfortable; generous whitespace |
| Layout direction | LTR + RTL via logical properties |

## Layouts

### Homepage — Hero + Features + CTA

Region map per the catalog:

```
[apex_top_bar]
[apex_header — logo + utility nav]
[apex_main_navigation]
[apex_hero — split image/text, primary CTA]
[apex_content_pre — three-up features]
[apex_content — page-specific (homepage shows testimonial pull + CTA strip)]
[apex_content_post — recent articles teaser]
[apex_footer — site map + social + legal]
```

### Landing layouts

| Archetype | Drupal template | Content type |
|---|---|---|
| Service detail | `node--apex-service--full.html.twig` | apex_service |
| Bio / profile | `node--apex-person--full.html.twig` | apex_person |
| Long-form sales | composes paragraphs in `node--apex-landing-page--full.html.twig` | apex_landing_page |

## SDC components

Per the catalog spec — 5 components ship with apex_studio (4 visible above-the-fold + 1 site-header for parity across the catalog):

- `apex-studio-hero` — split-image hero
- `apex-studio-feature-trio` — three-up features
- `apex-studio-cta-strip` — full-width CTA band
- `apex-studio-testimonial-pull` — single quote with attribution
- `apex-studio-site-header` — logo + utility nav + main nav composition

Components live in `components/<name>/` per the [sub-theme contract](../../docs/architecture/sub-theme-contract.md#sdc-components-contract). Each ships a `.component.yml` schema, `.twig` template, and component-scoped `.css`.

## Demo content

apex_studio's demo content pack (`content/`) imports ~35 nodes via `drush apex:import-demo apex_studio` once the manifest is finalized:

| Content type | Count |
|---|---|
| apex_service | 3 |
| apex_person | 5 |
| apex_case_study | 3 |
| apex_article | 4 |
| apex_page | 5 |
| apex_announcement | 8 |
| apex_testimonial | 7 |

## Installation

```bash
composer require drupal/apex
drush theme:enable apex_studio
drush config:set system.theme default apex_studio
drush cr
```

The sub-theme **automatically enables every APEX module** the parent theme depends on. You do not need to enable them individually.

To install the demo content pack:

```bash
drush apex:import-demo apex_studio   # Drush command shipped by W5 Phase A scaffolding
```

## Customization

Per the [APEX cascade-layer contract](../../docs/architecture/css-cascade-layers.md):

- **Plain CSS** in this sub-theme beats every `@layer apex.*` rule. Brand assertions go here.
- **Layered CSS** (`@layer apex.base`, `@layer apex.components`, etc.) opts into a default that admin Live Editor / modules can override.

apex_studio's typography and accent colors live as plain CSS in `css/base/variables.css` so they win the cascade. Sub-theme implementers swap them by editing that file or using the `apex_color` Live Editor.

## Dependencies

- Drupal core `^11.1`
- `apex_theme` (parent theme — auto-pulls every APEX module the parent depends on)

## Screenshots

_Pending Phase 5 docs polish per [W2 v1-readiness](../../docs/planning/workstreams/2-apex-v1-readiness.md)._

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

## Troubleshooting

_Pending Phase 5 docs polish. For now, see [APEX-KNOWLEDGE-BASE.md](../../docs/APEX-KNOWLEDGE-BASE.md) and the [APEX briefing](../../docs/APEX-BRIEFING.md)._

## License

GPL-2.0-or-later. Part of the [APEX](https://www.drupal.org/project/apex) design system. Sub-themes are FREE per the [APEX commercial structure](../../docs/planning/workstreams/INDEX.md#commercial-structure-locked-expanded-2026-04-26) — more sub-themes = stronger sales funnel for the paid `apex_builder`.
