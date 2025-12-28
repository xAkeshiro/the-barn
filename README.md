# The Barn

A treasure room for builders & dreamers - a tribute website for a renovated red barn in Olalla, Washington.

## About

This is a personal website celebrating a unique homestead: a renovated red barn that serves as both workshop and home, filled with military vehicles, project cars, and dreams. It's a tribute to off-the-grid builders living their best life in the Pacific Northwest.

## Features

- **The Barn** - Explore the workshop and living quarters
- **The Fleet** - Showcase of military vehicles and project cars
- **The Journey** - The story of moving from Idaho to Washington
- **Miko** - Meet Miko, the best dog in the Pacific Northwest
- **The Builders** - A tribute to the dreamers who built it all

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D (Planned)**: @splinetool/react-spline

## Design

The design follows a cozy diorama / miniature world aesthetic, inspired by games like Monument Valley and A Short Hike. It features:

- Warm, handcrafted feel
- Subtle pixel art influences
- Custom color palette with barn reds, forest greens, and warm wood tones
- Typography: Fraunces (headings) + DM Sans (body)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
/app
  /barn           - The Barn section
  /fleet          - Vehicle showcase
  /fleet/[slug]   - Individual vehicle pages
  /journey        - The journey from Idaho to Washington
  /miko           - Miko the dog's page
  /builders       - Tribute to the builders

/components
  /ui             - Reusable UI components
  /layout         - Navigation and Footer
  /home           - Home page components
  /fleet          - Fleet-specific components
  /journey        - Journey-specific components

/lib
  vehicles.ts     - Vehicle data
  journey.ts      - Journey stops data

/public
  /vehicles       - Vehicle images (placeholder)
  /photos         - General photos (placeholder)
  /miko           - Miko photos (placeholder)
```

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Warm Background | `#f4ede4` | Subtle backgrounds |
| Cream | `#faf7f2` | Main background |
| Barn Red | `#8b3a3a` | Primary accent |
| Forest | `#4a5d4a` | Secondary accent |
| Wood | `#a67c52` | Tertiary accent |
| Sky | `#b8ccd4` | Journey section |
| Gold | `#d4a84b` | Builders section |

## Deployment

This project is configured for Vercel deployment. Simply connect your repository to Vercel for automatic deployments.

## Future Plans

- Add Spline 3D diorama scene to the hero
- Upload actual photos and vehicle images
- Add 3D models or GIFs for vehicles
- Create an illustrated journey map
- Add more vehicle details and build stories

---

Made with love for the builders.
