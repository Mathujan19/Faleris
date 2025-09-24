import React from 'react';

export default function Footer(){
  return (
    <footer style={{ padding: '1.5rem 2rem', background:'#06284a', color:'white', textAlign:'center' }}>
      <div>© {new Date().getFullYear()} Faleris — Built by the team</div>
      <div style={{ marginTop: '0.5rem', fontSize:'0.9rem' }}>Team: Rishikesan, Mathusa, Mayoori, Akshaya, Mathujan, Gopan, Mathurya, Vithuckshana</div>
    </footer>
  );
}