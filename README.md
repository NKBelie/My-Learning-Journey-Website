# My Learning Journey

A modern, responsive Next.js App Router website that introduces my learning journey, goals, and interests across frontend, backend, and mobile development.

## Features

- Responsive home, about, contact, and blog pages
- Reusable navigation and footer components
- Nested blog layout with category pages
- Unique metadata for every page
- Custom 404 page and global loading state
- Accessible semantic structure and reusable button component

## Technologies Used

- Next.js 15+
- React
- TypeScript
- Tailwind CSS
- Next.js Google Fonts
- ESLint

## Folder Structure

```text
app/
  about/
  blog/
  contact/
  globals.css
  layout.tsx
  loading.tsx
  not-found.tsx
  page.tsx
components/
  BlogHeader.tsx
  BlogSidebar.tsx
  Button.tsx
  Container.tsx
  Footer.tsx
  Navbar.tsx
```

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

Then visit [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

## Deployment

The site is ready to deploy to Vercel or any hosting platform that supports Next.js.

## Screenshots

Add screenshots of the homepage, about page, and blog section to this section after running the app locally.

## Vercel Deployment

1. Push the project to GitHub.
2. Open Vercel and import the repository.
3. Confirm the framework is Next.js.
4. Deploy the project.
5. Vercel will provide a production URL automatically.
