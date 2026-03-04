import { Link } from "react-router-dom";
import styles from "./style.module.css";

export default function Home() {

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Welcome to Simple Blog</h1>
      <p className={styles.text}>
        This is a small demo app built with React and React Router.
      </p>

      
      <Link className={styles.cta} to="/articles">
        Go to articles
      </Link>
    </section>
  );
}