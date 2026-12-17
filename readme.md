# Tema Harbour Grill

A multi-page responsive restaurant website built with HTML, CSS, and JavaScript for **Tema Harbour Grill** in Community 4 (near Apple Hotel), Tema, Ghana.

## Overview

This project showcases the restaurant's layout, styling, interactive ordering and reservation workflows, and live integrations across a homepage and a dedicated full menu page[cite: 23]:

* **Homepage (`index.html`):** Features the hero section, a curated **Popular Dishes** showcase, links to the full menu, a validated table reservation form (`#reserve-form`) wired to Formspree, opening hours (including holiday hours), and location/contact details[cite: 23].
* **Full Kitchen Menu (`menu.html`):** Shares the navigation bar, header actions, and footer while providing category filtering (`All`, `Starters`, `Mains`, `Drinks`, `Desserts`), live dish search, and a persistent takeaway order cart and form (`#order-form`) wired to Formspree[cite: 23].
* **Interactive Logic (`script.js`):** Renders popular and full menu cards, manages takeaway order quantities, totals, and formatted item summaries (`localStorage`), highlights active navigation links across pages and section hashes (`#reserve`, `#visit`), toggles dark/light mode, validates form inputs, submits takeaway orders and reservations to Formspree, and fetches a live GHS to USD exchange rate via the Fetch API[cite: 23].
* **Styling & Theme (`style.css`):** Implements light and dark themes with smooth transitions, responsive layouts, brand logo hover states, and dark-mode styling for date/time picker inputs[cite: 23].

## Formspree Endpoints & Integrations

* **Takeaway Orders:** Submits order details (customer name, phone, email, formatted item list, and total in GHS) to `https://formspree.io/f/xbgyadea`.
* **Table Reservations:** Submits booking details (guest name, phone, email, party size, and date/time) to `https://formspree.io/f/mvkrbzna`.
* **Live Exchange Rate:** Fetches current GHS to USD rates from `https://open.er-api.com/v6/latest/GHS`[cite: 23].

## Project Structure

```text
FIRST PROJECT 1/
├── index.html
├── menu.html
├── readme.md
├── script.js
└── style.css
```[cite: 23]

## Deployment

The project is version-controlled with Git on GitHub and deployed continuously to Vercel (`https://temaharbourgrill.vercel.app`) from the `main` branch.