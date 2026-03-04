import { Link, useNavigate, useParams } from "react-router-dom";
import { getArticleById } from "../../data/articles";
import styles from "./style.module.css";

export default function Article() {
  const { id } = useParams();

  const navigate = useNavigate();

  const article = getArticleById(id);

  const goBack = () => {
    navigate(-1);
  };

  const goToArticles = () => {
    navigate("/articles");
  };

  if (!article) {
    return (
      <section className={styles.page}>
        <h1 className={styles.title}>Article not found</h1>
        <p className={styles.text}>
          The article with id <strong>{id}</strong> does not exist.
        </p>

        <div className={styles.actions}>
          <button className={styles.button} onClick={goToArticles}>
            Back to articles
          </button>

          {/* Link — навигация по клику без перезагрузки страницы */}
          <Link className={styles.link} to="/articles">
            Open articles list
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className={styles.page}>
      <div className={styles.topBar}>
        <button className={styles.button} onClick={goBack}>
          ← Back
        </button>

        <button className={styles.buttonSecondary} onClick={goToArticles}>
          All articles
        </button>
      </div>

      <h1 className={styles.title}>{article.title}</h1>

      <div className={styles.meta}>
        <span className={styles.badge}>{article.date}</span>
        <span className={styles.dot} />
        <span className={styles.badge}>{article.author}</span>
      </div>

      <p className={styles.content}>{article.content}</p>

      <div className={styles.tags}>
        {article.tags.map((t) => (
          <span key={t} className={styles.tag}>
            #{t}
          </span>
        ))}
      </div>
    </article>
  );
}
