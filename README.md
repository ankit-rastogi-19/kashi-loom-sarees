# Kashi loom Saree — React Website

A responsive, original B2B catalogue website concept for Kashi loom Saree. It is not affiliated with Weave 365 or Overay. The interaction ideas are implemented with original styling and copy.

## Stack
- React
- Vite
- Lucide React icons
- Plain CSS

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Product catalogue interactions
- Click a product card or its **Quick View / View Details** control to open the single-page product detail view.
- The detail view has a thumbnail gallery, previous/next controls, product information, enquiry quantity control, and WhatsApp enquiry buttons.
- Hover over the main product image on desktop to display a magnified detail preview. On mobile, use the image thumbnails and arrow controls.
- Product cards have hover lift, image zoom and Quick View reveal effects.

## Before publishing
1. Replace the sample Unsplash images in `src/main.jsx` with your own licensed product and workshop photos.
2. Confirm every product's actual fabric, colour, weave and origin claims before publishing.
3. Add your official WhatsApp number in `src/main.jsx` (`whatsappNumber`) and replace placeholder email / phone details.
4. Confirm wholesale prices, MOQ, stock and shipping terms with your business. The detail page currently says **Request Price** and **Trade Quote** to avoid inventing commercial terms.
5. Add a backend if you want enquiries to be stored. Currently the form opens WhatsApp and does not save to a database.

## Notes
The catalogue data is illustrative sample content. Replace it with verified product information before launch. Use original brand assets and ensure you have rights to all photographs and fonts used on the live site.
