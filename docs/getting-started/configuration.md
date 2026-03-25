---
sidebar_position: 2
---

# Configuration

The main configuration file is `docusaurus.config.js` at the root of your project.

## Site Metadata

Update these fields in `docusaurus.config.js` to match your project:

```js
const config = {
  title: 'My Site',         // Site title shown in the browser tab
  tagline: 'Dinosaurs are cool', // Tagline displayed on the homepage
  url: 'https://your-site.example.com', // Your production URL
  baseUrl: '/',             // Base URL path (use '/<repoName>/' for GitHub Pages)
};
```

## Navigation Bar

Customize the top navigation bar under `themeConfig.navbar`:

```js
navbar: {
  title: 'My Site',
  logo: {
    alt: 'My Site Logo',
    src: 'img/logo.svg',
  },
  items: [
    { to: '/docs/intro', label: 'Docs', position: 'left' },
    { to: '/blog', label: 'Blog', position: 'left' },
    {
      href: 'https://github.com/your-org/your-repo',
      label: 'GitHub',
      position: 'right',
    },
  ],
},
```

## Sidebar

Edit `sidebars.js` to control the left-hand navigation in the docs section. You can use auto-generated sidebars or define them manually.

## Theming

Override Infima CSS variables in `src/css/custom.css`:

```css
:root {
  --ifm-color-primary: #2e8555;
}
```
