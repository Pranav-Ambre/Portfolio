import styles from "./About.module.scss";

export default function AboutIntro() {
  return (
    <header className={styles.intro}>
      <h1>About me</h1>
      <p className={styles.lead}>
        I’m Pranav Ambre, an Information Technology student in Pune. I build
        full-stack web applications, and I’m interested in using AI to solve
        practical, everyday problems.
      </p>
      {/* Sample career goal: replace with your own, then remove the note. */}
      <p>
        I’m looking for a software developer role where I can build full-stack
        products and grow as an engineer.
      </p>
      <p className={styles.note}>Sample career goal, to be replaced.</p>
    </header>
  );
}
