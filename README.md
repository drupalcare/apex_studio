# APEX Studio

APEX Studio is a free Drupal sub-theme of [APEX
Theme](https://www.drupal.org/project/apex_theme) for small businesses,
agencies and consultancies.

Project page: https://www.drupal.org/project/apex_studio

## Requirements

From `apex_studio.info.yml` and `composer.json`:

- Drupal core `^11.3 || ^12`, and PHP 8.3 or later.
- Base theme: [APEX Theme](https://www.drupal.org/project/apex_theme)
  (`drupal/apex_theme`).
- The [APEX](https://www.drupal.org/project/apex) module (`drupal/apex`),
  submodule `apex_subtheme_helper`. The theme has no `.theme` file, and the
  PHP it relies on lives in that module.

Drupal core will not install a theme whose module dependencies are not
installed. Enable `apex_subtheme_helper` first, then the theme.

## Install

1. Add the theme and the APEX module with Composer:

   ```
   composer require drupal/apex_studio drupal/apex
   ```

2. Enable the `apex_subtheme_helper` module.
3. At "Appearance", install APEX Studio and set it as the default theme.

The theme settings page is at `/admin/appearance/settings/apex_studio`.
The settings on it come from the APEX modules, as described in the APEX Theme
README.

## Contributing and security

See `CONTRIBUTING.md` and `SECURITY.md` in this folder.

## License

GPL-2.0-or-later, as stated in `composer.json`.
