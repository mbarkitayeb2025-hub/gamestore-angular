# 🎮 GameStore

A video game store front end built with **Angular**, with a public shop and an admin area for managing products. Product data is served by a local **json-server** REST API.

## Features

**Shop**
- Product grid with sale ribbons, discounted prices, and low-stock / out-of-stock badges
- Image swap on hover
- Details pop-up showing price, stock and description
- Sidebar categories that open a filtered list (`/home/category/:id`)
- About and Contact pages, plus a custom 404 page

**Admin**
- Product table with category selector and delete button
- "Add product" form with category, stock, discount, and main + hover picture upload (with live preview)
- Table refreshes automatically after each change

## Tech stack

- Angular (standalone components, signals, new control flow `@if` / `@for`)
- TypeScript
- Reactive Forms
- Angular Router with nested routes
- Plain CSS design system (custom properties, gradients, responsive layout)
- json-server as a fake REST API

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- Angular CLI: `npm install -g @angular/cli`

### Installation

```bash
git clone https://github.com/mbarkitayeb2025-hub/gamestore-angular.git
cd gamestore-angular
npm install
```

### Run the API

```bash
npm run api
```

The API is available at `http://localhost:3000/produits`.

### Run the app

In a second terminal:

```bash
ng serve
```

Open `http://localhost:4200`.

## Routes

| Path | Page |
| --- | --- |
| `/home/products` | All products |
| `/home/category/:id` | Products of one category (`action`, `horror`, `rpg`, `consoles`, `accessories`) |
| `/home/about` | About |
| `/home/contact` | Contact |
| `/admin/homeadm` | Admin home |
| `/admin/gestprod` | Manage products and add new ones |
| anything else | 404 page |

## Project structure

```
src/app
├── admin
│   ├── gestprod        product table
│   ├── homeadm         admin welcome page
│   └── product-add     add-product form with picture upload
├── services            ProductService (HTTP calls)
├── shared
│   ├── mock-data       data.json (API database) and categories
│   └── models          Produit, Categorie, Client
└── site
    ├── home            hero banner + child routes
    ├── products        product grid
    ├── product-detail  details pop-up
    ├── menu            category sidebar
    ├── navigation-bar  top bar
    ├── about
    ├── contact
    └── page-not-found
```

## Notes

- Pictures uploaded from the admin form are shrunk in the browser and saved inside `data.json` as text, because json-server cannot store files.
- Stop the API before editing `data.json` by hand, otherwise json-server may overwrite your changes.
