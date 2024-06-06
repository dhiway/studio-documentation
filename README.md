# Documentation Guidelines

> This documentation is using is astro-starlight as its base. To get a deep understanding, checkout
> [starlight docs](https://starlight.astro.build)

# Documentation Edit and Contribution Guidelines

These guidelines will help you contribute to the docs efficiently while matching the style and grammar expectations of Dhiway.

## Formating The Markdown

Starlight/Astro uses some formatting structure which helps structure the markdown and page better, Without which your files can not be loaded.

### Head Section

Every markdown or mdx page must include a head section **_just like `<head>` tag in html_**.
title is required. sidebar's order and label are required for auto generated sidebars.

```md
--- 
title: title/heading for the page
description: small description for the page (helps in seo and search)
keywords: descriptive keywords which helps in search
editUrl: set false to disable, or provide alternative url
lastUpdated: set false to disable
template: splash for no sidebar view, docs or none for document
pagefind: false if not required in search
sidebar: 
    order: no. which decides the order for auto-generated content
    label: the label for page in sidebar (if title is too long)
    badge: makes the page standout. it is a callout which is shown beside the label
    badge:
        text: badge text 
        variant: note | tip | caution | danger | success | default
    hidden: to sidebar for the specific page
---
```

### Content Section

Here user can put the markdown format content for the documentation.

#### Aside or callouts

starlight provides some default stylings to provide callouts (**_\<aside> tag_** ) for **`note`**, **`tip`**, **`caution`**, **`danger`**.

```md
:::note
note text
:::

if you want to have a custom heading

:::note[custom heading]
note text
:::

the above note can be replaced with `tip`, `caution` or `danger` as needed.
```

#### Images

```md
images can be inserted in md file by

![alternative text](relative path of the image)
```

- Images should only be stored in assets folder.
- Only relative path is accepted hence navigate to the assets folder using `../../assets/image.extention`.
- the assets path may vary according to the folder structure. make sure it points to the folder.
- try converting png and jpeg to webp before adding them to docs for faster load.

## Managing Repository

### Project Structure

Inside of Repo, you'll see the following folders and files:

```
.
├── public/
├── src/
│   ├── assets/
│   ├── content/
│   │   ├── docs/
│   │   └── config.ts
│   └── env.d.ts
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

Starlight looks for `.md` or `.mdx` files in the `src/content/docs/` directory. Each file is exposed as a route based on its file name.

Images should be added to `src/assets/` and embedded in Markdown with a relative link.

Static assets, like favicons, should be placed in the `public/` directory.

### 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Raise A Pull Request

After following the above guidelines and successfully running `npm run preview` raise a pull request to merge your changes.
for edits in text, you don't need to run the check and can raise the pr right away.

## AWS Amplify build script

```bash

version: 1
frontend:
  phases:
    preBuild:
      commands:
        - curl -L https://raw.githubusercontent.com/pnpm/self-installer/master/install.js | node
        - export PATH=$PATH:$(npm bin)
        - pnpm install --force
        - git clone https://github.com/dhiway/cord.js.git
    build:
      commands:
        - pnpm run build
  artifacts:
    baseDirectory: /dist
    files:
      - '**/*'
  cache:
    paths:
      - .pnpm-store/**/*

```

## Custom Sidebar Settings

We have implemented custom sidebar settings to highlight the products. this is implemented by using custom css and `caution` badge.

In astro config add a badge of variant caution to the product accordion

```js

        {
          label: "CORD",
          badge: { text: "Hidden-badge", variant: "caution" },
          items: []
        }

```
