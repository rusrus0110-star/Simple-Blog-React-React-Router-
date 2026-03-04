# Simple Blog (React + React Router)

A small demo blog application built with **React** and **react-router-dom**.

## Features

- **Routing** with `BrowserRouter`, `Routes`, `Route`
- Navigation via `Link` / `NavLink` (active link styles)
- Dynamic route params via `useParams()` (open article by id)
- Programmatic navigation via `useNavigate()` (buttons like Back / Open first article)
- **CSS Modules** styles per component

## Tech Stack

- React
- react-router-dom
- CSS Modules

## Project Structure

src/
components/
home/
index.jsx
style.module.css
articles/
index.jsx
style.module.css
article/
index.jsx
style.module.css
data/
articles.js
App.jsx
App.module.css
main.jsx
index.css

```

## Routes

- `/` — Home page
- `/articles` — Articles list page
- `/articles/:id` — Single article page (example: `/articles/1`)
- `*` — Redirects to `/`
```

## 📸 Screenshots

![Home](./screenshot.png)

![Articles](./screenshot1.png)

![Acticle](./screenshot2.png)
