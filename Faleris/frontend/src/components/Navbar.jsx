import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';

const activeStyle = { fontWeight: '700', textDecoration: 'underline' };

export default function Navbar(){
  return (
    <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2rem', background: '#0b3d91', color: 'white' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Logo />
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.25rem' }}>Faleris</Link>
      </div>

      <nav style={{ display: 'flex', gap: '1rem' }}>
        <NavLink to="/" style={({isActive}) => isActive ? activeStyle : { color: 'white' }}>Home</NavLink>
        <NavLink to="/about" style={({isActive}) => isActive ? activeStyle : { color: 'white' }}>About</NavLink>
        <NavLink to="/services" style={({isActive}) => isActive ? activeStyle : { color: 'white' }}>Services</NavLink>
        <NavLink to="/contact" style={({isActive}) => isActive ? activeStyle : { color: 'white' }}>Contact</NavLink>
      </nav>
    </header>
  );
}