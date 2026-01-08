"use client";

import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main>{children}</main>

        <footer>
          © 2026 Antony Mwangi. All rights reserved.
        </footer>

        <style jsx>{`
          body {
            margin: 0;
            font-family: Arial, sans-serif;
          }
          header {
            background: #0070f3;
            padding: 1rem 2rem;
          }
          nav {
            display: flex;
            gap: 1.5rem;
          }
          nav a {
            color: white;
            text-decoration: none;
            font-weight: bold;
          }
          nav a:hover {
            text-decoration: underline;
          }
          main {
            min-height: 80vh;
            padding: 2rem;
          }
          footer {
            text-align: center;
            padding: 1rem;
            background: #f5f5f5;
            color: #333;
          }
        `}</style>
      </body>
    </html>
  );
}
