# CAVAS Lab Website Redesign

A modern React + Vite website for UB's Connected and Autonomous Vehicle Applications & Systems (CAVAS) Lab, redesigned to match the University at Buffalo's institutional branding.

## Project Structure

```
cavas-lab-website/
├── index.html                  # Entry HTML file
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite build configuration
├── src/
│   ├── main.jsx                # React DOM entry point
│   ├── App.jsx                 # Root component (routing + layout)
│   ├── NavContext.jsx           # Navigation context (shared across all pages)
│   ├── data/
│   │   ├── colors.js           # UB color palette constants
│   │   ├── icons.jsx           # All SVG icons as React components
│   │   ├── platforms.js        # Lincoln MKZ, Olli, iCAVE2 data
│   │   ├── team.js             # Faculty, staff, students, collaborators
│   │   └── news.js             # News & events data
│   ├── components/
│   │   └── Layout.jsx          # Shared components (TopBar, Header, Footer,
│   │                           #   PageHero, Btn, Avatar, PersonCard, Tag, etc.)
│   └── pages/
│       ├── HomePage.jsx        # Landing page with hero, stats, previews
│       ├── PlatformsPage.jsx   # All platforms listed as horizontal cards
│       ├── PlatformDetailPage.jsx  # Individual platform deep-dive
│       ├── TeamPage.jsx        # Filterable team directory
│       ├── NewsPage.jsx        # News timeline
│       └── ContactPage.jsx     # Contact form + direct contact info
```

## How to Run

### Prerequisites
- **Node.js** version 18 or higher → [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Step 1: Install Dependencies
Open a terminal, navigate to the project folder, and run:

```bash
cd cavas-lab-website
npm install
```

This downloads React, Vite, and all other packages listed in `package.json`.

### Step 2: Start Development Server

```bash
npm run dev
```

This starts a local development server. You will see output like:

```
  VITE v5.4.x  ready in 300ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.x.x:3000/
```

Open **http://localhost:3000** in your browser.

### Step 3: Build for Production (optional)

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized `dist/` folder with static HTML/CSS/JS files you can upload to any web hosting service.

To preview the production build locally:

```bash
npm run preview
```

## Pages & Navigation

| Page               | Route State          | Description                                    |
|--------------------|----------------------|------------------------------------------------|
| Home               | `home`               | Hero, stats, platform cards, news, CTA         |
| Platforms           | `platforms`          | All 3 platforms as horizontal cards            |
| Lincoln MKZ Detail  | `platform-lincoln`   | Full technical write-up + sidebar              |
| Olli Bus Detail     | `platform-olli`      | Full specs, features, sensor suite             |
| iCAVE2 Detail       | `platform-icave2`    | 5 components, comparisons, use cases           |
| Team               | `team`               | Filterable: Faculty / Staff / Students / Collab |
| News               | `news`               | Timeline with category badges                 |
| Contact            | `contact`            | Form + Dr. Qiao & Xin Liu contact info         |

## Tech Stack

- **React 18** — UI library
- **Vite 5** — Build tool (fast dev server + optimized production builds)
- **Google Fonts** — Montserrat (headings) + Source Sans 3 (body)
- **Inline styles** — No CSS framework dependency, all styles in components
- **Context API** — Navigation state shared via `NavContext`

## Customization

- **Colors**: Edit `src/data/colors.js` to change the UB color palette
- **Team members**: Edit `src/data/team.js` to add/remove people
- **Platforms**: Edit `src/data/platforms.js` to update technical content
- **News**: Edit `src/data/news.js` to add new announcements
- **Icons**: Edit `src/data/icons.jsx` to add new SVG icons

## Migrating to Next.js (future)

If you need SEO, server-side rendering, or image optimization for production deployment:

1. Run `npx create-next-app@latest cavas-next`
2. Copy `src/data/`, `src/components/`, and `src/pages/` into the Next.js project
3. Convert page components to Next.js file-based routing under `app/`
4. Replace `NavContext` navigation with Next.js `<Link>` and `useRouter`
