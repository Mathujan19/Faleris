import React, { useState } from 'react';
import { sendContact } from '../utils/api';

export default function Contact(){
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const result = await sendContact(form);
      if (result.error) {
        setStatus('error');
      } else {
        setStatus('sent');
        setForm({ name:'', email:'', message:'' });
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div>
      <h1>Contact</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: 600 }}>
        <div style={{ marginBottom: 8 }}>
          <label>Name</label><br/>
          <input name="name" value={form.name} onChange={handleChange} required style={{ width:'100%', padding:8 }}/>
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Email</label><br/>
          <input name="email" type="email" value={form.email} onChange={handleChange} required style={{ width:'100%', padding:8 }}/>
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Message</label><br/>
          <textarea name="message" value={form.message} onChange={handleChange} required style={{ width:'100%', padding:8, minHeight:120 }} />
        </div>
        <button type="submit" style={{ padding:'0.6rem 1rem' }}>Send</button>
      </form>

      {status === 'sending' && <p>Sending...</p>}
      {status === 'sent' && <p style={{ color:'green' }}>Message sent — thank you!</p>}
      {status === 'error' && <p style={{ color:'red' }}>Error sending message.</p>}
    </div>
  );
}