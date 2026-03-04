import { Link, useNavigate } from "react-router-dom";
import { articles } from "../../data/articles";
import styles from "./style.module.css";

export default function Articles() {
 
  const navigate = useNavigate();

  
  const goToFirstArticle = () => {
    
    navigate("/articles/1");
  };

  return (
    <section className={styles.page}>
      <div className={styles.headerRow}>
        <h1 className={styles.title}>Articles</h1>

        <button className={styles.button} onClick={goToFirstArticle}>
          Open first article
        </button>
      </div>

      <ul className={styles.list}>
        {articles.map((a) => (
          <li key={a.id} className={styles.card}>
            <div className={styles.meta}>
              <span className={styles.badge}>{a.date}</span>
              <span className={styles.dot} />
              <span className={styles.badge}>{a.author}</span>
            </div>

            <h2 className={styles.cardTitle}>{a.title}</h2>
            <p className={styles.excerpt}>{a.excerpt}</p>

            {/* Link ведёт на роут /articles/:id */}
            <Link className={styles.readMore} to={`/articles/${a.id}`}>
              Read more →
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}