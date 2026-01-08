"use client";

export default function ContactPage() {
  return (
    <section className="contact">
      <h2>Contact Me</h2>
      <p>Reach out to me at <strong>antony@example.com</strong></p>

      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Message" rows="5" required></textarea>
        <button type="submit">Send Message</button>
      </form>

      <style jsx>{`
        .contact {
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
        }
        h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        input, textarea {
          padding: 0.8rem;
          border: 1px solid #ccc;
          border-radius: 5px;
          width: 100%;
        }
        button {
          padding: 0.8rem;
          background-color: #0070f3;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-weight: bold;
        }
        button:hover {
          background-color: #005bb5;
        }
      `}</style>
    </section>
  );
}
