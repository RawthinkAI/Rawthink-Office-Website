# Rawthink AI React Version

This is a React + Vite + Tailwind CSS + Framer Motion website starter for Rawthink AI.

## Tech stack
- React
- Vite
- Tailwind CSS
- Framer Motion
- React Router

## Folder structure

```text
rawthink-react/
  public/
    favicon.svg
    og-image.svg
    robots.txt
    sitemap.xml
  src/
    components/
      FancyCard.jsx
      Layout.jsx
      Meta.jsx
      PageShell.jsx
      Reveal.jsx
      SectionTitle.jsx
    pages/
      About.jsx
      Contact.jsx
      Home.jsx
      Services.jsx
    App.jsx
    index.css
    main.jsx
  index.html
  package.json
  postcss.config.js
  tailwind.config.js
  vite.config.js
```

## How to run in VS Code

1. Install **Node.js** from the official website.
2. Extract the zip.
3. Open the folder in **VS Code**.
4. Open the terminal inside VS Code.
5. Run:

```bash
npm install
```

6. Then run:

```bash
npm run dev
```

7. Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Build for production

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Important things to update before going live
- Replace `https://your-domain.com` with your real domain
- Update email, social links, and phone number
- Connect the contact form to your backend or a service like Formspree / EmailJS
- Add real logo assets and project screenshots
- Add Google Analytics or Plausible if needed
- Expand schema markup for LocalBusiness or Organization details

## Notes
This version is intentionally clean and modular so you can scale it later into a larger business website.
