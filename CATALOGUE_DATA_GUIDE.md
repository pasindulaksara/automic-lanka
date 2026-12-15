# Automic Lanka sample catalogue — important

This project now demonstrates **two individually selectable option listings for each part type** in all eight categories. They are deliberately **not real SKUs or stock records**.

Examples:
- Braking → Brake pads → Option 01 / Option 02
- Braking → Brake discs → Option 01 / Option 02
- Braking → Calipers → Option 01 / Option 02
- Equivalent options are present for engine, cooling, electrical, steering, maintenance, suspension and special sourcing.

All entries are produced in `src/features/products/data/catalogue.ts` and displayed by the `CatalogueItemCard`, `CategoryDetailPage`, and `ProductDetailPage` components. Product pages open from `/products/:slug/:productId` and offer a WhatsApp enquiry.

## Replace demo data before launch
For each actual part, gather: original product image (with publishing permission), supplier/manufacturer, genuine manufacturer part number, OEM equivalents, specifications, supported makes/models/years or VIN-specific fitment, current stock status, price/currency or enquiry-only policy, warranty conditions and product details. Store these as independent product records in a future PHP/MySQL backend.

Never claim these sample AL refs are OEM numbers. The reference photographs are illustrative only, and client-approved stock photography is still required. The project does not have an inventory backend yet.
