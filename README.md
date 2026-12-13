# joshuagodinho.github.io

Personal portfolio of Joshua Godinho, Software Engineer. Live at https://joshuagodinho.github.io/

## Structure

| Path | What it is |
| --- | --- |
| `index.html` | The whole site. One `<section>` per nav item, in page order: `home`, `about`, `experience`, `education`, `skills`, `projects`, `leadership`, `contact` |
| `css/styles.css` | All styles. Design tokens (colors, spacing, type) sit at the top, followed by numbered sections |
| `js/main.js` | Theme toggle, mobile menu, active nav link, scroll fade-ins and the copy-email button. No libraries |
| `images/` | Profile photo (`profile.webp`, `profile-portrait.webp`), company logos, favicons and `og-image.jpg` (the 1200x630 link preview) |
| `images/projects/` | Project cover images: 640x400 SVGs with a tinted background, a dotted grid and one line icon. To add one, copy an existing SVG and change the colors, the icon and the label |
| `*.pdf` | Resume and project papers linked from the page |

## Conventions

- **CSS classes** use BEM-style names: `.block`, `.block__element`, `.block--modifier`
  (for example `.project-card__title` or `.button--primary`).
- **State classes** that JavaScript adds start with `is-`: `.is-open`, `.is-active`,
  `.is-visible`, `.is-scrolled`.
- **IDs** are kebab-case. Section IDs match the nav links. JavaScript finds elements by ID or
  `data-*` attribute, never by a styling class.
- **Colors, spacing, radii and font sizes** come from the CSS variables in `:root`.
  Dark mode overrides the same variables under `[data-theme="dark"]`, so a new component
  gets dark mode for free if it uses the tokens.
- **Accessibility:** one `h1`, an `h2` for each section and an `h3` for each item inside it.
  Decorative images have `alt=""`, icon-only links have an `aria-label`, focus outlines are
  visible, and motion is turned off for `prefers-reduced-motion`.

## Common edits

- **Add a job:** copy a `<li class="timeline__item">` in `#experience`. For a second role at
  the same company, add a `<li class="role-list__item">` inside that company's `.role-list`.
- **Add a project:** copy an `<article class="project-card">` in `#projects` and add a cover
  SVG to `images/projects/`.
- **Add a skill:** copy an `<li class="skill-tile">` in the right `.skill-group`.

## Editing

There is no build step. Edit the files and push to `main`, and GitHub Pages publishes the site.
To preview locally, run `python3 -m http.server` and open http://localhost:8000.

New images should be WebP where possible and no more than about 1600px wide.
