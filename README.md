# Yuri's portfolio

A static, frontend only portfolio built with React and Vite. There is no backend.

## Get started

```sh
npm install
npm run dev
```

Create a production build with `npm run build` and preview it with `npm run preview`.

## Deploy to GitHub Pages

The site is published from the `gh-pages` branch at `https://yuridumaran.github.io/yudevfolio/`. Build with `npm run build`, then publish the contents of `dist` to the root of `gh-pages`.

## Personalize

- Update the introduction, about section, and project entries in `src/main.jsx`.
- Contact links use your LinkedIn, GitHub, and email details.
- Norovia is featured first as a completed project; its retired site is not linked.
- NK Studio Portfolio is featured second as an in-development project.
- Its project card uses a custom NK Studio wordmark while the site is in development.
- Musings opens as a separate view with an entry sidebar and Previous/Next navigation. Add entries in `src/data/musings.js` with an ID, date, topic, title, excerpt, and content. Put new entries at the top and keep each ID stable so its view count stays with the entry.
- Update the Experience timeline in `src/data/experience.js`.
- Update the page title and description in `index.html`.

LinkedIn: [devvit-yuri](https://www.linkedin.com/in/devvit-yuri/)
