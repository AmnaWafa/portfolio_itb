import { projects } from "../data";

export default function Projects() {

  return (
    <section id="projects">
      <div className="section-head">
        <h2>Projects</h2>
      </div>
      <div className="carousel">
        {projects.map((p) => (
          <article className="card" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a href={p.link} target="_blank">
              {p.link.includes("github.com") ? "View code" : "Live demo"} ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}