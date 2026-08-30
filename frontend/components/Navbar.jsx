'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }

  const role = user?.roleType || user?.roleName;

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 24px',
        borderBottom: '1px solid #e2e8f0',
        fontFamily: 'sans-serif',
      }}
    >
      <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 'bold', textDecoration: 'none', color: '#000' }}>
        LMS Platform
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Link href="/" style={{ textDecoration: 'none', color: '#000' }}>
          Home
        </Link>

        {role === 'admin' && (
          <Link href="/admin" style={{ textDecoration: 'none', color: '#dc2626', fontWeight: 'bold' }}>
            Admin Dashboard
          </Link>
        )}

        {(role === 'manager' || role === 'content_manager') && (
          <Link href="/manager" style={{ textDecoration: 'none', color: '#0070f3', fontWeight: 'bold' }}>
            Manager Dashboard
          </Link>
        )}

        {role === 'instructor' && (
          <Link href="/instructor" style={{ textDecoration: 'none', color: '#0070f3', fontWeight: 'bold' }}>
            Instructor Dashboard
          </Link>
        )}

        {user ? (
          <>
            <span style={{ color: '#475569' }}>
              Hello, {user.username} ({role || 'student'})
            </span>
            <button
              onClick={handleLogout}
              style={{
                padding: '6px 12px',
                border: '1px solid #cbd5e1',
                borderRadius: '4px',
                backgroundColor: '#fff',
                cursor: 'pointer',
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" style={{ textDecoration: 'none', color: '#0070f3' }}>
              Login
            </Link>
            <Link href="/register" style={{ textDecoration: 'none', color: '#0070f3' }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}