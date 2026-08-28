'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);

  // Check auth status on mount and when route changes
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
    router.refresh();
  };

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        borderBottom: '1px solid #ddd',
        fontFamily: 'sans-serif',
      }}
    >
      <div>
        <Link href="/" style={{ textDecoration: 'none', fontWeight: 'bold', fontSize: '1.2rem', color: '#000' }}>
          LMS Platform
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link href="/" style={{ textDecoration: 'none', color: '#333' }}>
          Home
        </Link>

        {user ? (
          <>
            <span>
              Hello, <strong>{user.username}</strong>
            </span>
            <button
              onClick={handleLogout}
              style={{
                padding: '4px 10px',
                cursor: 'pointer',
                background: '#eee',
                border: '1px solid #ccc',
                borderRadius: '4px',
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