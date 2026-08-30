'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

  async function handleLogin(e) {
    e.preventDefault();
    setError('');

    const res = await fetch(`${strapiUrl}/api/auth/local`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password }),
    });

    const data = await res.json();

    if (!res.ok || !data.jwt) {
      setError(data?.error?.message || 'Login failed');
      return;
    }

    const userRes = await fetch(`${strapiUrl}/api/users/me?populate=*`, {
      headers: { Authorization: `Bearer ${data.jwt}` },
    });

    const userData = await userRes.json();
    const finalUser = userRes.ok ? { ...data.user, ...userData } : data.user;

    localStorage.setItem('token', data.jwt);
    localStorage.setItem('user', JSON.stringify(finalUser));

    if (finalUser.roleType === 'instructor') {
      window.location.href = '/instructor';
    } else {
      window.location.href = '/';
    }
  }

  return (
    <main style={{ maxWidth: '400px', margin: '60px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <h1>Log In</h1>
      {error && (
        <div style={{ padding: '10px', backgroundColor: '#fee2e2', color: '#dc2626', borderRadius: '6px', marginBottom: '16px' }}>
          {error}
        </div>
      )}
      <form onSubmit={handleLogin} style={{ display: 'grid', gap: '14px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>Email / Username</label>
          <input
            type="text"
            required
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: '12px',
            backgroundColor: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Sign In
        </button>
      </form>
    </main>
  );
}