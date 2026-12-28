const highlights = [
  { value: "3.85/4.00", label: "CGPA at MUST" },
  { value: "Top grade", label: "Highest final-year project grade in my department" },
  { value: "Nominated", label: "University-level innovation recognition for SmartLearn" },
];

export default function About() {
  return (
    <section id="about">
      <h2>About Me</h2>
      <div className="about">
        <div className="about-text">
          <p className="about-intro">
            I'm a Software Engineering graduate from <strong>Mirpur University of Science and Technology (MUST)</strong> who enjoys building practical, user-focused software.
          </p>
          <p>
            Through internships and academic projects, I've gained hands-on experience in <strong>full-stack development</strong>, REST APIs and database integration, using React, Node.js, Express.js, Python and PostgreSQL.
          </p>
          <p>
            My final-year project, <strong>SmartLearn</strong>, is an AI-assisted learning platform that turns academic content into short videos, quizzes and flashcards.
          </p>
          <p>
            I'm also drawn to <strong>web application security</strong> and vulnerability analysis, and I'm looking for opportunities to build software that is both functional and secure.
          </p>
        </div>

        <ul className="highlights">
          {highlights.map((h) => (
            <li className="card" key={h.label}>
              <span className="value">{h.value}</span>
              <span className="label">{h.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}