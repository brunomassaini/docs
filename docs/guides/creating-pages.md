---
sidebar_position: 1
---

# Creating Pages

Docusaurus supports three types of content: **docs**, **blog posts**, and **standalone pages**.

## Docs Pages

Add a Markdown file to the `docs/` directory:

```md
---
sidebar_position: 1
---

# My Page Title

Content goes here.
```

The `sidebar_position` front-matter controls the order in the sidebar.

## Standalone Pages

Add a React or Markdown file to `src/pages/`:

```jsx
// src/pages/my-page.js
import Layout from '@theme/Layout';

export default function MyPage() {
  return (
    <Layout title="My Page">
      <h1>Hello from my custom page!</h1>
    </Layout>
  );
}
```

This will be available at `/my-page`.

## Blog Posts

Add a Markdown file to the `blog/` directory:

```md
---
title: My First Post
authors: [your-name]
tags: [hello, docusaurus]
---

Welcome to my blog!
```

File names follow the pattern `YYYY-MM-DD-slug.md`.
