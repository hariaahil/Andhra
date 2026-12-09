# Andhra Deluxe — Reference-aligned website

This branch rebuilds the Andhra Deluxe website around the visual structure and customer journey shown in the Chennai Dosa Leicester reference screenshots.

## Pages
- `index.html`: promotional restaurant homepage with brand header, hero food collage, special menu cards, gallery carousel, reviews placeholder, feedback CTA and detailed footer.
- `policies.html`: demonstration privacy, terms and allergen information pages.
- `order.html`: dedicated ordering storefront with pickup/delivery request, schedule selection, category navigation, photo-led food cards, item customisation and basket.
- Checkout is a dedicated full-screen view within `order.html`, with customer details, voucher area, payment method choices and a sticky Proceed action.

## Run locally
Open `index.html` through a static file server. The Order Now actions open `order.html`.

## Demo-only safeguards
- Phone, address, email, map, ratings, opening hours and hygiene information are dummy / pending-confirmation placeholders.
- There is no real WhatsApp destination.
- Checkout does not submit an order or take a payment.
- Card, Cash, Google Pay and Wallet are visual payment-method choices only.
- Voucher validation, saved cards, order tracking, delivery coverage and delivery fees are not connected.
- Menu entries and listed prices are demo data and must be verified by the restaurant.
- Stock food photography is sourced from Pexels for layout demonstration. Replace it with restaurant-owned food photography before launch.

## Production integrations still required
A secure backend and confirmed restaurant/provider accounts are required for menu management, order persistence, payment processing, live order status, refunds, postcode/coverage checks, delivery pricing, notifications and admin operations.

## Temporary contact values
- Phone: `+44 0000 000 000`
- Address: `Address to be added, Nottingham, United Kingdom`
- Email: `hello@example.com`

Do not use the demo branch to accept real customer orders or payments.
