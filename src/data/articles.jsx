
export const articles = [
  {
    id: "1",
    title: "Getting started with React Router",
    excerpt: "Learn the basics: routes, links, and navigation.",
    content:
      "React Router helps you build single-page applications with multiple pages. " +
      "In this article we use BrowserRouter, Routes, Route, Link/NavLink, and hooks like useParams and useNavigate.",
    author: "Admin",
    date: "2026-03-01",
    tags: ["react", "router"],
  },
  {
    id: "2",
    title: "Why component architecture matters",
    excerpt: "Keep your UI scalable with a clean folder structure.",
    content:
      "A simple and consistent architecture helps you maintain and extend your app. " +
      "Here we store components as src/components/nameComponent/index.jsx and style.module.css рядом.",
    author: "Admin",
    date: "2026-03-02",
    tags: ["architecture", "frontend"],
  },
  {
    id: "3",
    title: "Navigation patterns",
    excerpt: "Use NavLink for active states and useNavigate for actions.",
    content:
      "NavLink is perfect for menus because it can highlight active routes. " +
      "useNavigate is useful for buttons like “Back” or for redirecting after actions.",
    author: "Admin",
    date: "2026-03-03",
    tags: ["ux", "navigation"],
  },
];

// Функция для поиска статьи по id
export function getArticleById(id) {
  
  return articles.find((a) => a.id === id);
}
