"use client";

export default function AboutPage() {
  return (
    <section className="about">
      <h2>About Me</h2>
      <p>
        I'm Antony Mwangi, a Fullstack Developer with experience in Next.js,
        MongoDB, Prisma, and DevOps practices. I love building scalable web
        applications and learning new technologies.
      </p>

      <h3>Skills:</h3>
      <ul>
        <li>Next.js / React</li>
        <li>Node.js / Express</li>
        <li>MongoDB / Prisma</li>
        <li>DevOps: Vercel, GitHub Actions, CI/CD</li>
      </ul>

      <style jsx>{`
        .about {
          max-width: 700px;
          margin: 0 auto;
          text-align: left;
        }
        h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        h3 {
          margin-top: 2rem;
        }
        p {
          font-size: 1.2rem;
          line-height: 1.6;
        }
        ul {
          list-style: disc inside;
        }
      `}</style>
    </section>
  );
}
