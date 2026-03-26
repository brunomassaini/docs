---
sidebar_position: 1
---

# Installation

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** version 18.0 or above (check with `node -v`)
- **npm** version 8 or above, or **yarn** (check with `npm -v`)

## Install Dependencies

From the project root, run:

```bash
npm install
```

## Start the Development Server

```bash
npm start
```

This command starts a local development server and opens a browser window at `http://localhost:3000`. Most changes are reflected live without having to restart the server.

## Build for Production

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Serve the Production Build Locally

```bash
npm run serve
```

Serves the built website locally at `http://localhost:3000`.

## Using Docker

You can also run the site using Docker:

```bash
docker pull brunomassaini/docs:latest
docker run -p 3000:3000 brunomassaini/docs:latest
```

Or with Docker Compose:

```bash
docker-compose up
```
