import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
} from "react-router-dom";
import Home from "./components/home";
import Articles from "./components/articles";
import Article from "./components/article";

export default function App() {
  // Корневой компонент приложения: задаёт роутинг и общую навигацию
  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <div className="brand">Simple Blog</div>

          <nav className="nav">
            {/* NavLink нужен, чтобы подсвечивать активную ссылку */}
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "link active" : "link")}
            >
              Home
            </NavLink>

            <NavLink
              to="/articles"
              className={({ isActive }) => (isActive ? "link active" : "link")}
            >
              Articles
            </NavLink>
          </nav>
        </header>

        <main className="main">
          <Routes>
            {/* Главная */}
            <Route path="/" element={<Home />} />

            {/* Список статей */}
            <Route path="/articles" element={<Articles />} />

            {/* Отдельная статья с параметром id */}
            <Route path="/articles/:id" element={<Article />} />

            {/* Фолбэк на главную для неизвестных путей */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="footer">
          <span>React Router Demo Blog</span>
        </footer>
      </div>
    </BrowserRouter>
  );
}
