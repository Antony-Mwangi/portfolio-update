"use client";

export default function HomePage() {
  return (
    <section className="hero">
      <h1>Hi, I'm Antony Mwangi</h1>
      <p>Fullstack Developer | Next.js | MongoDB | DevOps</p>
      <a href="/projects">See My Projects</a>

      <style jsx>{`
        .hero {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          height: 80vh;
          text-align: center;
          background-color: #f0f0f0;
        }
        h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: #333;
        }
        p {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          color: #555;
        }
        a {
          padding: 0.8rem 1.5rem;
          background-color: #0070f3;
          color: white;
          text-decoration: none;
          border-radius: 5px;
          transition: 0.3s;
        }
        a:hover {
          background-color: #005bb5;
        }
      `}</style>
    </section>
  );
}
