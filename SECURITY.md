# Security policy

## Reporting a vulnerability

**Do not open a public issue for a security problem.** Drupal.org runs the
disclosure process for every project in its repository, including this one:

- <https://www.drupal.org/security-team/report-issue>

Report it there. Issues filed against this project's public queue are visible to
everyone the moment they are saved, which is the one thing a vulnerability report
must not be.

## Supported versions

Only the most recent stable release receives security fixes. This sub-theme has
no long-term-support branch and does not backport.

`core_version_requirement: ^11.5 || ^12`. A site on an unsupported Drupal core version
is unsupported here too.

## This is a sub-theme, and most of its security posture is inherited

`apex_studio` declares `base theme: apex_theme` and provides styling on top of it:
scheme, color and type mappings, a thin BEM-scoped CSS layer, and the few
components the APEX suite genuinely cannot supply. **The page structure, the
region system and the shared templates all come from `apex_theme`**, so its
`SECURITY.md` governs them, including the trust argument for the SVG icons its
partials print.

This sub-theme ships Twig templates, CSS, SVG images, configuration and, where its
`*.libraries.yml` names it, JavaScript. It holds no PHP and defines no routes,
controllers or forms.

## Reporting something that is really `apex_theme`'s

If the issue reproduces with the base theme alone, report it against
[apex_theme](https://www.drupal.org/project/apex_theme) instead. It will be
fixed once there rather than twelve times across the verticals.
