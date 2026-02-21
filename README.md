# Nathan & Nicole Wedding RSVP

A pet-themed wedding RSVP website for Nathan & Nicole's wedding on June 7, 2026 at Spencer's at the Waterfront, Toronto.

## Features

- Live countdown to the wedding day
- Venue details with map link and parking information
- Day-of schedule timeline
- Nearby hotel accommodations and travel info
- RSVP form with meal selection and dietary restrictions
- Pet gallery featuring the couple's golden retrievers and British Shorthair cat
- Fully responsive design with a green & pink color theme

## Tech Stack

- **React 19** with Vite
- **Tailwind CSS v4**
- **Framer Motion** for animations

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

- **Wedding details**: Edit the date, venue, and schedule in the respective component files under `src/components/`
- **Pet photos**: Replace images in `public/` — `dogs-bandana.png`, `dogs-harness.png`, `cat.png`
- **Colors**: Adjust the green/pink theme in `src/index.css` under the `@theme` block
- **RSVP deadline**: Update the date shown in `src/components/RsvpForm.jsx`
- **Hotels**: Edit the list in `src/components/Accommodations.jsx`
