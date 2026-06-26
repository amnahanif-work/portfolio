# Amna Hanif — Portfolio

Personal portfolio website built with Next.js 16, TypeScript, and Tailwind CSS v4.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (CSS-first, no config file)
- **Icons:** react-icons (Simple Icons)
- **Font:** Poppins

## Features

- Animated banner with interactive star particles and glow effect on hover
- About, Skills, and Projects tabs
- Skills page with branded icon chips grouped by category
- Projects showcase with screenshots
- Work experience timeline
- Resume viewer (PDF)
- Fully themeable via CSS variables in `globals.css`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Theme

All colors are defined in one place — `src/app/globals.css`:

```css
:root {
  --primary: #FF2D78;
  --secondary: #00B4CC;
  --bg: #FAF8FF;
  --bg-elevated: #EFE9F8;
  --text: #0D0D1A;
  --text-muted: #6060A0;
}
```

## Project Structure

```
src/
  app/           # Routes (/, /skills, /projects)
  components/    # UI components
  data/          # Hardcoded content (skills, projects, experience)
public/
  images/        # Project screenshots + profile photo
  AMNA_RESUME.pdf
```
