# Catppuccin Mocha — Redmine Theme

A refined dark theme for [Redmine](https://www.redmine.org/), featuring the [Catppuccin Mocha](https://catppuccin.com/) color palette.

![Preview](preview.png)

## Features

### Color System

Full Catppuccin Mocha palette with carefully mapped color hierarchy:

| Layer | Color | Hex | Usage |
|-------|-------|-----|-------|
| Body | Base | `#1e1e2e` | Page background |
| Content | Surface0 | `#313244` | Main content area |
| Table header | Base | `#1e1e2e` | Table header rows |
| Table body | Mantle | `#181825` | Table rows, calendar |
| Panel / Box | Mantle | `#181825` | Settings groups, cards |
| Issue body | Mantle | `#181825` | Issue description card |
| Comments | Base | `#1e1e2e` | History / journal section |
| Header | Mantle | `#181825` | Top header with glassmorphism |
| Top menu | Crust | `#11111b` | Topmost bar |
| Calendar header | Crust | `#11111b` | Weekday / week number cells |

### Accent Colors

| Role | Color | Hex |
|------|-------|-----|
| Brand / Primary | Mauve | `#cba6f7` |
| Links | Blue | `#89b4fa` |
| Success | Green | `#a6e3a1` |
| Warning | Peach | `#fab387` |
| Danger | Red | `#f38ba8` |
| Info | Blue | `#89b4fa` |
| Own assignee | Sky | `#89dceb` |

### Design Enhancements

- **Typography** — Nanum Gothic (UI) + JetBrains Mono (code) font pairing
- **Glassmorphism** — `backdrop-filter: blur` on header and navigation
- **Custom scrollbar** — Styled to match Catppuccin surface palette
- **Custom favicon** — Catppuccin cat + Redmine arch badge
- **Focus rings** — Mauve glow with `outline-offset` for accessibility
- **Background texture** — Subtle Mauve + Blue radial gradient overlay
- **Shadow system** — Multi-layer shadows tuned for dark surfaces
- **Pill badges** — Rounded badge design (`border-radius: 10px`)
- **Modern radius** — 6px base, 8px large, 4px small
- **Smooth transitions** — 150ms base, 300ms long
- **Flash messages** — Left accent border stripe with tinted background
- **Login form** — Glassmorphism card with 12px radius
- **Table headers** — Uppercase + letter-spacing, no line wrapping
- **Table row striping** — Enhanced odd/even contrast for readability
- **Code blocks** — Mantle background + Rosewater inline code
- **Progress bars** — Gradient fills
- **Syntax highlighting** — CodeRay and Rouge with Catppuccin colors
- **Custom `::selection`** — Mauve-tinted text selection
- **Context menu** — Styled with Surface0 background and rounded corners

### UX Improvements

- **Sidebar collapsed by default** — No FOUC (flash of uncollapsed content); CSS hides sidebar before JS runs
- **Sidebar state persistence** — User's open/close choice saved in `localStorage`
- **Project list view** — List layout instead of grid tiles
- **Issue body vs comments** — Distinct backgrounds (Mantle vs Base) for clear section separation
- **Assignee column** — `nowrap` to prevent line breaks
- **Subject column** — `min-width: 30ch` to prevent excessive wrapping
- **Own assignee highlight** — Sky color + bold for your own name in issue lists

## Installation

### Quick Install

Copy the compiled theme files into your Redmine themes directory:

```bash
cp -r stylesheets javascripts images fonts favicon /path/to/redmine/public/themes/catppuccin-mocha/
```

Restart Redmine, then go to **Administration > Settings > Display** and select **catppuccin-mocha**.

### Build from Source

Requires [Node.js](https://nodejs.org/) (v18+).

```bash
# Install dependencies
npm install

# Build theme (compiles SCSS + minifies JS)
npm run build

# Watch for changes during development
npm run watch

# Lint source files
npm run lint
```

## Customization

Override any variable by creating `src/sass/_custom-variables.scss`:

```scss
// Example: change brand color to Sapphire
$brand-primary: #74c7ec;

// Example: use a different font
$font-family-sans-serif: "Inter", system-ui, sans-serif;
```

Then rebuild with `npm run build`.

All color variables use the `!default` flag and can be overridden. The full Catppuccin palette is available as `$ctp-*` variables (e.g., `$ctp-mauve`, `$ctp-blue`, `$ctp-surface0`).

## Credits

- [Catppuccin](https://catppuccin.com/) — Color palette

## License

[MIT](LICENSE)
