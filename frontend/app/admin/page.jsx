'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (!token || !storedUser) {
      window.location.href = '/login';
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    if (parsedUser.roleType !== 'admin') {
      window.location.href = '/';
      return;
    }

    setCurrentUser(parsedUser);

    Promise.all([
      fetch(`${strapiUrl}/api/users`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => res.json()),
      fetch(`${strapiUrl}/api/courses?populate=instructor`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => res.json()),
    ]).then(([userData, courseData]) => {
      setUsers(userData || []);
      setCourses(courseData.data || []);
      setLoading(false);
    });
  }, [strapiUrl]);

  async function handleRoleChange(userId, newRole) {
    const token = localStorage.getItem('token');

    const res = await fetch(`${strapiUrl}/api/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ roleType: newRole }),
    });

    if (res.ok) {
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, roleType: newRole } : u))
      );
    }
  }

  async function handleDeleteCourse(courseId) {
    const token = localStorage.getItem('token');

    const res = await fetch(`${strapiUrl}/api/courses/${courseId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      setCourses((prev) => prev.filter((c) => c.documentId !== courseId));
    }
  }

  if (loading) return <p style={{ padding: '20px', fontFamily: 'sans-serif' }}>Loading...</p>;

  return (
    <main style={{ maxWidth: '800px', margin: '30px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <h1>Admin Panel</h1>
      <p style={{ color: '#555' }}>
        Logged in as: <strong>{currentUser?.username}</strong>
      </p>

      <h2 style={{ marginTop: '30px' }}>Users</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ccc' }}>
            <th style={{ padding: '8px' }}>Username</th>
            <th style={{ padding: '8px' }}>Email</th>
            <th style={{ padding: '8px' }}>Role</th>
            <th style={{ padding: '8px' }}>Change Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => {
            const isSelf = u.id === currentUser?.id;

            return (
              <tr key={u.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '8px' }}>{u.username}</td>
                <td style={{ padding: '8px', color: '#666' }}>{u.email}</td>
                <td style={{ padding: '8px' }}>{u.roleType || 'student'}</td>
                <td style={{ padding: '8px' }}>
                  <select
                    disabled={isSelf}
                    value={u.roleType || 'student'}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    style={{ padding: '4px 6px' }}
                  >
                    <option value="student">student</option>
                    <option value="instructor">instructor</option>
                    <option value="manager">manager</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <h2 style={{ marginTop: '40px' }}>All Courses</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ccc' }}>
            <th style={{ padding: '8px' }}>Course Title</th>
            <th style={{ padding: '8px' }}>Instructor</th>
            <th style={{ padding: '8px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.documentId} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '8px' }}>{course.title}</td>
              <td style={{ padding: '8px', color: '#666' }}>
                {course.instructor?.username || 'None'}
              </td>
              <td style={{ padding: '8px' }}>
                <Link
                  href={`/instructor/courses/${course.documentId}/lessons`}
                  style={{ color: '#0070f3', marginRight: '12px' }}
                >
                  Lessons
                </Link>
                <button
                  onClick={() => handleDeleteCourse(course.documentId)}
                  style={{ color: '#c00', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}