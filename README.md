# Portfolio

Requires Node.js 20+.

    npm install
    npm run dev
    npm run build   # output in dist/

Edit content in src/data.js and src/App.jsx.

## Project structure
- src/data.js: profile, projects, skills, education
- src/components.jsx: section, project card, pipeline diagram
- src/Visual.jsx: SVG illustrations
- src/App.jsx: page layout

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New, then Project, and import the repository.
3. Framework preset: Vite. Build command: npm run build. Output directory: dist.
4. Select Deploy.
