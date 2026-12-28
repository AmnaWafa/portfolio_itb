import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="grid">
        {skills.map((s) => (
          <article className="card" key={s.title}>
            <h3>{s.title}</h3>
            <ul className="tags">
              {s.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}