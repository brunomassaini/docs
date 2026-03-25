---
sidebar_position: 2
---

# Markdown Features

Docusaurus uses MDX, which allows you to use React components inside Markdown files.

## Standard Markdown

All standard Markdown syntax is supported: **bold**, _italic_, `inline code`, [links](https://docusaurus.io), and more.

## Code Blocks

Use fenced code blocks with an optional language identifier for syntax highlighting:

````md
```js
console.log('Hello, Docusaurus!');
```
````

## Admonitions

Use admonition syntax for callout boxes:

```md
:::note
A note with useful information.
:::

:::tip
A helpful tip!
:::

:::warning
Be careful about this!
:::

:::danger
Dangerous action — proceed with caution.
:::
```

:::tip
Admonitions are great for highlighting important information.
:::

## Tabs

```jsx
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="js" label="JavaScript">
    console.log('Hello');
  </TabItem>
  <TabItem value="py" label="Python">
    print('Hello')
  </TabItem>
</Tabs>
```

## Front Matter

Control page metadata with YAML front matter at the top of every file:

```md
---
title: My Page
description: A short description
sidebar_position: 1
tags: [guide, tutorial]
---
```
