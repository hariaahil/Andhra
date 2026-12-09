# Andhra Deluxe

A responsive restaurant website and separate online-ordering storefront inspired by the mobile experience supplied as the design reference.

## Pages

- `index.html` — restaurant homepage: food-led hero, special menu tiles, image gallery, guest feedback area, contact/location placeholders, opening-hours placeholder, hygiene-rating placeholder and persistent Order Now action.
- `order.html` — separate ordering storefront with delivery/pickup selection, menu categories, dish cards, basket, address details, sample scheduling, voucher area, payment-method UI, order summary and demo confirmation.
- `styles.css` / `app.js` — homepage styles and interactions.
- `order.css` / `order.js` — ordering storefront styles and demo interactions.

## Run locally

Open `index.html` in a browser. Use a static web server for the best experience:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Important: demo mode

The ordering journey is a front-end prototype only. It does not submit an order, take payment, create a restaurant order record, or provide live tracking. The payment choices, schedule slots, voucher form, customer details and confirmation screen are demonstration UI. Cart data is stored locally in the browser.

Before accepting real orders, connect a secure backend, restaurant order management, delivery-area and fee rules, live availability, scheduling, payment provider, order status updates, refund process and admin dashboard. Do not accept payments using this demo.

## Placeholder business details

The displayed phone number, email, address, map, social links, opening hours and food hygiene rating are placeholders. No real restaurant phone number, street address, map pin or WhatsApp destination is included in the current site.

## Menu and photography

Menu examples and prices are retained as provisional data and must be verified by the restaurant before launch. Food photographs are illustrative external image references, not confirmed Andhra Deluxe product photography. Replace them with approved restaurant-owned images before commercial use.
