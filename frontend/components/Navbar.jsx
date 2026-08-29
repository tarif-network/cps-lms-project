'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [user, setUser] = useState(null);

  function checkUser() {
    const storedUser = localStorage.getItem('user');
    setUser(storedUser ? JSON.parse(storedUser) : null);
  }

  useEffect(() => {
    checkUser();
    window.addEventListener('auth-change', checkUser);
    return () => window.removeEventListener('auth-change', checkUser);
  }, []);

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/login';
  }

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      borderBottom: '1px solid #eaeaea',
      fontFamily: 'sans-serif'
    }}>
      <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 'bold', textDecoration: 'none', color: '#000' }}>
        LMS Platform
      </Link>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <Link href="/" style={{ color: '#333', textDecoration: 'none' }}>Home</Link>

        {user ? (
          <>
            <span style={{ color: '#666' }}>
              Hello, <strong>{user.username}</strong>
            </span>
            <button
              onClick={handleLogout}
              style={{
                background: '#f5f5f5',
                border: '1px solid #ccc',
                padding: '6px 12px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" style={{ color: '#0070f3', textDecoration: 'none' }}>Login</Link>
            <Link href="/register" style={{ color: '#0070f3', textDecoration: 'none' }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}