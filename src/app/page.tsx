import styles from "./page.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Home() {
  return (
    <div className={styles.root}>
      <main className={styles.main}>
        <h1 className={styles.title}>docs</h1>
        <p className={styles.description}>
          Next.js SSG site, deployed to GitHub Pages.
        </p>
        <p className={styles.hint}>
          Edit <code className={styles.code}>src/app/page.tsx</code> to get
          started.
          {basePath ? (
            <>
              {" "}
              Live at <code className={styles.code}>{basePath}/</code>.
            </>
          ) : null}
        </p>
      </main>
    </div>
  );
}
