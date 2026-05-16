# wp-blocks-plugin

Custom Gutenberg blocks for WordPress client projects. Provides Hero, Card, and Buttons blocks built with `@wordpress/scripts`.

## Blocks

| Block | Namespace | Description |
|---|---|---|
| Hero | `wp-blocks/hero` | Full-width hero with headline, subheadline, CTA button, background image/colour |
| Card | `wp-blocks/card` | Image + title + body + optional link — use inside Columns or a grid |
| Buttons (Custom) | `wp-blocks/buttons` | Primary + optional secondary button pair with brand-consistent styling |

## Requirements

- PHP 8.1+
- WordPress 6.4+
- Node.js 20+ / npm 10+

## Local Development

### 1. Clone into WordPress plugins directory

```bash
cd wp-content/plugins/
git clone https://github.com/stevetoews/wp-blocks-plugin.git
```

### 2. Install dependencies

```bash
cd wp-blocks-plugin
npm install
```

### 3. Build

```bash
# Development (watch mode)
npm run start

# Production build
npm run build
```

### 4. Activate the plugin

Go to **WP Admin → Plugins** and activate **WP Blocks Plugin**.

---

## npm Scripts

| Command | Description |
|---|---|
| `npm run build` | Production build — compiles all block JS and CSS |
| `npm run start` | Watch mode — rebuilds on change |
| `npm run lint` | Lint JS with `@wordpress/scripts` |
| `npm run format` | Auto-format with `@wordpress/prettier-config` |

---

## Block Development

Each block lives in `src/blocks/<block-name>/` with:

```
src/blocks/<name>/
├── block.json   # Block metadata, attributes, supports
├── index.js     # Entry point — registers the block
├── edit.js      # Editor (block-editor) component
├── save.js      # Frontend save function
└── style.css    # Shared frontend + editor styles
```

To add a new block:
1. Copy an existing block directory and rename
2. Update `block.json` (name, title, attributes)
3. Add the entry point to the `build` and `start` scripts in `package.json`
4. Add the block slug to the `$blocks` array in `wp-blocks-plugin.php`

---

## Styling

Blocks use plain CSS in `style.css`. Button colours (`#111827` etc.) should be updated to match the client brand. The CSS class names (`.btn-primary-custom`, `.btn-secondary-custom`) are intentionally generic to avoid collision with Tailwind utilities from the theme.

To adopt theme Tailwind classes directly, add the plugin's `src/` to the theme's `tailwind.config.js` content array.
