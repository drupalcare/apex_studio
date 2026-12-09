# Contributing to APEX Studio

Patches are welcome in the drupal.org issue queue:
https://www.drupal.org/project/issues/apex_studio. Drupal's coding standards
apply. Report a security problem as `SECURITY.md` describes, never in the
public queue.

## Where a change belongs

- This theme: the studio look, the Flow Line, the page styles, the templates in
  `templates/` and the `apex_studio` color scheme.
- [apex_theme](https://www.drupal.org/project/apex_theme): page structure,
  regions and shared templates. If an issue shows with APEX Theme alone,
  report it there.
- The [apex](https://www.drupal.org/project/apex) and
  [apex_builder](https://www.drupal.org/project/apex_builder) modules:
  settings, behavior and content types.

## CSS rules

- Use the APEX tokens and scheme properties: no hardcoded colors outside the
  scheme and `css/base/`.
- Use logical properties only, so right-to-left languages work. Stylelint
  rejects `margin-left` and its relatives.
- Put a default where a site owner's setting can still win, such as the
  `apex.tokens` layer in `css/base/tokens.css`. Un-layered CSS beats layered CSS.
- A new page style needs a library in `apex_studio.libraries.yml` and an entry in
  `apex-page-libraries` in `apex_studio.info.yml`.

## Local checks

```sh
composer phpcs
composer phpstan
composer twig-cs
```

Check the file count as well as the exit code: phpcs exits 0 when it read no
files.

## Before you open the merge request

- [ ] phpcs, phpstan and twig-cs pass, with a file count above zero
- [ ] the change belongs in this theme, not in `apex_theme` or an APEX module
- [ ] no new hardcoded color
- [ ] a new page style is listed in both the library file and `apex-page-libraries`
- [ ] a change to the page libraries keeps `tests/src/Unit/ApexStudioPageLibrariesDriftTest.php` passing
