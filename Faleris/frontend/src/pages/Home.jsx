import React from 'react';

export default function Home(){
  return (
    <div>
      <h1>Welcome to Faleris</h1>
      <p>This is a team project site. Each team member has a role and tasks — see About for details.</p>

      <section style={{ marginTop: '2rem' }}>
        <h2>Team & Tasks</h2>
        <ul>
          <li><b>Rishikesan</b>: Frontend (React Basics & Components) — Create reusable Navbar, Footer</li>
          <li><b>Mathusa</b>: Frontend (Styling) — Improve layout & styling</li>
          <li><b>Mayoori</b>: Frontend (Routing) — Add multi-page navigation</li>
          <li><b>Akshaya & Mathujan</b>: Backend — Set up simple API for contact form</li>
          <li><b>Gopan</b>: Database — Store submissions in MongoDB</li>
          <li><b>Mathurya</b>: UI/UX — Mockups for 2 pages</li>
          <li><b>Vithuckshana</b>: Logo & Branding</li>
          <li><b>Mathujan</b>: Testing & Deployment</li>
        </ul>
      </section>
    </div>
  );
}