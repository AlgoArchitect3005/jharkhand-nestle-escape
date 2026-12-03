# Jharkhand Nestle Escape

**Jharkhand Nestle Escape** is a modern web application designed to help travelers discover, explore, and plan nature retreats and getaways across Jharkhand. Built with React, TypeScript, and Supabase, it provides a responsive, user-friendly interface for browsing destinations, viewing stay details, and managing bookings.

## Tech Stack

- **Frontend:** React (TypeScript / TSX), Vite
- **Styling & UI:** Tailwind CSS, shadcn-ui
- **Backend & Database:** Supabase

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v18+ recommended)
- npm or [Bun](https://bun.sh)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd jharkhand-nestle-escape
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or: bun install
   ```

3. **Configure environment variables:**
   Create or update the `.env` file in the root directory with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## Project Structure

```text
├── public/          # Static assets
├── src/             # React components, pages, hooks, and utilities
├── supabase/        # Supabase configuration, migrations, and functions
└── index.html       # Entry HTML file
```

## Available Scripts

- `npm run dev` — Starts the local development server
- `npm run build` — Builds the application for production
- `npm run preview` — Previews the production build locally
- `npm run lint` — Runs ESLint to check for code issues
