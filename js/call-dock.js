/**
 * @file
 * APEX Studio: keeps "Book a call" in reach on small screens.
 *
 * Below the main menu's collapse breakpoint the header's "Book a call" link
 * sits inside the collapsed menu. This behavior copies that link's words and
 * address into one small fixed link at the bottom of the screen. The copy
 * steps aside (the hidden attribute) while:
 * - a link to the same address inside <main> is on screen, or the header
 *   link itself is on screen (the open menu);
 * - the focused element would sit under it (WCAG 2.4.11).
 * While it is shown, html gets scroll-padding-block-end equal to the space it
 * takes, so content scrolled into view by focus is not hidden behind it.
 *
 * Hook: .hx-sc-main-menu .hx-sc-menu-call, the class this theme already
 * styles (css/regions/main-menu.css). No hook link, no markup. No JavaScript,
 * the page is as before.
 *
 * Breakpoint: the menu's own data-breakpoint (apex_menu reads the same,
 * apex/modules/apex_menu/js/components/apex-menu-utils.js:662-692), else
 * data-apex-breakpoint on html (apex/modules/apex_layout/src/Hook/
 * ApexLayoutHooks.php:156). "Below" uses APEX's 0.02px offset
 * (apex/modules/apex_layout/js/apex-sidebar-collapse.js, LayoutCssGenerator
 * MAX_WIDTH_OFFSET) so the two never both apply at the breakpoint itself.
 */

((Drupal, once) => {
  /**
   * The class of the fixed link (styled in css/components/call-dock.css).
   *
   * @type {string}
   */
  const DOCK_CLASS = 'apex-studio-call-dock';

  /**
   * Reads the collapse breakpoint that applies to the hook link.
   *
   * @param {HTMLElement} link
   *   The header's "Book a call" link.
   *
   * @return {number}
   *   The breakpoint in pixels, or 0 when the page names none.
   */
  function readBreakpoint(link) {
    const nav = link.closest('nav[data-breakpoint]');
    const value = nav
      ? nav.getAttribute('data-breakpoint')
      : document.documentElement.getAttribute('data-apex-breakpoint');
    const number = parseInt(value || '', 10);
    return Number.isNaN(number) || number <= 0 ? 0 : number;
  }

  /**
   * Whether two rectangles overlap.
   *
   * @param {DOMRect} a
   *   The first rectangle.
   * @param {DOMRect} b
   *   The second rectangle.
   *
   * @return {boolean}
   *   TRUE when they share any area.
   */
  function overlaps(a, b) {
    return (
      a.left < b.right &&
      b.left < a.right &&
      a.top < b.bottom &&
      b.top < a.bottom
    );
  }

  /**
   * Builds the dock for one hook link and wires its show and hide rules.
   *
   * @param {HTMLAnchorElement} link
   *   The header's "Book a call" link.
   */
  function buildDock(link) {
    const href = link.getAttribute('href');
    const breakpoint = readBreakpoint(link);
    const titleElement = link.querySelector('.apex-menu__url-title');
    const label = (titleElement || link).textContent.trim();

    // Nothing to offer, or the visitor is already on the call page.
    if (
      !href ||
      !label ||
      !breakpoint ||
      link.pathname === window.location.pathname
    ) {
      return;
    }

    const dock = document.createElement('a');
    dock.className = DOCK_CLASS;
    dock.href = href;
    dock.textContent = label;
    dock.hidden = true;
    // Inside .apex-page, where the scheme's --r-button-* colors are defined
    // (apex_theme/css/base/apex-variables-regions.css:81-92); body has none.
    (document.querySelector('.apex-page') || document.body).appendChild(dock);

    const html = document.documentElement;
    const previousPadding = html.style.scrollPaddingBlockEnd;
    const query = window.matchMedia(`(max-width: ${breakpoint - 0.02}px)`);
    const visibleTargets = new Set();
    let focusCovered = false;

    /**
     * Sets or clears the html scroll padding for the dock.
     *
     * @param {boolean} shown
     *   Whether the dock is shown.
     */
    function updatePadding(shown) {
      if (!shown) {
        html.style.scrollPaddingBlockEnd = previousPadding;
        return;
      }
      // offsetTop, not the bounding box: it ignores the slide-in transform.
      const space = Math.ceil(html.clientHeight - dock.offsetTop);
      html.style.scrollPaddingBlockEnd = `${Math.max(space, 0)}px`;
    }

    /**
     * Shows or hides the dock from the current state.
     */
    function update() {
      const shown = query.matches && visibleTargets.size === 0 && !focusCovered;
      if (dock.hidden === !shown) {
        if (shown) {
          updatePadding(true);
        }
        return;
      }
      dock.hidden = !shown;
      updatePadding(shown);
    }

    // Step aside while the same call link is on screen in <main>, or while
    // the header link itself is visible (the menu is open).
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleTargets.add(entry.target);
        } else {
          visibleTargets.delete(entry.target);
        }
      });
      update();
    });
    observer.observe(link);
    document
      .querySelectorAll(`main a[href="${CSS.escape(href)}"]`)
      .forEach((target) => observer.observe(target));

    // Never sit over the focused element (WCAG 2.4.11 Focus Not Obscured).
    document.addEventListener('focusin', (event) => {
      if (event.target === dock || !(event.target instanceof Element)) {
        focusCovered = false;
      } else if (!dock.hidden) {
        focusCovered = overlaps(
          event.target.getBoundingClientRect(),
          dock.getBoundingClientRect(),
        );
      } else {
        // Hidden: test against where the dock would be once shown again.
        dock.hidden = false;
        const rect = dock.getBoundingClientRect();
        dock.hidden = true;
        focusCovered = overlaps(event.target.getBoundingClientRect(), rect);
      }
      update();
    });

    query.addEventListener('change', update);
    window.addEventListener('resize', update);
    update();
  }

  /**
   * Adds the "Book a call" dock on small screens.
   *
   * Builds one dock from the first hook link on the page.
   */
  Drupal.behaviors.apexStudioCallDock = {
    attach(context) {
      if (
        typeof window.IntersectionObserver !== 'function' ||
        typeof window.matchMedia !== 'function'
      ) {
        return;
      }
      const [link] = once(
        'apex-studio-call-dock',
        '.hx-sc-main-menu .hx-sc-menu-call',
        context,
      );
      if (link instanceof HTMLAnchorElement) {
        buildDock(link);
      }
    },
  };
})(Drupal, once);
