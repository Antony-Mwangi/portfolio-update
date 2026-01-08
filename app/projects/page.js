"use client";

const projects = [
  {
    title: "Portfolio Website",
    description: "Built with Next.js and internal CSS.",
    github: "#",
    live: "#",
  },
  {
    title: "Note App",
    description: "Next.js + MongoDB + Prisma + NextAuth.",
    github: "#",
    live: "#",
  },
  {
    title: "Blog Platform",
    description: "Fullstack blogging app with authentication.",
    github: "#",
    live: "#",
  },
];

export default function ProjectsPage() {
  return (
    <section className="projects">
      <h2>My Projects</h2>
      <div className="grid">
        {projects.map((p) => (
          <div key={p.title} className="card">
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <a href={p.github} target="_blank">GitHub</a>
            <a href={p.live} target="_blank">Live Demo</a>
          </div>
        ))}
      </div>

      <style jsx>{`
        .projects {
          max-width: 900px;
          margin: 0 auto;
        }
        h2 {
          text-align: center;
          font-size: 2.5rem;
          margin-bottom: 2rem;
        }
        .grid {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
          justify-content: center;
        }
        .card {
          border: 1px solid #ddd;
          border-radius: 10px;
          padding: 1rem;
          width: 250px;
          text-align: center;
        }
        .card h3 {
          margin-bottom: 0.5rem;
        }
        .card a {
          display: inline-block;
          margin: 0.3rem;
          padding: 0.5rem 1rem;
          color: white;
          background-color: #0070f3;
          border-radius: 5px;
          text-decoration: none;
          transition: 0.3s;
        }
        .card a:hover {
          background-color: #005bb5;
        }
      `}</style>
    </section>
  );
}
